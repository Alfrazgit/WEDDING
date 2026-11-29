const scrollIndicator = document.getElementById("scrollIndicator");
const panels = [...document.querySelectorAll(".panel")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

function nextPanel() {
  return panels.find((panel) => panel.getBoundingClientRect().top > 16);
}

function updateScrollIndicator() {
  scrollIndicator.hidden = !nextPanel();
}

window.addEventListener("scroll", updateScrollIndicator, { passive: true });
window.addEventListener("resize", updateScrollIndicator);
updateScrollIndicator();

scrollIndicator.addEventListener("click", () => {
  nextPanel()?.scrollIntoView({
    behavior: reducedMotion.matches ? "instant" : "smooth",
    block: "start",
  });
});

const countdown = document.getElementById("countdown");
const countdownValue = document.getElementById("countdownValue");
const walimaStart = Date.parse(document.getElementById("walimaStart").dateTime);

function updateCountdown() {
  const minutesLeft = Math.ceil((walimaStart - Date.now()) / 60_000);
  if (minutesLeft <= 0) {
    countdown.hidden = true;
    return;
  }

  const days = Math.floor(minutesLeft / 1440);
  const hours = Math.floor((minutesLeft % 1440) / 60);
  const minutes = minutesLeft % 60;
  countdownValue.dateTime = `P${days}DT${hours}H${minutes}M`;
  countdownValue.textContent = `${days}d ${hours}h ${minutes}m`;
  countdownValue.setAttribute("aria-label", `${days} days, ${hours} hours, ${minutes} minutes`);
  countdown.hidden = false;
}

if (Number.isFinite(walimaStart) && walimaStart > Date.now()) {
  updateCountdown();
  const countdownTimer = window.setInterval(() => {
    updateCountdown();
    if (countdown.hidden) window.clearInterval(countdownTimer);
  }, 1000);
}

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
