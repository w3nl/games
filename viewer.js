// The screenshot viewer: a click on a screenshot in a card shows it large, with the others of that game a swipe,
// an arrow key or a button away. Without JavaScript the links simply open the picture.
(() => {
  const dlg = document.getElementById("viewer");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const img = document.getElementById("viewerImg");
  const cap = document.getElementById("viewerCaption");
  const count = document.getElementById("viewerCount");
  let set = [], at = 0, opener = null, touchX = null;

  function show(i) {
    at = (i + set.length) % set.length;
    const a = set[at];
    img.src = a.getAttribute("href");
    img.alt = a.querySelector("img").alt;
    cap.textContent = a.querySelector("img").alt;
    count.textContent = set.length > 1 ? `${at + 1} / ${set.length}` : "";
    dlg.classList.toggle("single", set.length < 2);
    // load the next one already, so a swipe shows it at once
    if (set.length > 1) new Image().src = set[(at + 1) % set.length].getAttribute("href");
  }

  document.addEventListener("click", (e) => {
    const a = e.target.closest(".shot");
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    e.preventDefault();
    set = [...a.closest(".shots").querySelectorAll(".shot")];
    opener = a;
    show(set.indexOf(a));
    dlg.showModal();
    document.getElementById("viewerClose").focus();
  });

  document.getElementById("viewerPrev").onclick = () => show(at - 1);
  document.getElementById("viewerNext").onclick = () => show(at + 1);
  document.getElementById("viewerClose").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // a click beside the picture
  dlg.addEventListener("close", () => { img.removeAttribute("src"); opener?.focus(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
  });
  dlg.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  dlg.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
