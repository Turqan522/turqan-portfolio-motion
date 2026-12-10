"use strict";

const prefersReducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const hero = select(".hero");
const heroVideo = select("#hero-video");
const motionToggle = select(".motion-toggle");
let heroInView = true;
let motionPaused = false;

function updateHero() {
  const canPlay = !motionPaused && !prefersReducedMotion.matches && heroInView && !document.hidden;
  motionToggle.hidden = prefersReducedMotion.matches;
  motionToggle.setAttribute("aria-pressed", String(motionPaused));
  select("#motion-label").textContent = motionPaused ? "Animasiyanı başlat" : "Animasiyanı dayandır";
  if (!canPlay) {
    heroVideo.pause();
    return;
  }
  if (!heroVideo.hasAttribute("src")) heroVideo.src = heroVideo.dataset.source;
  heroVideo.play().catch(() => {
    hero.classList.remove("is-playing");
  });
}

motionToggle.addEventListener("click", () => {
  motionPaused = !motionPaused;
  updateHero();
});
heroVideo.addEventListener("playing", () => hero.classList.add("is-playing"));
heroVideo.addEventListener("pause", () => hero.classList.remove("is-playing"));
heroVideo.addEventListener("error", () => {
  hero.classList.remove("is-playing");
  motionToggle.hidden = true;
});
prefersReducedMotion.addEventListener("change", updateHero);
document.addEventListener("visibilitychange", updateHero);
updateHero();

if ("IntersectionObserver" in window) {
  const heroObserver = new IntersectionObserver(([entry]) => {
    heroInView = entry.isIntersecting;
    updateHero();
  });
  heroObserver.observe(hero);
  const revealObserver = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    }
  }, { rootMargin: "0px 0px 30px 0px" });
  document.body.classList.add("motion-ready");
  document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));
}

const progress = select(".reading-progress");
let progressFrame = 0;
function updateProgress() {
  if (progressFrame) return;
  progressFrame = requestAnimationFrame(() => {
    const pageLength = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = "scaleX(" + (pageLength > 0 ? Math.max(0, Math.min(1, scrollY / pageLength)) : 0) + ")";
    progressFrame = 0;
  });
}
addEventListener("scroll", updateProgress, { passive: true });
addEventListener("resize", updateProgress);
updateProgress();

const videoProjects = projects.filter(project => project.art);
const video = select("#project-video");
const videoTabs = select("#featured");

function selectVideo(project) {
  const source = "motion/" + project.id;
  if (video.getAttribute("src") !== source + ".mp4") {
    video.pause();
    video.poster = source + ".webp";
    video.src = source + ".mp4";
    video.load();
  }
  video.setAttribute("aria-label", project.name + " — animasiyalı layihə icmalı");
  select("#reel-label").textContent = project.label;
  select("#reel-title").textContent = project.name;
  select("#reel-description").textContent = project.summary;

  const details = make("button", "button button-small", "Layihə haqqında");
  details.type = "button";
  details.addEventListener("click", () => openDetails(project));
  select("#reel-links").replaceChildren(...projectLinks(project), details);
  for (const button of videoTabs.children) {
    button.setAttribute("aria-pressed", String(button.dataset.project === project.id));
  }
}

for (const project of videoProjects) {
  const button = make("button", "reel-tab");
  button.type = "button";
  button.dataset.project = project.id;
  const thumb = make("img", "reel-thumb");
  thumb.src = "motion/" + project.id + ".webp";
  thumb.alt = "";
  thumb.width = 160;
  thumb.height = 90;
  thumb.loading = "lazy";
  const info = make("span");
  const shortTitle = project.id === "urban" ? "Urban Crisis" : project.name;
  info.append(make("strong", "", shortTitle), make("small", "", "0:15"));
  button.setAttribute("aria-label", shortTitle + " videosunu seç");
  button.append(thumb, info);
  button.addEventListener("click", () => {
    selectVideo(project);
    select(".showcase").scrollIntoView({ block: "start" });
    video.play().catch(() => {});
  });
  videoTabs.append(button);
}
selectVideo(videoProjects[0]);

const notebookTopics = [
  ["Biznes və tələb", [2, 5, 11, 15, 16, 18, 21]],
  ["Təhsil və səhiyyə", [0, 1, 10, 12, 14, 19]],
  ["Alqoritmlər", [3, 4, 7, 8, 9, 13]],
  ["Əsaslar", [6, 17, 20]]
];
const labFilters = select("#lab-filters");
function selectTopic(topic, button) {
  for (const item of labFilters.children) item.setAttribute("aria-pressed", String(item === button));
  select("#lab-index").replaceChildren(notebookList(topic.map(index => notebooks[index])));
}
for (const [topic, indexes] of notebookTopics) {
  const button = make("button", "filter", topic);
  button.type = "button";
  button.setAttribute("aria-pressed", "false");
  button.addEventListener("click", () => selectTopic(indexes, button));
  labFilters.append(button);
}
select("#lab-total").textContent = notebooks.length;
selectTopic(notebookTopics[0][1], labFilters.firstElementChild);
