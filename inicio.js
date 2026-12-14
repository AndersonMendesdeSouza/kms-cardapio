const welcomeDialog = document.getElementById('welcome-dialog');
const welcomeConfirm = document.getElementById('welcome-confirm');

welcomeConfirm.addEventListener('click', () => {
  playMusic();
  welcomeDialog.close();
  soundToggle.focus();
});

welcomeDialog.showModal();
