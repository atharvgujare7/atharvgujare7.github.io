// ===== Footer year =====
document.getElementById("year").textContent = new Date().getFullYear();

// ===== Dark mode (remembers choice) =====
const root = document.documentElement;
const themeBtn = document.querySelector(".theme-toggle");
const getSaved = () => { try { return localStorage.getItem("theme"); } catch { return null; } };
const save = (v) => { try { localStorage.setItem("theme", v); } catch { /* ignore */ } };

const initial = getSaved() || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
root.setAttribute("data-theme", initial);
themeBtn.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  save(next);
});

// ===== Mobile menu =====
const toggle = document.querySelector(".nav-toggle");
const links = document.querySelector(".nav-links");
toggle.addEventListener("click", () => {
  const open = links.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
});
links.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => links.classList.remove("open"))
);

// ===== Project filters =====
const filters = document.querySelectorAll(".filter");
const projects = document.querySelectorAll(".project");
filters.forEach((btn) =>
  btn.addEventListener("click", () => {
    filters.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const f = btn.dataset.filter;
    projects.forEach((p) =>
      p.classList.toggle("hide", f !== "all" && p.dataset.category !== f)
    );
  })
);

// ===== Animated counters =====
const animateCount = (el) => {
  const target = +el.dataset.count;
  const start = performance.now();
  const step = (now) => {
    const t = Math.min((now - start) / 1200, 1);
    el.textContent = Math.floor(t * target);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
};

// ===== Scroll reveal =====
document.querySelectorAll(".card, .steps li, .section-title").forEach((el) => el.classList.add("reveal"));
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("visible");
      if (e.target.dataset.count) animateCount(e.target);
      io.unobserve(e.target);
    }),
  { threshold: 0.15 }
);
document.querySelectorAll(".reveal, [data-count]").forEach((el) => io.observe(el));

// ===== Contact form (Formspree, no page reload) =====
const form = document.querySelector(".form");
const status = document.querySelector(".form-status");
// The form stays hidden until a real Formspree ID is added in index.html.
if (!form.getAttribute("action").includes("YOUR_FORM_ID")) form.hidden = false;
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  status.textContent = "Sending…";
  try {
    const res = await fetch(form.action, {
      method: "POST",
      body: new FormData(form),
      headers: { Accept: "application/json" },
    });
    if (!res.ok) throw new Error();
    form.reset();
    status.textContent = "Thanks! I'll get back to you within 24 hours.";
  } catch {
    status.textContent = "Something went wrong — please email me directly.";
  }
});
