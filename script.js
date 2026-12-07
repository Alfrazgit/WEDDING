const scrollIndicator = document.getElementById("scrollIndicator");
const panels = [...document.querySelectorAll(".panel")];
const downloadButton = document.querySelector(".invitation-download a");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function nextScrollTarget() {
  const nextPanel = panels.find((panel) => panel.getBoundingClientRect().top > 16);
  if (nextPanel) return nextPanel;

  if (downloadButton && downloadButton.getBoundingClientRect().bottom > window.innerHeight) {
    return downloadButton;
  }
}

function updateScrollIndicator() {
  scrollIndicator.hidden = !nextScrollTarget();
}

window.addEventListener("scroll", updateScrollIndicator, { passive: true });
window.addEventListener("resize", updateScrollIndicator);
updateScrollIndicator();

scrollIndicator.addEventListener("click", () => {
  nextScrollTarget()?.scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth",
    block: "start",
  });
});

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const entranceObserver = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add("entrance");
      entranceObserver.unobserve(entry.target);
    }
  }, { rootMargin: "0px 0px -8% 0px" });

  document.querySelectorAll(".content > *").forEach((element) => {
    element.classList.add("awaiting-entrance");
    entranceObserver.observe(element);
  });
}
