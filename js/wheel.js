(function (global) {
  'use strict';

  function getInitials(name) {
    const trimmed = (name || '').trim();
    if (!trimmed) return '?';
    const parts = trimmed.split(/\s+/).filter(Boolean);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  /**
   * Renders and incrementally updates a circular Rosco alphabet wheel with a
   * central circular hub (live video feed when active, styled avatar fallback otherwise).
   */
  function createWheelView(containerEl, playerIndex, onRetryCamera, onHubTap) {
    let letterNodes = [];
    let videoEl = null;
    let hubRingEl = null;
    let fallbackEl = null;
    let avatarInitialsEl = null;
    let cameraMsgEl = null;
    let retryBtnEl = null;
    let centerLetterEl = null;
    let centerModeEl = null;
    let prevStatuses = [];

    function build(player, strings) {
      containerEl.innerHTML = '';
      letterNodes = [];
      prevStatuses = [];

      const stage = document.createElement('div');
      stage.className = 'rosco-circle';
      stage.setAttribute('data-player-theme', String(playerIndex));

      // Center circular hub (video or avatar fallback + active letter badge)
      const hub = document.createElement('div');
      hub.className = 'rosco-hub';
      hub.setAttribute('data-ring-state', 'idle');
      hubRingEl = hub;

      const mediaWrap = document.createElement('div');
      mediaWrap.className = 'rosco-hub-media';
      mediaWrap.addEventListener('click', (ev) => {
        if (ev.target && ev.target.closest && ev.target.closest('.hub-retry-cam-btn')) return;
        if (typeof onHubTap === 'function') onHubTap(playerIndex);
      });

      videoEl = document.createElement('video');
      videoEl.className = 'rosco-hub-video';
      videoEl.autoplay = true;
      videoEl.playsInline = true;
      videoEl.muted = true;
      videoEl.setAttribute('playsinline', '');
      videoEl.setAttribute('muted', '');
      mediaWrap.appendChild(videoEl);

      fallbackEl = document.createElement('div');
      fallbackEl.className = 'rosco-hub-fallback';
      fallbackEl.innerHTML =
        '<div class="hub-avatar-circle" aria-hidden="true"></div>' +
        '<span class="hub-camera-msg"></span>' +
        '<button type="button" class="hub-retry-cam-btn hidden"></button>';
      avatarInitialsEl = fallbackEl.querySelector('.hub-avatar-circle');
      cameraMsgEl = fallbackEl.querySelector('.hub-camera-msg');
      retryBtnEl = fallbackEl.querySelector('.hub-retry-cam-btn');
      avatarInitialsEl.textContent = getInitials(player.name);
      retryBtnEl.textContent = strings.retryCameraBtn;
      retryBtnEl.addEventListener('click', () => {
        if (typeof onRetryCamera === 'function') onRetryCamera();
      });
      mediaWrap.appendChild(fallbackEl);

      // Subtle bottom badge inside hub showing active letter
      const badge = document.createElement('div');
      badge.className = 'rosco-hub-letter-pill';
      badge.innerHTML =
        '<span class="hub-letter-mode"></span>' +
        '<span class="hub-letter-char"></span>';
      centerModeEl = badge.querySelector('.hub-letter-mode');
      centerLetterEl = badge.querySelector('.hub-letter-char');
      mediaWrap.appendChild(badge);

      hub.appendChild(mediaWrap);
      stage.appendChild(hub);

      // Circular ring of letter bubbles
      const total = player.wheel.length;
      const radiusPct = 44.2; // keeps all nodes cleanly inside 100% square box

      player.wheel.forEach((entry, i) => {
        const angleRad = (-90 + (360 * i) / total) * (Math.PI / 180);
        const x = 50 + radiusPct * Math.cos(angleRad);
        const y = 50 + radiusPct * Math.sin(angleRad);

        const node = document.createElement('div');
        node.className = 'rosco-letter is-pending';
        node.style.left = x.toFixed(3) + '%';
        node.style.top = y.toFixed(3) + '%';
        node.textContent = entry.letter;
        node.setAttribute('data-letter', entry.letter);
        node.setAttribute('aria-label', entry.letter);
        stage.appendChild(node);
        letterNodes.push(node);
        prevStatuses.push(entry.status);
      });

      containerEl.appendChild(stage);
    }

    function update(player, opts) {
      const {
        isActive,
        ringState,
        cameraEnabled,
        cameraStatus,
        strings
      } = opts;

      if (letterNodes.length !== player.wheel.length) {
        build(player, strings);
      }

      if (avatarInitialsEl) {
        avatarInitialsEl.textContent = getInitials(player.name);
      }

      if (hubRingEl) {
        hubRingEl.setAttribute('data-ring-state', isActive ? ringState || 'active' : 'paused');
      }

      // Show live video ONLY on the active player's hub when camera is active
      const showLiveVideo = Boolean(isActive && cameraEnabled && cameraStatus === 'active');
      if (videoEl) {
        videoEl.classList.toggle('is-visible', showLiveVideo);
      }
      if (fallbackEl) {
        fallbackEl.classList.toggle('is-hidden', showLiveVideo);
      }

      if (cameraMsgEl && retryBtnEl) {
        if (!isActive) {
          cameraMsgEl.textContent = player.finished
            ? player.timedOut
              ? strings.timedOutTag
              : strings.finishedTag
            : strings.waitingTurnTag;
          retryBtnEl.classList.add('hidden');
        } else if (!cameraEnabled) {
          cameraMsgEl.textContent = strings.cameraOffLabel;
          retryBtnEl.classList.add('hidden');
        } else if (cameraStatus === 'denied') {
          cameraMsgEl.textContent = strings.cameraDeniedLabel;
          retryBtnEl.textContent = strings.retryCameraBtn;
          retryBtnEl.classList.remove('hidden');
        } else if (cameraStatus === 'unavailable' || cameraStatus === 'error') {
          cameraMsgEl.textContent = strings.cameraUnavailableLabel;
          retryBtnEl.classList.add('hidden');
        } else {
          cameraMsgEl.textContent = '';
          retryBtnEl.classList.add('hidden');
        }
      }

      // Update center letter pill
      const currentEntry = player.currentIndex >= 0 ? player.wheel[player.currentIndex] : null;
      if (centerLetterEl && centerModeEl) {
        if (player.finished) {
          centerModeEl.textContent = player.timedOut ? strings.timedOutTag : strings.finishedTag;
          centerLetterEl.textContent = player.timedOut ? '⏱' : '★';
        } else if (currentEntry) {
          centerModeEl.textContent =
            currentEntry.question.matchType === 'contains'
              ? strings.containsLetter
              : strings.startsWith;
          centerLetterEl.textContent = currentEntry.letter;
        }
      }

      // Update every letter node status + trigger pulse on change
      player.wheel.forEach((entry, idx) => {
        const node = letterNodes[idx];
        if (!node) return;
        const isCurrent = isActive && !player.finished && idx === player.currentIndex;
        const prev = prevStatuses[idx];

        node.className = 'rosco-letter is-' + entry.status + (isCurrent ? ' is-active' : '');
        if (prev !== entry.status && (entry.status === 'correct' || entry.status === 'wrong')) {
          node.classList.add('just-changed');
          setTimeout(() => node.classList.remove('just-changed'), 480);
        }
        prevStatuses[idx] = entry.status;
      });
    }

    return {
      build,
      update,
      getVideoElement: () => videoEl
    };
  }

  const api = { createWheelView, getInitials };

  global.RoscoKids = global.RoscoKids || {};
  global.RoscoKids.Wheel = api;
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
