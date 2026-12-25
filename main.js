/* ===== Tabs (Projects / Skills / Education / Certificates) ===== */
const tabs = document.querySelectorAll("[data-target]"),
  tabContents = document.querySelectorAll("[data-content]");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = document.querySelector(tab.dataset.target);

    tabContents.forEach((tc) => tc.classList.remove("filters__active"));
    target.classList.add("filters__active");

    tabs.forEach((t) => t.classList.remove("filter-tab-active"));
    tab.classList.add("filter-tab-active");
  });
});

/* ===== Dark theme ===== */
const themeButton = document.getElementById("theme-button");
const themeIcon = themeButton.querySelector("i");
const darkTheme = "dark-theme";

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.body.classList.toggle(darkTheme, isDark);
  themeIcon.className = isDark ? "ri-sun-line" : "ri-moon-line";
  themeButton.setAttribute(
    "aria-label",
    isDark ? "Switch to light theme" : "Switch to dark theme",
  );
};

// Storage can be blocked (private mode), so never let it break the page
const readTheme = () => {
  try {
    return localStorage.getItem("selected-theme");
  } catch (e) {
    return null;
  }
};
const saveTheme = (theme) => {
  try {
    localStorage.setItem("selected-theme", theme);
  } catch (e) {
    /* ignore */
  }
};

const savedTheme = readTheme();
if (savedTheme) applyTheme(savedTheme);

themeButton.addEventListener("click", () => {
  const next = document.body.classList.contains(darkTheme) ? "light" : "dark";
  applyTheme(next);
  saveTheme(next);
});

/* ===== Hide placeholder links =====
   Any link that still points to "#" (project or certificate links you have not filled in yet)
   stays hidden. Once you add a real URL it appears automatically. */
document
  .querySelectorAll(
    '.projects__card a[href="#"], .certificate__card a[href="#"]',
  )
  .forEach((link) => {
    link.style.display = "none";
  });

/* ===== Email links =====
   "mailto:" does nothing on computers with no mail app set up, so on desktop
   open Gmail's compose window instead. Phones and tablets keep "mailto:". */
if (window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
  document.querySelectorAll('a[href^="mailto:"]').forEach((link) => {
    const email = link.getAttribute("href").replace("mailto:", "");
    link.href =
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(email);
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  });
}
