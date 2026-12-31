const canvas = document.getElementById("stars");
const ctx = canvas.getContext("2d");
let stars = [];
let width = 0;
let height = 0;

function resizeStars() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  width = window.innerWidth;
  height = window.innerHeight;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  canvas.style.width = width + "px";
  canvas.style.height = height + "px";
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(120, Math.floor(width * height / 9000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 1.2 + .15,
    a: Math.random() * .55 + .15,
    d: (Math.random() - .5) * .008
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, width, height);
  for (const star of stars) {
    star.a += star.d;
    if (star.a > .75 || star.a < .12) star.d *= -1;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, 248, 218, ${star.a})`;
    ctx.fill();
  }
  requestAnimationFrame(drawStars);
}

window.addEventListener("resize", resizeStars);
resizeStars();
drawStars();
const playButton = document.getElementById("playButton");
const musicPlayer = document.getElementById("musicPlayer");
const song = document.getElementById("song");

let isPlaying = false;

playButton.addEventListener("click", () => {
  if (!isPlaying) {
    musicPlayer.style.display = "block";
    musicPlayer.setAttribute("aria-hidden", "false");

    song.src = "https://www.youtube-nocookie.com/embed/2Vv-BfVoq4g?autoplay=1";

    isPlaying = true;
    playButton.classList.add("playing");
    playButton.setAttribute("aria-label", "Pause Perfect by Ed Sheeran");
  } else {
    song.src = "";
    musicPlayer.style.display = "none";

    isPlaying = false;
    playButton.classList.remove("playing");
    playButton.setAttribute("aria-label", "Play Perfect by Ed Sheeran");
  }
});