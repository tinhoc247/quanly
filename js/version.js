/* version.js — NGUỒN SỐ PHIÊN BẢN DUY NHẤT của site (hệ thống / ôn tập / kiểm tra).
 * Mỗi lần cập nhật một phần nào, chỉ cần sửa số tương ứng ở đây.
 * Quy ước: MAJOR.MINOR  (MAJOR: đổi lớn/giao diện/dữ liệu; MINOR: sửa lỗi, chỉnh nhỏ).
 */
window.IC3_VERSION = {
  heThong: "1.0",  // Hệ thống: quan-ly-admin.html (+ shell.js, Functions)
  onTap:   "1.0",  // Ôn tập:   quiz.html / bài ôn luyện học sinh
  kiemTra: "1.0"   // Kiểm tra: bai-kiem-tra.html / bài kiểm tra học sinh
};
(function () {
  var LABEL = { heThong: "Hệ thống", onTap: "Ôn tập", kiemTra: "Kiểm tra" };
  var cs = document.currentScript;
  var page = (cs && cs.getAttribute("data-page")) || "heThong";
  function show() {
    if (document.getElementById("ic3VersionBadge")) return;
    var ver = (window.IC3_VERSION || {})[page];
    if (!ver) return;
    var el = document.createElement("div");
    el.id = "ic3VersionBadge";
    el.textContent = (LABEL[page] || page) + " v" + ver;
    el.setAttribute("aria-hidden", "true");
    el.style.cssText = "position:fixed;left:8px;bottom:6px;z-index:5;font:600 11px/1 system-ui,sans-serif;" +
      "color:var(--text-muted,#8a8f98);opacity:.7;pointer-events:none;user-select:none;letter-spacing:.2px";
    document.body.appendChild(el);
  }
  if (document.body) show(); else document.addEventListener("DOMContentLoaded", show);
})();
