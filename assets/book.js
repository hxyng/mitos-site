// "Book a demo": a mailto: link does nothing on a computer with no mail app set up (most people who use Gmail or
// Outlook in the browser). This opens a small panel with ways that always work. Without JavaScript the plain
// mailto: link still applies.
(function () {
  var EMAIL = "hello@mitoshq.com";
  var SUBJECT = "20 minutes about Mitos";
  var BODY = "Hi, I'd like a 20-minute demo of Mitos.\n\nFirm:\nBest days and times:\nPhone (optional):\n";
  var q = function (s) { return encodeURIComponent(s); };
  var links = {
    gmail: "https://mail.google.com/mail/?view=cm&fs=1&to=" + EMAIL + "&su=" + q(SUBJECT) + "&body=" + q(BODY),
    outlook: "https://outlook.office.com/mail/deeplink/compose?to=" + EMAIL + "&subject=" + q(SUBJECT) + "&body=" + q(BODY),
    app: "mailto:" + EMAIL + "?subject=" + q(SUBJECT) + "&body=" + q(BODY)
  };

  var css = "" +
    ".bk-back{position:fixed;inset:0;z-index:1000;background:rgba(20,20,30,.45);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;transition:opacity .2s ease}" +
    ".bk-back.bk-on{opacity:1}" +
    ".bk-box{background:#fff;color:#1d1d1f;width:100%;max-width:420px;border-radius:18px;padding:26px 24px 20px;box-shadow:0 24px 60px rgba(0,0,0,.25);transform:translateY(12px) scale(.98);transition:transform .25s cubic-bezier(.2,.8,.2,1);font-family:inherit;position:relative}" +
    ".bk-on .bk-box{transform:none}" +
    ".bk-box h2{margin:0 0 6px;font-size:1.375rem;letter-spacing:-.02em}" +
    ".bk-box p{margin:0 0 18px;color:#636366;font-size:1rem;line-height:1.45}" +
    ".bk-opt{display:flex;align-items:center;justify-content:center;width:100%;box-sizing:border-box;min-height:48px;margin:0 0 10px;border-radius:999px;border:1px solid #d2d2d7;background:#fff;color:#1d1d1f;font:inherit;font-size:1rem;font-weight:600;text-decoration:none;cursor:pointer}" +
    ".bk-opt:hover{background:#f5f5f7}" +
    ".bk-opt.bk-main{background:#0071e3;border-color:#0071e3;color:#fff}" +
    ".bk-opt.bk-main:hover{background:#0062c4}" +
    ".bk-x{position:absolute;top:10px;right:10px;width:40px;height:40px;border:0;background:none;font-size:24px;line-height:1;color:#636366;cursor:pointer;border-radius:50%}" +
    ".bk-x:hover{background:#f5f5f7}" +
    ".bk-addr{margin:8px 0 0;text-align:center;font-size:.9375rem;color:#636366}";
  var style = document.createElement("style");
  style.textContent = css;
  document.head.appendChild(style);

  var back, lastFocus;
  function close() {
    if (!back) return;
    back.classList.remove("bk-on");
    var b = back;
    back = null;
    setTimeout(function () { b.remove(); }, 200);
    document.removeEventListener("keydown", onKey);
    if (lastFocus) lastFocus.focus();
  }
  function onKey(e) { if (e.key === "Escape") close(); }
  function open() {
    lastFocus = document.activeElement;
    back = document.createElement("div");
    back.className = "bk-back";
    back.setAttribute("data-testid", "book-panel");
    back.innerHTML =
      '<div class="bk-box" role="dialog" aria-modal="true" aria-labelledby="bk-title">' +
      '<button class="bk-x" type="button" aria-label="Close">&times;</button>' +
      '<h2 id="bk-title">Book a 20-minute demo</h2>' +
      "<p>Email us and we'll reply with times. We'll show Mitos on a fictional sample case.</p>" +
      '<a class="bk-opt bk-main" target="_blank" rel="noopener" href="' + links.gmail + '">Open in Gmail</a>' +
      '<a class="bk-opt" target="_blank" rel="noopener" href="' + links.outlook + '">Open in Outlook</a>' +
      '<a class="bk-opt" href="' + links.app + '">Use my email app</a>' +
      '<button class="bk-opt bk-copy" type="button">Copy our address</button>' +
      '<p class="bk-addr">' + EMAIL + "</p>" +
      "</div>";
    document.body.appendChild(back);
    requestAnimationFrame(function () { back && back.classList.add("bk-on"); });
    back.addEventListener("click", function (e) { if (e.target === back) close(); });
    back.querySelector(".bk-x").addEventListener("click", close);
    var copy = back.querySelector(".bk-copy");
    copy.addEventListener("click", function () {
      var done = function () { copy.textContent = "Copied: " + EMAIL; };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(EMAIL).then(done, function () { copy.textContent = EMAIL; });
      } else {
        copy.textContent = EMAIL;
      }
    });
    document.addEventListener("keydown", onKey);
    back.querySelector(".bk-main").focus();
  }

  document.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("a[data-book]");
    if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    open();
  });
})();
