/* Làm chủ AI bằng Tư duy Toán học — shared behaviour (no build step, GitHub Pages ready) */
(function () {
  "use strict";
  var NAV = [
    ["index.html", "Trang chủ"],
    ["ly-thuyet.html", "Lý thuyết"],
    ["tram-1.html", "Trạm 1"],
    ["tram-2.html", "Trạm 2"],
    ["tram-3.html", "Trạm 3"],
    ["tram-4.html", "Trạm 4"],
    ["la-ban.html", "La bàn"],
    ["thu-vien-prompt.html", "Thư viện prompt"],
    ["cong-cu.html", "Công cụ AI"],
  ];
  var here = (location.pathname.split("/").pop() || "index.html").toLowerCase();

  // ---------- header / nav / footer ----------
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="topbar"><div class="wrap">' +
      '<a class="brand" href="index.html"><small>Khoa Toán – Tin học · ĐH KHTN</small><span class="sep"></span><strong>Làm chủ AI bằng Tư duy Toán học</strong></a>' +
      '<span class="date">Tập huấn sinh viên · 13/12/2026</span></div></div>' +
      '<nav class="nav" aria-label="Điều hướng chính"><div class="wrap">' +
      NAV.map(function (n) { return '<a href="' + n[0] + '"' + (n[0] === here ? ' class="active" aria-current="page"' : "") + ">" + n[1] + "</a>"; }).join("") +
      "</div></nav>";
  }
  var footer = document.getElementById("site-footer");
  if (footer) {
    footer.innerHTML =
      '<div class="wrap notebar">Khoa Toán – Tin học, Trường Đại học Khoa học tự nhiên, ĐHQG-HCM · Chương trình tập huấn “Làm chủ Trí tuệ nhân tạo bằng Tư duy Toán học”, 08:30 – 11:00, 13/12/2026. ' +
      "Quy tắc: không đưa thông tin cá nhân, đề thi hay dữ liệu chưa công bố vào công cụ AI; luôn đối chiếu với quy định hiện hành của Trường/Khoa và đề cương học phần.</div>";
  }

  // ---------- toast ----------
  var toast = document.createElement("div");
  toast.className = "toast"; toast.setAttribute("role", "status");
  document.body.appendChild(toast);
  function say(msg) { toast.textContent = msg; toast.classList.add("show"); clearTimeout(say.t); say.t = setTimeout(function () { toast.classList.remove("show"); }, 1800); }
  window.siteSay = say;

  function copyText(text, btn) {
    function ok() { if (btn) { var o = btn.textContent; btn.textContent = "Đã chép ✓"; btn.classList.add("done"); setTimeout(function () { btn.textContent = o; btn.classList.remove("done"); }, 1600); } say("Đã chép vào bộ nhớ tạm"); }
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(ok, fallback); } else { fallback(); }
    function fallback() { var t = document.createElement("textarea"); t.value = text; t.style.position = "fixed"; t.style.opacity = "0"; document.body.appendChild(t); t.select(); try { document.execCommand("copy"); ok(); } catch (e) { say("Không chép được – hãy bôi đen và chép thủ công"); } t.remove(); }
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
      b.className = "copy"; b.type = "button"; b.textContent = "Chép prompt";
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
      var lines = ["LA BÀN TƯ DUY TOÁN HỌC – KẾT QUẢ NHÓM", ""];
      form.querySelectorAll("[name]").forEach(function (el) {
        var lab = form.querySelector('label[for="' + el.id + '"]');
        lines.push((lab ? lab.textContent : el.name) + ": " + (el.value || "—"));
      });
      return lines.join("\n");
    }
    var bc = document.getElementById("compass-copy"); if (bc) bc.addEventListener("click", function () { copyText(summary(), null); });
    var bp = document.getElementById("compass-print"); if (bp) bp.addEventListener("click", function () { window.print(); });
    var br = document.getElementById("compass-reset"); if (br) br.addEventListener("click", function () {
      if (!confirm("Xoá toàn bộ nội dung đã nhập trên trình duyệt này?")) return;
      localStorage.removeItem(FK); data = {}; form.querySelectorAll("[name]").forEach(function (el) { el.value = ""; }); say("Đã xoá");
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
