const intro = document.getElementById("intro");
const site = document.getElementById("site");
const enterBtn = document.getElementById("enterBtn");
const music = document.getElementById("bgMusic");
const soundToggle = document.getElementById("soundToggle");
const soundLabel = document.getElementById("soundLabel");
let soundOn = false;

enterBtn.addEventListener("click", () => {
  intro.classList.add("hidden");
  site.classList.add("visible");
  site.setAttribute("aria-hidden", "false");
  window.scrollTo({top: 0, behavior: "smooth"});
});

async function toggleMusic() {
  if (!music.src || music.getAttribute("src").includes("music.mp3") && !await musicCanPlay()) {
    soundLabel.textContent = "ADD MUSIC FILE";
    return;
  }
  if (soundOn) {
    music.pause();
    soundOn = false;
    soundLabel.textContent = "SOUND OFF";
  } else {
    try {
      await music.play();
      soundOn = true;
      soundLabel.textContent = "SOUND ON";
    } catch {
      soundLabel.textContent = "ADD MUSIC FILE";
    }
  }
}
function musicCanPlay() {
  return new Promise(resolve => {
    if (music.readyState >= 2) return resolve(true);
    const done = value => { music.removeEventListener("canplay", yes); music.removeEventListener("error", no); resolve(value); };
    const yes = () => done(true), no = () => done(false);
    music.addEventListener("canplay", yes, {once:true});
    music.addEventListener("error", no, {once:true});
    music.load();
  });
}
soundToggle.addEventListener("click", toggleMusic);

const searchInput = document.getElementById("searchInput");
const cards = [...document.querySelectorAll(".download-card")];
const filters = [...document.querySelectorAll(".filter")];
const resultCount = document.getElementById("resultCount");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";
function filterCards() {
  const term = searchInput.value.trim().toLowerCase();
  let visible = 0;
  cards.forEach(card => {
    const matchesCategory = activeFilter === "all" || card.dataset.category === activeFilter;
    const matchesSearch = (card.dataset.search + " " + card.innerText).toLowerCase().includes(term);
    const show = matchesCategory && matchesSearch;
    card.hidden = !show;
    if (show) visible++;
  });
  resultCount.textContent = String(visible).padStart(2, "0");
  emptyState.hidden = visible !== 0;
}
filters.forEach(button => button.addEventListener("click", () => {
  filters.forEach(item => item.classList.remove("active"));
  button.classList.add("active");
  activeFilter = button.dataset.filter;
  filterCards();
}));
searchInput.addEventListener("input", filterCards);
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT","TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") searchInput.blur();
});
document.querySelectorAll(".placeholder-link").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  alert("This is a demo download card. Edit index.html and replace this placeholder with your real download URL.");
}));
filterCards();