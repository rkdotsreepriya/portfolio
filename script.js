const siteRoot = new URL(".", document.currentScript.src);
const chapters = [...document.querySelectorAll(".chapter")];
const chapterLinks = [...document.querySelectorAll(".story-rail nav a")];
const currentChapter = document.querySelector("#chapter-current");
const progressFill = document.querySelector("#progress-fill");
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function setActiveChapter(chapter) {
  const index = chapters.indexOf(chapter);
  if (index < 0) return;

  chapters.forEach((item) => item.classList.toggle("is-active", item === chapter));
  chapterLinks.forEach((link, linkIndex) => {
    if (linkIndex === index) link.setAttribute("aria-current", "step");
    else link.removeAttribute("aria-current");
  });
  currentChapter.textContent = String(index + 1).padStart(2, "0");
}

if ("IntersectionObserver" in window) {
  const chapterObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) setActiveChapter(entry.target);
    });
  }, { rootMargin: "-40% 0px -40% 0px", threshold: 0 });

  chapters.forEach((chapter) => chapterObserver.observe(chapter));
}

if (!reduceMotion && "IntersectionObserver" in window) {
  document.documentElement.classList.add("js-motion");
}

let progressFrame = 0;
function updateProgress() {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressFill.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    progressFrame = 0;
  });
}

window.addEventListener("scroll", updateProgress, { passive: true });
window.addEventListener("resize", updateProgress);
updateProgress();

// Why chapter interactive stage
const whyNavButtons = [...document.querySelectorAll(".why-nav-item")];
const whySlides = [...document.querySelectorAll(".why-slide")];
const whyStage = document.querySelector("#why-stage");
const whyPrevBtn = document.querySelector("#why-prev");
const whyNextBtn = document.querySelector("#why-next");
const whyCount = document.querySelector("#why-count");
const whyToggleBtn = document.querySelector("#why-toggle-view");
let currentWhyIndex = 0;
let isWhyViewAll = false;

