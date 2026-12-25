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
          video: {
            facingMode: 'user',
            width: { ideal: 480 },
            height: { ideal: 480 }
          },
          audio: false
        });
        setStatus('active');
        if (attachedVideo) {
          attachToVideo(attachedVideo);
        }
        return { ok: true, status: 'active' };
      } catch (err) {
        stream = null;
        const name = err && err.name ? err.name : '';
        if (name === 'NotAllowedError' || name === 'PermissionDeniedError' || name === 'SecurityError') {
          setStatus('denied');
          return { ok: false, status: 'denied' };
        }
        if (name === 'NotFoundError' || name === 'DevicesNotFoundError' || name === 'OverconstrainedError') {
          setStatus('unavailable');
          return { ok: false, status: 'unavailable' };
        }
        setStatus('error');
        return { ok: false, status: 'error' };
      }
    }

    function stop() {
      detachVideo();
      if (stream) {
        try {
          stream.getTracks().forEach((track) => track.stop());
        } catch (_err) {
          // Ignore
        }
        stream = null;
      }
      setStatus('off');
    }

    return {
      start,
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
