const button = document.getElementById('celebrateButton');
const layer = document.querySelector('.confetti-layer');
const colors = ['#b99bd2', '#e9a9c2', '#e1bd72', '#a9c8bd', '#d9c5e8'];

function celebrate() {
  for (let i = 0; i < 85; i++) {
    const piece = document.createElement('span');
    piece.className = 'confetti';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.9}s`;
    piece.style.animationDuration = `${2 + Math.random() * 1.8}s`;
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    layer.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}
button.addEventListener('click', celebrate);
window.addEventListener('load', () => setTimeout(celebrate, 450));
