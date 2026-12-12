/* Làm chủ AI bằng Tư duy Toán học — shared behaviour (no build step, GitHub Pages ready) */
(function () {
  "use strict";
  var EN = (document.documentElement.lang || "").toLowerCase().indexOf("en") === 0;
  function T(vi, en) { return EN ? en : vi; }
  window.siteT = T;
  var NAV = [
    ["index.html", T("Trang chủ", "Home")],
    ["ly-thuyet.html", T("Lý thuyết", "Theory")],
    ["tram-1.html", T("Trạm 1", "Station 1")],
    ["tram-2.html", T("Trạm 2", "Station 2")],
    ["tram-3.html", T("Trạm 3", "Station 3")],
    ["tram-4.html", T("Trạm 4", "Station 4")],
    ["la-ban.html", T("La bàn", "Compass")],
    ["thu-vien-prompt.html", T("Thư viện prompt", "Prompt library")],
    ["cong-cu.html", T("Công cụ AI", "AI tools")],
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // ---------- background (math & AI themes) ----------
  var BGS = [
    ["neural", T("Mạng nơ-ron", "Neural network")],
    ["formulas", T("Công thức", "Formulas")],
    ["loss", T("Mặt hàm mất mát", "Loss landscape")],
    ["matrix", T("Ma trận chú ý", "Attention matrix")],
  ];
  var BK = "site-bg";
  var curBg = "neural"; try { curBg = localStorage.getItem(BK) || "neural"; } catch (e) {}
  if (!BGS.some(function (b) { return b[0] === curBg; })) curBg = "neural";
  document.documentElement.setAttribute("data-bg", curBg);
  var bgGroup = 0;
  document.querySelectorAll(".hero, .page-hero").forEach(function (h) {
    var g = "bg-" + (bgGroup++);
    var box = document.createElement("div");
    box.className = "bg-switch"; box.setAttribute("role", "radiogroup"); box.setAttribute("aria-label", T("Chọn hình nền", "Choose background"));
    box.innerHTML = '<span class="lbl">' + T("Hình nền", "Background") + "</span>" + BGS.map(function (b) {
      return '<label title="' + b[1] + '"><input type="radio" name="' + g + '" value="' + b[0] + '"' + (b[0] === curBg ? " checked" : "") + '><span class="sw sw-' + b[0] + '"></span><span class="t">' + b[1] + "</span></label>";
    }).join("");
    h.appendChild(box);
  });
  document.addEventListener("change", function (e) {
    var t = e.target; if (!t.closest || !t.closest(".bg-switch")) return;
    curBg = t.value; document.documentElement.setAttribute("data-bg", curBg);
    try { localStorage.setItem(BK, curBg); } catch (e2) {}
    document.querySelectorAll('.bg-switch input[value="' + curBg + '"]').forEach(function (x) { x.checked = true; });
  });

  // ---------- header / nav / footer ----------
  var other = (EN ? "../" : "en/") + here + location.hash;
  var langSw = '<span class="lang" role="group" aria-label="' + T("Ngôn ngữ", "Language") + '">' +
    (EN ? '<a href="' + other + '" hreflang="vi" lang="vi">VI</a><a class="on" aria-current="true">EN</a>'
        : '<a class="on" aria-current="true">VI</a><a href="' + other + '" hreflang="en" lang="en">EN</a>') + "</span>";
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="topbar"><div class="wrap">' +
      '<a class="brand" href="index.html"><small>' + T("Khoa Toán – Tin học · ĐH KHTN", "Faculty of Math &amp; Computer Science · HCMUS") + '</small><span class="sep"></span><strong>' + T("Làm chủ AI bằng Tư duy Toán học", "Mastering AI with Mathematical Thinking") + "</strong></a>" +
      '<span class="date">' + T("Tập huấn sinh viên · 13/12/2026", "Student workshop · 13 Dec 2026") + "</span>" + langSw + "</div></div>" +
      '<nav class="nav" aria-label="' + T("Điều hướng chính", "Main navigation") + '"><div class="wrap">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      "</div></nav>";
  }
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML = '<div class="wrap notebar">' + T(
      "Khoa Toán – Tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM · Chương trình tập huấn “Làm chủ Trí tuệ nhân tạo bằng Tư duy Toán học”, 08:30 – 11:00, 13/12/2026. Quy tắc: không đưa thông tin cá nhân, đề thi hay dữ liệu chưa công bố vào công cụ AI; luôn đối chiếu với quy định hiện hành của Trường/Khoa và đề cương học phần.",
      "Faculty of Mathematics &amp; Computer Science, University of Science, VNU-HCM · Student workshop “Mastering Artificial Intelligence with Mathematical Thinking”, 08:30 – 11:00, 13 Dec 2026. Rules: never put personal data, exam questions or unpublished data into AI tools; always check the current regulations of the University/Faculty and each course syllabus.") + "</div>";
  }

  // ---------- toast ----------
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove("show"); }, 1800); }
  window.siteSay = say;

  function copyText(text, btn) {
    function ok() { if (btn) { var o = btn.textContent; btn.textContent = T("Đã chép ✓", "Copied ✓"); btn.classList.add("done"); setTimeout(function () { btn.textContent = o; btn.classList.remove("done"); }, 1600); } say(T("Đã chép vào bộ nhớ tạm", "Copied to clipboard")); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, fallback); } else { fallback(); }
    function fallback() { var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); ok(); } catch (e) { say(T("Không chép được – hãy bôi đen và chép thủ công", "Could not copy – please select and copy manually")); } t.remove(); }
  }
  window.siteCopy = copyText;

  // every .prompt gets a copy button
  function wirePrompts(root) {
    (root || document).querySelectorAll(".prompt").forEach(function (p) {
      if (p.dataset.wired) return; p.dataset.wired = "1";
      var title = p.querySelector(".ptitle");
      var pre = p.querySelector("pre");
      if (!title || !pre) return;
      var b = document.createElement("button");
      b.className = "copy"; b.type = "button"; b.textContent = T("Chép prompt", "Copy prompt");
      b.addEventListener("click", function () { copyText(pre.innerText.trim(), b); });
      title.appendChild(b);
    });
  }
  wirePrompts();
  window.siteWirePrompts = wirePrompts;
  document.querySelectorAll("[data-copy-from]").forEach(function (b) {
    b.addEventListener("click", function () { var el = document.getElementById(b.dataset.copyFrom); if (el) copyText(el.innerText.trim(), null); });
  });

  // ---------- Trạm 1: rubric calculator ----------
  document.querySelectorAll("table.rubric").forEach(function (t) {
    var key = "rubric:" + here;
    var saved = {}; try { saved = JSON.parse(localStorage.getItem(key) || "{}"); } catch (e) {}
    function recalc() {
      var state = {};
      t.querySelectorAll("tbody tr").forEach(function (tr, ri) {
        var sum = 0;
        tr.querySelectorAll("select").forEach(function (s, ci) { sum += +s.value || 0; state[ri + "-" + ci] = s.value; });
        var tot = tr.querySelector(".total"); if (tot) tot.textContent = sum + "/10";
      });
      localStorage.setItem(key, JSON.stringify(state));
    }
    t.querySelectorAll("tbody tr").forEach(function (tr, ri) {
      tr.querySelectorAll("select").forEach(function (s, ci) { if (saved[ri + "-" + ci] != null) s.value = saved[ri + "-" + ci]; s.addEventListener("change", recalc); });
    });
    recalc();
  });

  // ---------- Trạm 3: checklist counter ----------
  document.querySelectorAll(".checklist[data-count]").forEach(function (c) {
    var out = document.getElementById(c.dataset.count);
    var boxes = c.querySelectorAll("input[type=checkbox]");
    function upd() { var n = 0; boxes.forEach(function (b) { if (b.checked) n++; }); if (out) out.textContent = n + "/" + boxes.length; }
    boxes.forEach(function (b) { b.addEventListener("change", upd); }); upd();
  });

  // ---------- Trạm 4: case quiz ----------
  document.querySelectorAll(".case[data-answer]").forEach(function (c) {
    var ans = c.dataset.answer.split("|");
    c.querySelectorAll(".opts button").forEach(function (b) {
      b.addEventListener("click", function () {
        c.querySelectorAll(".opts button").forEach(function (x) { x.classList.remove("sel-ok", "sel-bad"); });
        b.classList.add(ans.indexOf(b.textContent.trim()) >= 0 ? "sel-ok" : "sel-bad");
        c.querySelector(".verdict").classList.add("show");
      });
    });
  });

  // ---------- La bàn: saved form + export ----------
  var form = document.getElementById("compass-form");
  if (form) {
    var FK = "compass-form-v1";
    var data = {}; try { data = JSON.parse(localStorage.getItem(FK) || "{}"); } catch (e) {}
    form.querySelectorAll("[name]").forEach(function (el) {
      if (data[el.name] != null) el.value = data[el.name];
      el.addEventListener("input", function () { data[el.name] = el.value; localStorage.setItem(FK, JSON.stringify(data)); });
    });
    function summary() {
      var lines = [T("LA BÀN TƯ DUY TOÁN HỌC – KẾT QUẢ NHÓM", "MATHEMATICAL THINKING COMPASS – GROUP RESULTS"), ""];
      form.querySelectorAll("[name]").forEach(function (el) {
        var lab = form.querySelector('label[for="' + el.id + '"]');
        lines.push((lab ? lab.textContent : el.name) + ": " + (el.value || "—"));
      });
      return lines.join("\n");
    }
    var bc = document.getElementById("compass-copy"); if (bc) bc.addEventListener("click", function () { copyText(summary(), null); });
    var bp = document.getElementById("compass-print"); if (bp) bp.addEventListener("click", function () { window.print(); });
    var br = document.getElementById("compass-reset"); if (br) br.addEventListener("click", function () {
      if (!confirm(T("Xoá toàn bộ nội dung đã nhập trên trình duyệt này?", "Clear everything entered in this browser?"))) return;
      localStorage.removeItem(FK); data = {}; form.querySelectorAll("[name]").forEach(function (el) { el.value = ""; }); say(T("Đã xoá", "Cleared"));
    });
  }

  // ---------- filterable lists (prompt library, tools) ----------
  document.querySelectorAll("[data-filter-list]").forEach(function (wrap) {
    var list = wrap.querySelector(".filter-items");
    var search = wrap.querySelector(".search");
    var btns = wrap.querySelectorAll(".filters button");
    var empty = wrap.querySelector(".empty");
    var cat = "all";
    function norm(s) { return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d"); }
    function apply() {
      var q = norm(search ? search.value : ""), n = 0;
      list.querySelectorAll("[data-cat]").forEach(function (it) {
        var show = (cat === "all" || it.dataset.cat === cat) && (!q || norm(it.innerText).indexOf(q) >= 0);
        it.style.display = show ? "" : "none"; if (show) n++;
      });
      if (empty) empty.style.display = n ? "none" : "block";
      var cnt = wrap.querySelector(".count"); if (cnt) cnt.textContent = n;
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { btns.forEach(function (x) { x.classList.remove("on"); }); b.classList.add("on"); cat = b.dataset.cat; apply(); }); });
    if (search) search.addEventListener("input", apply);
    apply();
  });
})();
