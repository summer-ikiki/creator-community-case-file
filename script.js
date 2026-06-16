const languageButtons = Array.from(document.querySelectorAll("[data-lang-option]"));
const html = document.documentElement;
const body = document.body;

const titles = {
  zh: "创作者社区增长实战档案 | Zhe Chen",
  en: "Creator Community Growth Case File | Zhe Chen",
};

function setLanguage(lang) {
  const safeLang = lang === "en" ? "en" : "zh";
  body.classList.toggle("lang-en", safeLang === "en");
  body.classList.toggle("lang-zh", safeLang === "zh");
  html.lang = safeLang === "en" ? "en" : "zh-CN";
  document.title = titles[safeLang];

  languageButtons.forEach((button) => {
    const active = button.dataset.langOption === safeLang;
    button.setAttribute("aria-pressed", String(active));
  });

  try {
    window.localStorage.setItem("creatorCommunityCaseLang", safeLang);
  } catch (_) {
    // localStorage can be unavailable in some preview contexts.
  }
}

languageButtons.forEach((button) => {
  button.addEventListener("click", () => setLanguage(button.dataset.langOption));
});

try {
  const savedLang = window.localStorage.getItem("creatorCommunityCaseLang");
  if (savedLang) setLanguage(savedLang);
} catch (_) {
  setLanguage("zh");
}

if (window.lucide) {
  window.lucide.createIcons();
}
