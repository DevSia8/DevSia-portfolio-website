(function () {
  var R = document.documentElement;
  function $(s) { return document.querySelector(s); }
  function $$(s) { return [].slice.call(document.querySelectorAll(s)); }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var KEY = "YOUR_WEB3FORMS_ACCESS_KEY"; // کلید Web3Forms را اینجا بگذارید
  var TO = "devsia@example.com";

  var T = {
    fa: {
      brand: "سیاوش امیری", name: "سیاوش امیری", role: "برنامه‌نویس فرانت‌اند",
      lead: "رابط‌هایی سریع، تمیز و قابل‌اعتماد می‌سازم؛ با HTML، CSS و جاوااسکریپت.",
      nav_p: "پروژه‌ها", nav_a: "درباره من", nav_c: "تماس",
      cta_p: "مشاهده‌ی پروژه‌ها", cta_cv: "دانلود رزومه",
      pt: "پروژه‌ها", demo: "دمو", code: "کد",
      p1t: "پروژه‌ی نمونه ۱", p2t: "پروژه‌ی نمونه ۲", p3t: "پروژه‌ی نمونه ۳",
      pd: "متن نمونه برای معرفی پروژه. بعداً با توضیح واقعی جایگزین می‌شود.",
      at: "درباره من",
      a1: "من سیاوش امیری هستم، برنامه‌نویس فرانت‌اند از ایران. به ساختن رابط‌هایی علاقه دارم که برای کاربر روان باشند و برای توسعه‌دهنده‌ی بعدی خوانا.",
      a2: "بیشتر با جاوااسکریپت خالص کار می‌کنم و این روزها Vue.js را یاد می‌گیرم. معتقدم اعتماد از جزئیات کوچک ساخته می‌شود: سرعت، دقت و کدی که بتوان به آن تکیه کرد.",
      st: "مهارت‌ها", learn: "در حال یادگیری", wt: "روش کار من",
      w1: "سرعت: صفحه‌ها سبک و سریع بارگذاری شوند.",
      w2: "دسترسی‌پذیری: سایت برای همه قابل استفاده باشد.",
      w3: "سادگی: کد تمیز و بدون وابستگی اضافه.",
      ct: "تماس", cl: "برای همکاری یا هر پرسشی پیام بدهید. در اسرع وقت پاسخ می‌دهم.",
      mail: "ایمیل", f_name: "نام", f_mail: "ایمیل", f_msg: "پیام", f_send: "ارسال پیام",
      f_sending: "در حال ارسال…", f_ok: "پیام شما ارسال شد. ممنون!",
      f_err: "ارسال نشد. برنامه‌ی ایمیل شما باز می‌شود.", f_inv: "لطفاً همه‌ی فیلدها را پر کنید.",
      foot: "© ۱۴۰۵ سیاوش امیری"
    },
    en: {
      brand: "Siavash Amiri", name: "Siavash Amiri", role: "Frontend Developer",
      lead: "I build fast, clean and dependable interfaces with HTML, CSS and JavaScript.",
      nav_p: "Projects", nav_a: "About", nav_c: "Contact",
      cta_p: "View projects", cta_cv: "Download résumé",
      pt: "Projects", demo: "Demo", code: "Code",
      p1t: "Sample project 1", p2t: "Sample project 2", p3t: "Sample project 3",
      pd: "Placeholder text introducing the project. It will be replaced with a real description.",
      at: "About",
      a1: "I'm Siavash Amiri, a frontend developer from Iran. I enjoy building interfaces that feel smooth to the user and read clearly to the next developer.",
      a2: "I work mostly with vanilla JavaScript and am currently learning Vue.js. I believe trust is built from small details: speed, care, and code you can rely on.",
      st: "Skills", learn: "learning", wt: "How I work",
      w1: "Speed: pages stay light and load fast.",
      w2: "Accessibility: the site works for everyone.",
      w3: "Simplicity: clean code, no needless dependencies.",
      ct: "Contact", cl: "Write to me about work or any question. I'll reply as soon as I can.",
      mail: "Email", f_name: "Name", f_mail: "Email", f_msg: "Message", f_send: "Send message",
      f_sending: "Sending…", f_ok: "Your message was sent. Thank you!",
      f_err: "Couldn't send. Your email app will open instead.", f_inv: "Please fill in all fields.",
      foot: "© 2026 Siavash Amiri"
    }
  };
  var lang = "fa";

  function setLang(l, manual) {
    lang = l;
    R.lang = l; R.dir = l === "fa" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) { el.textContent = T[l][el.getAttribute("data-i18n")] || ""; });
    $("#langBtn").textContent = l === "fa" ? "EN" : "فا";
    $("#cv").setAttribute("href", "files/resume-" + l + ".pdf");
    document.title = "Siavash Amiri | سیاوش امیری";
    if (manual) save("lang", l);
  }

  // زبان پیش‌فرض: انتخاب ذخیره‌شده، وگرنه زبان مرورگر، وگرنه کشور بر اساس IP
  var saved = load("lang");
  setLang(saved || ((navigator.language || "").toLowerCase().indexOf("fa") === 0 ? "fa" : "en"));
  if (!saved) {
    var ac = window.AbortController ? new AbortController() : null;
    if (ac) setTimeout(function () { ac.abort(); }, 2500);
    fetch("https://www.cloudflare.com/cdn-cgi/trace", ac ? { signal: ac.signal } : {})
      .then(function (r) { return r.text(); })
      .then(function (t) {
        var m = /loc=(\w+)/.exec(t);
        if (m && !load("lang")) setLang(m[1] === "IR" ? "fa" : "en");
      }).catch(function () {});
  }

  $("#langBtn").addEventListener("click", function () { setLang(lang === "fa" ? "en" : "fa", true); });
  $("#themeBtn").addEventListener("click", function () {
    var dark = R.getAttribute("data-theme") === "dark" ||
      (!R.getAttribute("data-theme") && matchMedia("(prefers-color-scheme: dark)").matches);
    var t = dark ? "light" : "dark";
    R.setAttribute("data-theme", t); save("theme", t);
  });
  var st = load("theme"); if (st) R.setAttribute("data-theme", st);

  var nav = $("#nav"), mb = $("#menuBtn");
  mb.addEventListener("click", function () { mb.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  nav.addEventListener("click", function () { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); });

  var track = $("#track"); track.innerHTML += track.innerHTML;

  // پیش‌نمایش پروژه: مقدار جابه‌جایی هنگام هاور
  function shifts() {
    $$(".shot").forEach(function (s) {
      s.style.setProperty("--shift", Math.min(0, s.clientHeight - s.firstElementChild.offsetHeight) + "px");
    });
  }
  shifts(); addEventListener("load", shifts); addEventListener("resize", shifts);

  // فرم تماس
  var form = $("#form"), status = $("#status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var d = new FormData(form), n = d.get("name"), m = d.get("email"), msg = d.get("message");
    if (!n || !m || !msg || !form.email.validity.valid) { status.textContent = T[lang].f_inv; return; }
    function fallback() {
      status.textContent = T[lang].f_err;
      location.href = "mailto:" + TO + "?subject=" + encodeURIComponent("Portfolio: " + n) +
        "&body=" + encodeURIComponent(msg + "\n\n" + n + " <" + m + ">");
    }
    if (KEY.indexOf("YOUR_") === 0) return fallback();
    status.textContent = T[lang].f_sending;
    d.append("access_key", KEY); d.append("subject", "Portfolio message from " + n);
    fetch("https://api.web3forms.com/submit", { method: "POST", body: d })
      .then(function (r) { return r.json(); })
      .then(function (j) { if (j.success) { status.textContent = T[lang].f_ok; form.reset(); } else fallback(); })
      .catch(fallback);
  });

  // انیمیشن‌ها
  var calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var g = window.gsap;
  if (!g || calm) return;
  if (window.ScrollTrigger) g.registerPlugin(ScrollTrigger);

  var tl = g.timeline({ defaults: { ease: "power3.out" } });
  tl.from(".hero .hl", { y: 50, opacity: 0, duration: 0.9, stagger: 0.14 })
    .from(".big", { scale: 0.5, rotation: -120, opacity: 0, duration: 1.4, ease: "elastic.out(1,.6)" }, 0.1);

  if (window.ScrollTrigger) {
    g.set("[data-anim]", { opacity: 0, y: 40 });
    ScrollTrigger.batch("[data-anim]", {
      start: "top 90%", once: true,
      onEnter: function (b) { g.to(b, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }); }
    });
    $$(".mark").forEach(function (m) {
      g.to(m, { rotation: 360, ease: "none", scrollTrigger: { trigger: m, scrub: 1, start: "top bottom", end: "bottom top" } });
    });
    g.to(".big", { y: 120, rotation: 25, ease: "none", scrollTrigger: { trigger: ".hero", scrub: 1, start: "top top", end: "bottom top" } });
    g.to(track, { x: -60, ease: "none", scrollTrigger: { trigger: ".marquee", scrub: 1 } });
  }

  // حرکت موس
  if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
    R.classList.add("has-cursor");
    var cx = g.quickTo(".cur", "x", { duration: 0.1 }), cy = g.quickTo(".cur", "y", { duration: 0.1 });
    var rx = g.quickTo(".ring", "x", { duration: 0.45 }), ry = g.quickTo(".ring", "y", { duration: 0.45 });
    var big = g.quickTo(".big", "rotationY", { duration: 1 }), bx = g.quickTo(".big", "rotationX", { duration: 1 });
    addEventListener("mousemove", function (e) {
      cx(e.clientX); cy(e.clientY); rx(e.clientX); ry(e.clientY);
      big((e.clientX / innerWidth - 0.5) * 50); bx(-(e.clientY / innerHeight - 0.5) * 50);
    });
    document.addEventListener("mouseover", function (e) {
      $(".ring").classList.toggle("big", !!e.target.closest("a,button,.card,input,textarea"));
    });
    $$("[data-mag]").forEach(function (el) {
      el.addEventListener("mousemove", function (e) {
        var r = el.getBoundingClientRect();
        g.to(el, { x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3, duration: 0.3 });
      });
      el.addEventListener("mouseleave", function () { g.to(el, { x: 0, y: 0, duration: 0.8, ease: "elastic.out(1,.4)" }); });
    });
    $$(".card").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect();
        g.to(c, { rotationY: ((e.clientX - r.left) / r.width - 0.5) * 8, rotationX: -((e.clientY - r.top) / r.height - 0.5) * 8,
          transformPerspective: 800, duration: 0.4 });
      });
      c.addEventListener("mouseleave", function () { g.to(c, { rotationX: 0, rotationY: 0, duration: 0.7 }); });
    });
  }
})();
