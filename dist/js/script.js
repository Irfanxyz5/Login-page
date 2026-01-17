// const canvas = document.getElementById("particel");
// const ctx = canvas.getContext("2d");
// let particel = [];

// function initCanvas() {
//   canvas.width = window.innerWidth;
//   canvas.height = window.innerHeight;
//   particel = [];
//   for (let i = 0; i < 100; i++) {
//     particel.push({
//       x: Math.random() * canvas.width,
//       y: Math.random() * canvas.height,
//       size: Math.random() * 2 + 0.9,
//       speedX: Math.random() * 0.8 - 0.3,
//       speedY: Math.random() * 0.8 + 0.3,
//       opacity: Math.random() * 0.9,
//     });
//   }
// }

// function drawParticel() {
//   ctx.clearRect(0, 0, canvas.width, canvas.height);
//   particel.forEach((p) => {
//     p.x *= p.speedX;
//     p.y *= p.speedY;
//     if (p.x < 0 || p.x > canvas.width) p.speedX *= -1;
//     if (p.y < 0 || p.y > canvas.height) p.speedY *= -1;

//     ctx.fillStyle = `rgba(159, 168, 218, ${p.opacity})`;
//     ctx.beginPath();
//     ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
//     ctx.fill();
//   });
//   requestAnimationFrame(drawParticel);
// }

// window.onload = () => {
//   initCanvas();
//   drawParticel();
// };

// window.onresize = initCanvas;
