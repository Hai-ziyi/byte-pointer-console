const languageButton = document.querySelector(".language-toggle");
const translatableElements = document.querySelectorAll("[data-en][data-zh]");
const yearElement = document.querySelector("#year");

yearElement.textContent = String(new Date().getFullYear());

languageButton.addEventListener("click", () => {
  const useChinese = document.documentElement.lang === "en";
  const language = useChinese ? "zh" : "en";

  document.documentElement.lang = language;
  translatableElements.forEach((element) => {
    element.innerHTML = element.dataset[language];
  });
  languageButton.setAttribute("aria-pressed", String(useChinese));
  languageButton.setAttribute("aria-label", useChinese ? "Switch to English" : "切换到中文");
});
