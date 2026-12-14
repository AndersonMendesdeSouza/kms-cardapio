const entryMusic = document.getElementById('entry-music');
const soundControls = document.querySelector('.entry-sound');
const soundToggle = document.getElementById('sound-toggle');
const soundToggleLabel = document.getElementById('sound-toggle-label');
const soundVolume = document.getElementById('sound-volume');
const soundVolumeValue = document.getElementById('sound-volume-value');
const soundStatus = document.getElementById('sound-status');
const musicStorageKey = 'kms_music_state';
let musicEnabled = false;
let musicPlaying = false;
let savedMusicPosition = 0;

entryMusic.volume = Number(soundVolume.value) / 100;

function restoreMusicState() {
  try {
    const savedState = JSON.parse(sessionStorage.getItem(musicStorageKey));

    if (savedState && typeof savedState === 'object') {
      if (Number.isFinite(savedState.volume) && savedState.volume >= 0 && savedState.volume <= 1) {
        soundVolume.value = String(Math.round(savedState.volume * 100));
        entryMusic.volume = savedState.volume;
      }

      if (Number.isFinite(savedState.currentTime) && savedState.currentTime >= 0) {
        savedMusicPosition = savedState.currentTime;
      }

      entryMusic.muted = savedState.muted === true;
      musicEnabled = savedState.enabled === true;
    }
  } catch (error) {
    console.warn('Não foi possível recuperar as preferências da música:', error);
  }
}

restoreMusicState();
soundControls.hidden = false;

function saveMusicState() {
  try {
    sessionStorage.setItem(musicStorageKey, JSON.stringify({
      currentTime: entryMusic.readyState === 0 ? savedMusicPosition : entryMusic.currentTime,
      volume: Number(soundVolume.value) / 100,
      muted: entryMusic.muted,
      enabled: musicEnabled,
    }));
  } catch (error) {
    console.warn('Não foi possível salvar as preferências da música:', error);
  }
}

function restoreMusicPosition() {
  if (Number.isFinite(entryMusic.duration)) {
    entryMusic.currentTime = Math.min(savedMusicPosition, entryMusic.duration);
  }
}

function updateSoundControls() {
  const isSilent = entryMusic.muted || Number(soundVolume.value) === 0;
  soundControls.dataset.muted = String(isSilent || entryMusic.paused || !musicPlaying);

  if (entryMusic.ended) {
    soundToggleLabel.textContent = 'Ouvir novamente';
    soundStatus.textContent = 'Música encerrada';
  } else if (isSilent) {
    soundToggleLabel.textContent = 'Ativar som';
    soundStatus.textContent = 'Som desativado';
  } else if (entryMusic.paused || !musicPlaying) {
    soundToggleLabel.textContent = 'Ativar som';
    soundStatus.textContent = entryMusic.paused ? 'Toque em Ativar som para ouvir' : 'Carregando música…';
  } else {
    soundToggleLabel.textContent = 'Volume';
    soundStatus.textContent = 'Música ambiente';
  }

  const volumeText = `${soundVolume.value}%`;
  soundVolumeValue.textContent = volumeText;
  soundVolume.setAttribute('aria-valuetext', volumeText);
}

async function playMusic() {
  musicEnabled = true;

  try {
    await entryMusic.play();
    updateSoundControls();
    saveMusicState();
  } catch (error) {
    musicPlaying = false;
    updateSoundControls();

    if (error.name === 'NotAllowedError' || error.name === 'AbortError') {
      soundStatus.textContent = 'Toque em Ativar som para ouvir';
    } else {
      soundStatus.textContent = 'Não foi possível reproduzir a música';
      console.error('Erro ao reproduzir a música:', error);
    }
  }
}

soundToggle.addEventListener('click', () => {
  if (entryMusic.paused || !musicPlaying || entryMusic.muted || Number(soundVolume.value) === 0) {
    if (!entryMusic.paused && !musicPlaying) {
      entryMusic.pause();
    }

    entryMusic.muted = false;

    if (Number(soundVolume.value) === 0) {
      soundVolume.value = '30';
      entryMusic.volume = 0.3;
    }

    playMusic();
  } else {
    entryMusic.muted = true;
  }

  updateSoundControls();
  saveMusicState();
});

soundVolume.addEventListener('input', () => {
  const volume = Number(soundVolume.value) / 100;
  entryMusic.volume = volume;
  entryMusic.muted = volume === 0;
  updateSoundControls();
  saveMusicState();

  if (entryMusic.paused && volume > 0) {
    playMusic();
  }
});

entryMusic.addEventListener('playing', () => {
  musicPlaying = true;
  updateSoundControls();
});
entryMusic.addEventListener('pause', () => {
  musicPlaying = false;
  updateSoundControls();
});
entryMusic.addEventListener('waiting', () => {
  musicPlaying = false;
  updateSoundControls();
});
entryMusic.addEventListener('volumechange', updateSoundControls);
entryMusic.addEventListener('error', () => {
  musicPlaying = false;
  updateSoundControls();
  soundStatus.textContent = 'Não foi possível reproduzir a música';
});
entryMusic.addEventListener('ended', () => {
  musicEnabled = false;
  musicPlaying = false;
  updateSoundControls();
  saveMusicState();
});

function suspendMusic() {
  saveMusicState();
  musicPlaying = false;
  entryMusic.pause();
  updateSoundControls();
}

function resumeMusicAfterReturn() {
  if (document.hidden || (musicPlaying && !entryMusic.paused)) {
    return;
  }

  restoreMusicState();

  if (entryMusic.readyState >= 1) {
    restoreMusicPosition();
  }

  updateSoundControls();

  if (musicEnabled && !entryMusic.ended && !document.querySelector('.welcome-dialog[open]')) {
    playMusic();
  }
}

window.addEventListener('pagehide', suspendMusic);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    resumeMusicAfterReturn();
  }
});
document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    suspendMusic();
  } else {
    resumeMusicAfterReturn();
  }
});

if (entryMusic.readyState >= 1) {
  restoreMusicPosition();
} else {
  entryMusic.addEventListener('loadedmetadata', restoreMusicPosition, { once: true });
}

updateSoundControls();

if (entryMusic.hasAttribute('data-resume') && musicEnabled) {
  playMusic();
}
