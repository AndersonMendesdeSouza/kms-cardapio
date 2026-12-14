const entryMusic = document.getElementById('entry-music');
const soundControls = document.querySelector('.entry-sound');
const soundToggle = document.getElementById('sound-toggle');
const soundToggleLabel = document.getElementById('sound-toggle-label');
const soundVolume = document.getElementById('sound-volume');
const soundVolumeValue = document.getElementById('sound-volume-value');
const soundStatus = document.getElementById('sound-status');
const welcomeDialog = document.getElementById('welcome-dialog');
const welcomeConfirm = document.getElementById('welcome-confirm');

entryMusic.volume = Number(soundVolume.value) / 100;
soundControls.hidden = false;

function updateSoundControls() {
  const isSilent = entryMusic.muted || entryMusic.volume === 0;
  soundControls.dataset.muted = String(isSilent || entryMusic.paused);

  if (entryMusic.ended) {
    soundToggleLabel.textContent = 'Ouvir novamente';
    soundStatus.textContent = 'Música encerrada';
  } else if (entryMusic.paused) {
    soundToggleLabel.textContent = 'Ativar som';
    soundStatus.textContent = 'Toque em Ativar som para ouvir';
  } else if (isSilent) {
    soundToggleLabel.textContent = 'Ativar som';
    soundStatus.textContent = 'Som desativado';
  } else {
    soundToggleLabel.textContent = 'Volume';
    soundStatus.textContent = 'Música ambiente';
  }

  const volumeText = `${soundVolume.value}%`;
  soundVolumeValue.textContent = volumeText;
  soundVolume.setAttribute('aria-valuetext', volumeText);
}

async function playMusic() {
  try {
    await entryMusic.play();
    updateSoundControls();
  } catch (error) {
    if (error.name === 'NotAllowedError') {
      soundStatus.textContent = 'Toque em Ativar som para ouvir';
    } else {
      soundStatus.textContent = 'Não foi possível reproduzir a música';
      console.error('Erro ao reproduzir a música da tela inicial:', error);
    }
  }
}

welcomeConfirm.addEventListener('click', () => {
  playMusic();
  welcomeDialog.close();
  soundToggle.focus();
});

soundToggle.addEventListener('click', () => {
  if (entryMusic.paused || entryMusic.muted || entryMusic.volume === 0) {
    entryMusic.muted = false;

    if (entryMusic.volume === 0) {
      soundVolume.value = '30';
      entryMusic.volume = 0.3;
    }

    playMusic();
  } else {
    entryMusic.muted = true;
  }

  updateSoundControls();
});

soundVolume.addEventListener('input', () => {
  entryMusic.volume = Number(soundVolume.value) / 100;
  entryMusic.muted = entryMusic.volume === 0;
  updateSoundControls();

  if (entryMusic.paused && entryMusic.volume > 0) {
    playMusic();
  }
});

entryMusic.addEventListener('play', updateSoundControls);
entryMusic.addEventListener('volumechange', updateSoundControls);
entryMusic.addEventListener('ended', updateSoundControls);

updateSoundControls();
welcomeDialog.showModal();
