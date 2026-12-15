// 1. Jeśli zdjęcia nie ma jeszcze w folderze, pokaż spokojne puste pole
document.querySelectorAll("figure img").forEach((img) => {
  const puste = () => { img.parentElement.classList.add("puste"); img.remove(); };
  if (img.complete && img.naturalWidth === 0) puste();
  else img.addEventListener("error", puste);
});

// 2. Rolka z Facebooka ładuje się dopiero po kliknięciu
document.querySelectorAll("[data-reel]").forEach((przycisk, i) => {
  przycisk.setAttribute("aria-label", "Odtwórz rolkę " + (i + 1));
  przycisk.addEventListener("click", () => {
    const film = document.createElement("iframe");
    const link = "https://www.facebook.com/reel/" + przycisk.dataset.reel + "/";
    film.src = "https://www.facebook.com/plugins/video.php?show_text=false&autoplay=true&href=" + encodeURIComponent(link);
    film.title = "Rolka HAIR ROOM " + (i + 1);
    film.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    film.allowFullscreen = true;
    przycisk.replaceWith(film);
  });
});

// 3. Podkreśl w pasku zakładkę, którą właśnie oglądasz
const zakladki = [...document.querySelectorAll(".pasek a")];
const sekcje = zakladki.map((a) => document.querySelector(a.hash));
function zaznacz() {
  let teraz = -1;
  sekcje.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.4) teraz = i; });
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) teraz = sekcje.length - 1;
  zakladki.forEach((a, i) => {
    a.classList.toggle("aktywna", i === teraz);
    if (i === teraz) a.setAttribute("aria-current", "true"); else a.removeAttribute("aria-current");
  });
}
addEventListener("scroll", zaznacz, { passive: true });
zaznacz();
