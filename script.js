const music = document.getElementById('bgMusic');
const btn = document.getElementById('musicBtn');
let isPlaying = false;

music.volume = 0.3;

function toggleMusic() {
  if (isPlaying) {
    music.pause();
    btn.textContent = '▶️ Ativar Música Ambiente';
    isPlaying = false;
  } else {
    music.play().then(() => {
      btn.textContent = '⏸️ Pausar Música';
      isPlaying = true;
    }).catch(err => {
      console.error(err);
      alert('Não foi possível reproduzir a música. Verifica o volume do dispositivo ou tenta noutro browser.');
    });
  }
}

btn.addEventListener('click', toggleMusic);

document.querySelectorAll('.card').forEach(card => {
  card.addEventListener('click', () => {
    card.classList.toggle('flipped');
  });
});
