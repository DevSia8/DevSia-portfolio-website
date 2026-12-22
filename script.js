(function () {
  var root = document.documentElement;
  var T = {
    fa: {
      brand: "سیاوش امیری", name: "سیاوش امیری", role: "برنامه‌نویس فرانت‌اند",
      lead: "رابط‌های سریع و ساده می‌سازم، با HTML، CSS و جاوااسکریپت خالص.",
      nav_projects: "پروژه‌ها", nav_about: "درباره من", nav_contact: "تماس",
      cta_projects: "مشاهده‌ی پروژه‌ها", cta_contact: "تماس با من",
      projects_title: "پروژه‌ها", demo: "دمو", code: "کد",
      p1_title: "عنوان پروژه‌ی اول", p2_title: "عنوان پروژه‌ی دوم", p3_title: "عنوان پروژه‌ی سوم",
      p1_desc: "دو خط توضیح درباره‌ی پروژه و کاری که برایش انجام دادید.",
      p2_desc: "دو خط توضیح درباره‌ی پروژه و کاری که برایش انجام دادید.",
      p3_desc: "دو خط توضیح درباره‌ی پروژه و کاری که برایش انجام دادید.",
      about_title: "درباره من",
      about_p: "من سیاوش هستم، برنامه‌نویس فرانت‌اند. به کدهای ساده، سریع و قابل‌نگهداری علاقه دارم و ترجیح می‌دهم تا جای ممکن بدون فریم‌ورک و وابستگی اضافه کار کنم.",
      contact_title: "تماس", email: "ایمیل", telegram: "تلگرام",
      footer: "© ۱۴۰۵ سیاوش امیری"
    },
    en: {
      brand: "Siavash Amiri", name: "Siavash Amiri", role: "Frontend developer",
      lead: "I build fast, simple interfaces with plain HTML, CSS and JavaScript.",
      nav_projects: "Projects", nav_about: "About", nav_contact: "Contact",
      cta_projects: "View projects", cta_contact: "Get in touch",
      projects_title: "Projects", demo: "Demo", code: "Code",
      p1_title: "Project one title", p2_title: "Project two title", p3_title: "Project three title",
      p1_desc: "Two lines about the project and what you did on it.",
      p2_desc: "Two lines about the project and what you did on it.",
      p3_desc: "Two lines about the project and what you did on it.",
      about_title: "About",
      about_p: "I'm Siavash, a frontend developer. I like code that is simple, fast and easy to maintain, and I work without frameworks or extra dependencies wherever I can.",
      contact_title: "Contact", email: "Email", telegram: "Telegram",
      footer: "© 2026 Siavash Amiri"
    }
  };

  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var langBtn = document.getElementById("langBtn");

  function setLang(l) {
    root.lang = l;
    root.dir = l === "fa" ? "rtl" : "ltr";
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var s = T[l][el.getAttribute("data-i18n")];
      if (s) el.textContent = s;
    });
    document.title = T[l].name + (l === "fa" ? " | Siavash Amiri" : " | سیاوش امیری");
    langBtn.textContent = l === "fa" ? "EN" : "فا";
    store("lang", l);
  }

  function setTheme(t) {
    if (t) root.setAttribute("data-theme", t);
    store("theme", t);
  }

  langBtn.addEventListener("click", function () {
    setLang(root.lang === "fa" ? "en" : "fa");
  });

  document.getElementById("themeBtn").addEventListener("click", function () {
    var dark = root.getAttribute("data-theme") === "dark" ||
      (!root.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    setTheme(dark ? "light" : "dark");
  });

  var menuBtn = document.getElementById("menuBtn");
  var nav = document.getElementById("nav");
  menuBtn.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", open);
  });
  nav.addEventListener("click", function () {
    nav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });

  var savedTheme = load("theme");
  if (savedTheme) root.setAttribute("data-theme", savedTheme);
  var savedLang = load("lang");
  if (savedLang === "en") setLang("en");
})();
