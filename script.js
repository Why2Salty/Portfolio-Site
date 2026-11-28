(function () {
  var en = {
    h1a: "Hey,",
    h1b: "I'm",
    heroDesc: "I write code, I make games, and I'm always trying to learn something new. You can check out what I've made below.",
    btnAbout: "About me",
    btnProjects: "My projects",
    navAbout: "About",
    navProjects: "Projects",
    navWork: "Work with me",
    navContact: "Contact",
    aboutTitle: "About me",
    aboutText: "I'm a student who is interested in software and technology and always trying to improve myself. I started my software journey in 2020 by making games with Unity. I'm interested in various programming languages and web technologies, and I love learning new things and turning my ideas into projects.",
    skillsTitle: "Skills",
    now: "Currently",
    student: "High school student",
    projectsTitle: "My projects",
    umbraAlt: "Screenshot from my game Umbra",
    umbraMeta: "My game jam project · 3 days",
    umbraText: "My third ever project made for GMTK Game Jam 2026. I started the jam late, so I only had 3 days. Apart from the assets, the code, design and everything else is my own work.",
    workStatus: "Open to freelance work",
    workTitle: "Want to work together?",
    workText: "I'm open to new projects and freelance work. If you have a game idea, a website or a small software job in mind, let's talk and make it happen together.",
    workBtn: "Contact Me",
    langsTitle: "Languages",
    langTr: "Turkish",
    langEn: "English",
    emailLabel: "Email",
    topLabel: "Back to top"
  };

  var textNodes = document.querySelectorAll("[data-i18n]");
  var altNodes = document.querySelectorAll("[data-i18n-alt]");
  var labelNodes = document.querySelectorAll("[data-i18n-label]");
  var buttons = document.querySelectorAll(".lang-switch button");

  textNodes.forEach(function (el) { el._tr = el.textContent; });
  altNodes.forEach(function (el) { el._tr = el.getAttribute("alt"); });
  labelNodes.forEach(function (el) { el._tr = el.getAttribute("aria-label"); });

  function pick(el, key, lang) {
    return lang === "en" && en[key] !== undefined ? en[key] : el._tr;
  }

  function apply(lang) {
    document.documentElement.lang = lang;
    textNodes.forEach(function (el) {
      el.textContent = pick(el, el.getAttribute("data-i18n"), lang);
    });
    altNodes.forEach(function (el) {
      el.setAttribute("alt", pick(el, el.getAttribute("data-i18n-alt"), lang));
    });
    labelNodes.forEach(function (el) {
      el.setAttribute("aria-label", pick(el, el.getAttribute("data-i18n-label"), lang));
    });
    buttons.forEach(function (btn) {
      btn.setAttribute("aria-pressed", btn.getAttribute("data-lang") === lang ? "true" : "false");
    });
  }

  var saved = null;
  try { saved = localStorage.getItem("lang"); } catch (e) {}
  apply(saved === "en" ? "en" : "tr");

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var lang = btn.getAttribute("data-lang");
      apply(lang);
      try { localStorage.setItem("lang", lang); } catch (e) {}
    });
  });
})();

const toTop = document.getElementById('toTop');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function updateScrollProgress() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0
    ? Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100))
    : 0;

  toTop.style.setProperty('--p', percent.toFixed(1));
  toTop.classList.toggle('show', window.scrollY > 300);
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

toTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' });
});