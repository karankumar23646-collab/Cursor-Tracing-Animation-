let hue = 0;

document.addEventListener("mousemove", (e) => {
  createTrail(e.clientX, e.clientY);
});

function createTrail(x, y) {
  const trail = document.createElement("div");
  trail.classList.add("trail");

  document.body.appendChild(trail);

  trail.style.left = x + "px";
  trail.style.top = y + "px";

  trail.style.background = `hsl(${hue}, 100%, 60%)`;
  trail.style.boxShadow = `0 0 10px hsl(${hue}, 100%, 60%), 0 0 20px hsl(${hue}, 100%, 60%)`;

  hue += 5;

  setTimeout(() => {
  trail.style.opacity = "0";
  trail.style.transform = "scale(2)";
}, 50);
}