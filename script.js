const audio = document.getElementById("backgroundMusic");
const musicToggle = document.getElementById("musicToggle");
const musicStatus = document.getElementById("musicStatus");
const openLetter = document.getElementById("openLetter");

async function playMusic() {
  try {
    await audio.play();
    musicToggle.textContent = "Ⅱ";
    musicStatus.textContent = "Now playing · Perfect";
  } catch (error) {
    musicStatus.textContent = "Tap ♫ to play · Perfect";
  }
}
function pauseMusic() {
  audio.pause();
  musicToggle.textContent = "♫";
  musicStatus.textContent = "Paused · Perfect";
}
musicToggle.addEventListener("click", () => audio.paused ? playMusic() : pauseMusic());
openLetter.addEventListener("click", async () => {
  await playMusic();
  document.getElementById("letter").scrollIntoView({behavior:"smooth"});
});
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));
