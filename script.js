(function () {
  var R = document.documentElement;
  function $(s) { return document.querySelector(s); }
  function $$(s) { return [].slice.call(document.querySelectorAll(s)); }
  function save(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function load(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }

  var D = window.SITE || {}, S = D.settings || {};
  var KEY = S.formKey || "YOUR_WEB3FORMS_ACCESS_KEY";
  var TO = S.email || "devsia@example.com";

  var T = {
    fa: {
      brand: "سیاوش امیری", name: "سیاوش امیری", role: "برنامه‌نویس فرانت‌اند",
      lead: "رابط‌هایی سریع، تمیز و قابل‌اعتماد می‌سازم؛ با HTML، CSS و جاوااسکریپت.",
      nav_p: "پروژه‌ها", nav_a: "درباره من", nav_c: "تماس",
      cta_p: "مشاهده‌ی پروژه‌ها", cta_cv: "دانلود رزومه",
      pt: "پروژه‌ها", demo: "دمو", code: "کد",
      p1t: "دامینو", p1d: "مکانی امن برای خرید و فروش دامنه‌های خاص.", p2t: "پروژه‌ی نمونه ۲", p3t: "پروژه‌ی نمونه ۳",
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
      p1t: "Domaino", p1d: "A safe place to buy and sell special domains.", p2t: "Sample project 2", p3t: "Sample project 3",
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
    $$("[data-fa]").forEach(function (el) { el.textContent = el.getAttribute("data-" + l) || ""; });
    $("#langBtn").textContent = l === "fa" ? "EN" : "فا";
    $("#cv").setAttribute("href", (S.resume && S.resume[l]) || "files/resume-" + l + ".pdf");
    document.title = "Siavash Amiri | سیاوش امیری";
    split();
    if (manual) save("lang", l);
  }

  // زبان پیش‌فرض: انتخاب ذخیره‌شده، وگرنه زبان مرورگر، وگرنه کشور بر اساس IP
  // رندر پروژه‌ها و لینک‌های تماس از data/content.js (با پنل مدیریت ویرایش می‌شود)
  function mk(t, c, x) { var e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; }
  function bi(e, o) { o = o || {}; e.setAttribute("data-fa", o.fa || ""); e.setAttribute("data-en", o.en || o.fa || ""); return e; }
  function safe(u) { return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(u || "") ? u : ""; }
  function ext(a, u) { a.href = u; if (/^https?:/i.test(u)) { a.target = "_blank"; a.rel = "noopener"; } }
  (D.projects || []).forEach(function (p) {
    var c = mk("article", "card"); c.setAttribute("data-r", "");
    var sh = mk("div", "shot"), inn = mk("div", "inner");
    if (/^(uploads|images)\//.test(p.image || "")) { var im = mk("img"); im.src = p.image; im.alt = (p.title && p.title.en) || ""; im.loading = "lazy"; inn.appendChild(im); }
    sh.appendChild(inn); c.appendChild(sh);
    c.appendChild(bi(mk("h3", p.big ? "big" : ""), p.title)); c.appendChild(bi(mk("p"), p.desc));
    var tg = mk("ul", "tags"); (p.tags || []).forEach(function (x) { tg.appendChild(mk("li", "", x)); }); c.appendChild(tg);
    var lk = mk("div", "links");
    [["demo", T.fa.demo, T.en.demo], ["code", T.fa.code, T.en.code]].forEach(function (k) {
      var u = safe(p[k[0]]); if (!u) return;
      var a = bi(mk("a"), { fa: k[1], en: k[2] }); ext(a, u); lk.appendChild(a);
    });
    c.appendChild(lk); $("#grid").appendChild(c);
  });
  (D.contacts || []).forEach(function (c) {
    var li = mk("li"); li.setAttribute("data-r", ""); li.appendChild(bi(mk("span"), c.label));
    var a = mk("a", "", c.text); a.dir = "ltr"; var u = safe(c.url); if (u) ext(a, u);
    li.appendChild(a); $("#clinks").appendChild(li);
  });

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
    var dark = R.getAttribute("data-theme") === "dark";
    var t = dark ? "light" : "dark";
    R.setAttribute("data-theme", t); save("theme", t);
  });
  var st = load("theme"); if (st) R.setAttribute("data-theme", st);

  var nav = $("#nav"), mb = $("#menuBtn");
  mb.addEventListener("click", function () { mb.setAttribute("aria-expanded", nav.classList.toggle("open")); });
  nav.addEventListener("click", function () { nav.classList.remove("open"); mb.setAttribute("aria-expanded", "false"); });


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

  // تقسیم تیترها به کلمه برای انیمیشن
  function split() {
    $$("[data-split]").forEach(function (el) {
      el.innerHTML = el.textContent.trim().split(/\s+/).map(function (w, i) {
        return '<span class="w"><span style="--i:' + i + '">' + w + "</span></span>";
      }).join(" ");
    });
  }
  split();

  // انیمیشن‌ها (جاوااسکریپت خالص، بدون کتابخانه)
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  R.classList.add("js");
  $$(".hl").forEach(function (el, i) { if (!el.style.getPropertyValue("--i")) el.style.setProperty("--i", i); });
  addEventListener("load", function () { setTimeout(function () { R.classList.add("ready"); }, 80); });
  setTimeout(function () { R.classList.add("ready"); }, 1500);

  var io = new IntersectionObserver(function (es) {
    var k = 0;
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var t = e.target; t.style.setProperty("--i", k++); t.classList.add("in"); io.unobserve(t);
      if (t.hasAttribute("data-r")) setTimeout(function () { t.removeAttribute("data-r"); }, 2200);
    });
  }, { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
  $$("[data-r], .section [data-split]").forEach(function (el) { io.observe(el); });

  var fine = matchMedia("(hover:hover) and (pointer:fine)").matches;
  var tx = innerWidth / 2, ty = innerHeight / 3, cx = tx, cy = ty, rx = tx, ry = ty;
  var cur = $(".cur"), ring = $(".ring"), bar = $(".bar"), pb = $(".pblur"), arcs = $$(".arc"), deco = $$(".d8"), ht = $(".hero-text");
  if (fine) {
    R.classList.add("has-cursor");
    addEventListener("mousemove", function (e) { tx = e.clientX; ty = e.clientY; });
    document.addEventListener("mouseover", function (e) {
      ring.classList.toggle("big", !!e.target.closest("a,button,.card,input,textarea,li"));
    });
    $$(".card").forEach(function (c) {
      c.addEventListener("mousemove", function (e) {
        var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
        c.style.setProperty("--gx", x * 100 + "%"); c.style.setProperty("--gy", y * 100 + "%");
        c.style.transform = "perspective(800px) rotateX(" + -(y - 0.5) * 9 + "deg) rotateY(" + (x - 0.5) * 9 + "deg) translateY(-4px)";
      });
      c.addEventListener("mouseleave", function () { c.style.transform = ""; });
    });
  }

  function loop() {
    cx += (tx - cx) * 0.14; cy += (ty - cy) * 0.14;
    rx += (tx - rx) * 0.2; ry += (ty - ry) * 0.2;
    var nx = (cx / innerWidth - 0.5) * 2, ny = (cy / innerHeight - 0.5) * 2, sy = scrollY;
    var max = document.documentElement.scrollHeight - innerHeight;
    bar.style.transform = "scaleX(" + (max > 0 ? sy / max : 0) + ")";
    pb.style.opacity = Math.max(0, Math.min(1, (max - sy) / 140));
    if (fine) {
      R.style.setProperty("--mx", cx + "px"); R.style.setProperty("--my", cy + "px");
      cur.style.transform = "translate(" + tx + "px," + ty + "px)";
      ring.style.transform = "translate(" + rx + "px," + ry + "px)";
    }
    deco.forEach(function (d) {
      var k = parseFloat(d.getAttribute("data-d"));
      d.style.transform = "translate3d(" + nx * k * 70 + "px," + (ny * k * 70 - sy * k * 0.35) + "px,0) rotate(" + nx * k * 18 + "deg)";
    });
    arcs.forEach(function (a, i) {
      a.style.transform = "translate3d(" + -nx * (18 + i * 10) + "px," + (-ny * (12 + i * 8) + sy * 0.18) + "px,0)";
    });
    if (ht) { ht.style.transform = "translateY(" + sy * 0.22 + "px)"; ht.style.opacity = Math.max(0, 1 - sy / 650); }
    requestAnimationFrame(loop);
  }
  loop();
})();
