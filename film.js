// The films (_includes/film.njk): a click on the play button or on a chapter plays the film in place of its still
// picture, with subtitles. Without this script the button is a link to the video file. Nothing of a video loads
// before the click.
for (const link of document.querySelectorAll("[data-film-play]")) {
  const figure = link.closest("[data-film]");
  const stage = link.parentElement;
  let video = null;
  const play = (seconds) => {
    if (!video) {
      video = document.createElement("video");
      video.controls = true;
      video.playsInline = true;
      video.poster = stage.querySelector("img").currentSrc;
      video.src = link.href;
      video.setAttribute("aria-label", link.querySelector(".film-title").textContent);
      if (link.dataset.vtt) {
        const track = document.createElement("track");
        Object.assign(track, { kind: "captions", src: link.dataset.vtt, srclang: link.dataset.lang, label: link.dataset.captions, default: true });
        video.append(track);
      }
      stage.replaceChildren(video);
    }
    video.currentTime = seconds;
    video.play().catch(() => {});
    video.focus();
  };
  link.addEventListener("click", (event) => {
    event.preventDefault();
    play(0);
  });
  // The chapters of this film, under it or elsewhere on the page (data-film-for names the film). When a page shows a
  // film twice, they belong to the first one.
  const jumps = [...figure.querySelectorAll("[data-film-t]"), ...document.querySelectorAll(`[data-film-for="${figure.dataset.film}"]`)];
  if (document.querySelector(`[data-film="${figure.dataset.film}"]`) === figure) {
    for (const jump of jumps) {
      jump.addEventListener("click", (event) => {
        event.preventDefault();
        stage.scrollIntoView({ block: "center", behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
        play(Number(jump.dataset.filmT));
      });
    }
  }
}

// Folded content that a link points at opens by itself: on load and when the address changes.
function openTarget() {
  const id = decodeURIComponent(location.hash.slice(1));
  const target = id && document.getElementById(id);
  const fold = target && target.closest("details");
  if (fold && !fold.open) {
    fold.open = true;
    target.scrollIntoView();
  }
}
addEventListener("hashchange", openTarget);
openTarget();