function showWhySlide(index, smoothScroll = false) {
  currentWhyIndex = Math.max(0, Math.min(whySlides.length - 1, index));

  whyNavButtons.forEach((btn, i) => {
    const isActive = i === currentWhyIndex;
    btn.classList.toggle("active", isActive);
    btn.setAttribute("aria-selected", String(isActive));
  });

  if (isWhyViewAll) {
    if (smoothScroll && whySlides[currentWhyIndex]) {
      whySlides[currentWhyIndex].scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
    return;
  }

  whySlides.forEach((slide, i) => {
    const isActive = i === currentWhyIndex;
    slide.classList.toggle("active", isActive);
    slide.hidden = !isActive;
  });

  if (whyCount) {
    whyCount.textContent = `${String(currentWhyIndex + 1).padStart(2, "0")} / ${String(whySlides.length).padStart(2, "0")}`;
  }
  if (whyPrevBtn) whyPrevBtn.disabled = currentWhyIndex === 0;
  if (whyNextBtn) whyNextBtn.disabled = currentWhyIndex === whySlides.length - 1;

  if (whyStage && !isWhyViewAll) whyStage.scrollTop = 0;
}

if (whyNavButtons.length && whySlides.length) {
  whyNavButtons.forEach((btn, idx) => {
    btn.addEventListener("click", () => {
      showWhySlide(idx, true);
    });
  });

  if (whyPrevBtn) {
    whyPrevBtn.addEventListener("click", () => showWhySlide(currentWhyIndex - 1));
  }
  if (whyNextBtn) {
    whyNextBtn.addEventListener("click", () => showWhySlide(currentWhyIndex + 1));
  }

  if (whyToggleBtn && whyStage) {
    whyToggleBtn.addEventListener("click", () => {
      isWhyViewAll = !isWhyViewAll;
      whyStage.classList.toggle("view-all", isWhyViewAll);
      whyToggleBtn.classList.toggle("active", isWhyViewAll);
      whyToggleBtn.setAttribute("aria-pressed", String(isWhyViewAll));
      whyToggleBtn.textContent = isWhyViewAll ? "Step by step" : "View all 6 parts";

      if (isWhyViewAll) {
        whySlides.forEach((slide) => {
          slide.hidden = false;
        });
        if (whySlides[currentWhyIndex]) {
          whySlides[currentWhyIndex].scrollIntoView({ behavior: "smooth", block: "nearest" });
        }
      } else {
        showWhySlide(currentWhyIndex);
      }
    });
  }

  // Keyboard navigation when stage or nav is focused
  const handleWhyKey = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      showWhySlide(currentWhyIndex - 1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      showWhySlide(currentWhyIndex + 1);
    }
  };
  if (whyStage) whyStage.addEventListener("keydown", handleWhyKey);

  // Touch swipe support for why stage
  let whyTouchStartX = 0;
  let whyTouchEndX = 0;
  if (whyStage) {
    whyStage.addEventListener("touchstart", (e) => {
      whyTouchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    whyStage.addEventListener("touchend", (e) => {
      whyTouchEndX = e.changedTouches[0].screenX;
      const diff = whyTouchEndX - whyTouchStartX;
      if (Math.abs(diff) > 50 && !isWhyViewAll) {
        if (diff < 0) showWhySlide(currentWhyIndex + 1);
        else showWhySlide(currentWhyIndex - 1);
      }
    }, { passive: true });
  }

  showWhySlide(0);
}

const projects = [
  {
    type: "LEARNING SPACES · PRESCHOOL OPERATIONS",
    title: "Schools build around curiosity.",
    description: "Shaping the routines, team practices, and learning environment so children have space to follow a question—and educators have the support to follow along.",
    outcome: "Less rushing through the day. More room to notice.",
    url: new URL("projects/preschool-curiosity/", siteRoot).pathname,
  },
  {
    type: "CURRICULUM DEVELOPMENT · HOME LEARNING",
    title: "The Home Curriculum.",
    description: "A complete home school curriculum and parent guide for children aged 2 to 6, designed to make early learning at home feel warm, intentional, and joyful.",
    outcome: "A clear, confident place for parents to begin.",
    url: new URL("projects/inquiry-curriculum/", siteRoot).pathname,
  },
  {
    type: "PARENT EDUCATION · FAMILY LEARNING",
    title: "A better conversation at home.",
    description: "Helping parents be more mindful and intentional in everyday moments with their children, from presence and play to observation and response.",
    outcome: "More presence, confidence, and connection at home.",
    url: new URL("projects/family-partnerships/", siteRoot).pathname,
  },
  {
    type: "EDUCATOR DEVELOPMENT · PEOPLE & CULTURE",
    title: "Educating the Educators",
    description: "Supporting educators to reflect, build their practice, and make informed decisions—and helping leaders create the conditions for teams to thrive.",
    outcome: "Those who educate others deserve educators of their own.",
    url: new URL("projects/educating-the-educators/", siteRoot).pathname,
  },
];
let projectIndex = 0;

function showProject(index) {
  projectIndex = Math.max(0, Math.min(projects.length - 1, index));
  const project = projects[projectIndex];
  document.querySelector("#work-number").textContent = String(projectIndex + 1).padStart(2, "0");
  document.querySelector("#work-type").textContent = project.type;
  document.querySelector("#work-title").textContent = project.title;
  document.querySelector("#work-description").textContent = project.description;
  document.querySelector("#work-outcome").textContent = project.outcome;
  document.querySelector("#project-read-more").href = project.url;
  document.querySelector("#work-count").textContent = `${String(projectIndex + 1).padStart(2, "0")} / ${String(projects.length).padStart(2, "0")}`;
  document.querySelector("#work-prev").disabled = projectIndex === 0;
  document.querySelector("#work-next").disabled = projectIndex === projects.length - 1;
}

document.querySelector("#work-prev").addEventListener("click", () => showProject(projectIndex - 1));
document.querySelector("#work-next").addEventListener("click", () => showProject(projectIndex + 1));

const searchInput = document.querySelector("#resource-search");
const filterButtons = [...document.querySelectorAll(".filter-chip")];
const resourceCards = [...document.querySelectorAll(".resource-card")];
const emptyState = document.querySelector("#empty-state");
let selectedAudience = "all";

function filterResources() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  resourceCards.forEach((card) => {
    const matchesAudience = selectedAudience === "all" || card.dataset.audience === selectedAudience;
    const matchesQuery = card.dataset.search.includes(query) || card.textContent.toLowerCase().includes(query);
    const isVisible = matchesAudience && matchesQuery;
    card.hidden = !isVisible;
    if (isVisible) visibleCount += 1;
  });

  emptyState.hidden = visibleCount > 0;
}

searchInput.addEventListener("input", filterResources);
filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedAudience = button.dataset.filter;
    filterButtons.forEach((filterButton) => {
      const isActive = filterButton === button;
      filterButton.classList.toggle("active", isActive);
      filterButton.setAttribute("aria-pressed", String(isActive));
    });
    filterResources();
  });
});

setActiveChapter(chapters[0]);
