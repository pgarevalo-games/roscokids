(function (global) {
  'use strict';

  function createCameraController(onStatusChange) {
    let stream = null;
    let status = 'off'; // 'off' | 'requesting' | 'active' | 'denied' | 'unavailable' | 'error'
    let attachedVideo = null;

    function setStatus(next) {
      status = next;
      if (typeof onStatusChange === 'function') {
        onStatusChange(status);
      }
    }

    function detachVideo() {
      if (attachedVideo) {
        try {
          attachedVideo.pause();
          attachedVideo.srcObject = null;
        } catch (_err) {
          // Ignore
        }
        attachedVideo = null;
      }
    }

    function attachToVideo(videoEl) {
      if (attachedVideo && attachedVideo !== videoEl) {
        detachVideo();
      }
      if (!videoEl) return;
      attachedVideo = videoEl;
      if (stream && status === 'active') {
        try {
          if (videoEl.srcObject !== stream) {
            videoEl.srcObject = stream;
          }
          const playPromise = videoEl.play();
          if (playPromise && typeof playPromise.catch === 'function') {
            playPromise.catch(() => {});
          }
        } catch (_err) {
          // Ignore autoplay edge errors
        }
      } else {
        videoEl.srcObject = null;
      }
    }

    const VIDEO_CONSTRAINTS = {
      facingMode: 'user',
      width: { ideal: 480 },
      height: { ideal: 480 }
    };

    function classifyError(err) {
      const name = err && err.name ? err.name : '';
      if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
        return 'denied';
      }
      if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
        return 'unavailable';
      }
      return 'error';
    }

    function stopTracks(mediaStream, kind) {
      if (!mediaStream) return;
      try {
        const tracks = kind ? mediaStream.getTracks().filter((t) => t.kind === kind) : mediaStream.getTracks();
        tracks.forEach((track) => {
          track.stop();
          if (kind && typeof mediaStream.removeTrack === 'function') {
            mediaStream.removeTrack(track);
          }
        });
      } catch (_err) {
        // Ignore track stop errors
      }
    }

    async function requestMicPermission() {
      const mediaDevices = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
      if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
        return { ok: false, status: 'unavailable' };
      }
      try {
        const audioStream = await mediaDevices.getUserMedia({ audio: true, video: false });
        // Release the audio track immediately so SpeechRecognition has exclusive access
        stopTracks(audioStream);
        return { ok: true, status: 'granted' };
      } catch (err) {
        return { ok: false, status: classifyError(err) };
      }
    }

    async function start() {
      if (stream && status === 'active') {
        return { ok: true, status: 'active' };
      }
      const mediaDevices = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
      if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
        setStatus('unavailable');
        return { ok: false, status: 'unavailable' };
      }

      setStatus('requesting');
      try {
        stream = await mediaDevices.getUserMedia({
          video: VIDEO_CONSTRAINTS,
          audio: false
        });
        setStatus('active');
        if (attachedVideo) {
          attachToVideo(attachedVideo);
        }
        return { ok: true, status: 'active' };
      } catch (err) {
        stream = null;
        const kind = classifyError(err);
        setStatus(kind);
        return { ok: false, status: kind };
      }
    }

    /**
     * Pre-requests camera and/or microphone permissions up front before the match starts
     * so browsers never interrupt the player's first answer with a mic permission popup.
     */
    async function prepareMedia(opts) {
      const wantCamera = Boolean(opts && opts.camera);
      const wantMic = Boolean(opts && opts.mic);

      if (!wantCamera && !wantMic) {
        stop();
        return { cameraStatus: 'off', micStatus: 'off' };
      }

      const mediaDevices = typeof navigator !== 'undefined' ? navigator.mediaDevices : null;
      if (!mediaDevices || typeof mediaDevices.getUserMedia !== 'function') {
        if (wantCamera) setStatus('unavailable');
        else stop();
        return {
          cameraStatus: wantCamera ? 'unavailable' : 'off',
          micStatus: wantMic ? 'unavailable' : 'off'
        };
      }

      // If both camera & mic are needed and camera isn't live yet, request both in ONE prompt
      if (wantCamera && wantMic && !(stream && status === 'active')) {
        setStatus('requesting');
        try {
          const combined = await mediaDevices.getUserMedia({
            video: VIDEO_CONSTRAINTS,
            audio: true
          });
          // Stop temporary audio track right away so SpeechRecognition can use the mic cleanly
          stopTracks(combined, 'audio');
          stream = combined;
          setStatus('active');
          if (attachedVideo) {
            attachToVideo(attachedVideo);
          }
          return { cameraStatus: 'active', micStatus: 'granted' };
        } catch (_combinedErr) {
          // Device may have only a mic or only a camera, or one permission was declined; probe separately
          stream = null;
          const camRes = await start();
          const micRes = await requestMicPermission();
          return { cameraStatus: camRes.status, micStatus: micRes.status };
        }
      }

      let cameraStatus = 'off';
      if (wantCamera) {
        const camRes = await start();
        cameraStatus = camRes.status;
      } else {
        stop();
      }

      let micStatus = 'off';
      if (wantMic) {
        const micRes = await requestMicPermission();
        micStatus = micRes.status;
      }

      return { cameraStatus, micStatus };
    }

    function stop() {
      detachVideo();
      if (stream) {
        stopTracks(stream);
        stream = null;
      }
      setStatus('off');
    }

    return {
      start,
      prepareMedia,
      requestMicPermission,
      stop,
      attachToVideo,
      detachVideo,
      getStatus: () => status,
      hasActiveStream: () => Boolean(stream && status === 'active')
    };
  }

  const api = { createCameraController };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Camera = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
