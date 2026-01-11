const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");

let w, h;
let stars = [];

function resize() {
  w = canvas.width = window.innerWidth;
  h = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

// Crear estrellas
function createStars() {
  stars = [];
  for (let i = 0; i < 120; i++) {
    stars.push({
      x: Math.random() * w,
      y: Math.random() * h,
      r: Math.random() * 1.5 + 0.5,
      speed: Math.random() * 1.5 + 0.5
    });
  }
}
createStars();

// Animación estrellas cayendo
function animateStars() {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "white";

  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();

    star.y += star.speed;
    if (star.y > h) {
      star.y = 0;
      star.x = Math.random() * w;
    }
  });

  requestAnimationFrame(animateStars);
}
animateStars();

// Mostrar "Te amo mamá" al tocar
document.addEventListener("click", (e) => {
  const love = document.createElement("div");
  love.className = "love";
  love.innerHTML = "Te amo mamá ❤️ 🌻";
  love.style.left = `${e.clientX}px`;
  love.style.top = `${e.clientY}px`;

  document.body.appendChild(love);

  setTimeout(() => {
    love.remove();
  }, 2500);
});
