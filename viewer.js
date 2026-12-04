// The screenshot viewer: "Screenshots" in a card opens a <dialog> with that game's pictures, one large at a time,
// with small ones below to pick from. Previous and next by button, arrow key or swipe; Escape closes it.
// The pictures are the links in the card's hidden .shots; without JavaScript, the button opens the first picture.
(() => {
  const dlg = document.getElementById("viewer");
  if (!dlg || typeof dlg.showModal !== "function") return;
  const img = document.getElementById("viewerImg");
  const cap = document.getElementById("viewerCaption");
  const count = document.getElementById("viewerCount");
  const thumbs = document.getElementById("viewerThumbs");
  let set = [], at = 0, opener = null, touchX = null;

  function show(i) {
    at = (i + set.length) % set.length;
    const a = set[at], alt = a.querySelector("img").alt;
    img.src = a.getAttribute("href");
    img.alt = alt;
    cap.textContent = alt;
    count.textContent = set.length > 1 ? `${at + 1} / ${set.length}` : "";
    [...thumbs.children].forEach((b, j) => {
      if (j === at) { b.setAttribute("aria-current", "true"); b.scrollIntoView({ block: "nearest", inline: "nearest" }); }
      else b.removeAttribute("aria-current");
    });
    // load the next one already, so it shows at once
    if (set.length > 1) new Image().src = set[(at + 1) % set.length].getAttribute("href");
  }

  function open(card, i, from) {
    set = [...card.querySelectorAll(".shots a")];
    if (!set.length) return false;
    thumbs.replaceChildren(...set.map((a, j) => {
      const b = document.createElement("button");
      b.type = "button";
      b.setAttribute("aria-label", a.dataset.caption || a.querySelector("img").alt);
      const t = document.createElement("img");
      t.src = a.querySelector("img").getAttribute("src");
      t.alt = "";
      b.append(t);
      b.onclick = () => show(j);
      return b;
    }));
    thumbs.hidden = set.length < 2;
    dlg.classList.toggle("single", set.length < 2);
    opener = from;
    dlg.showModal();
    show(i);
    document.getElementById("viewerClose").focus();
    return true;
  }

  document.addEventListener("click", (e) => {
    const btn = e.target.closest(".shots-open");
    if (!btn || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
    if (open(btn.closest(".game"), 0, btn)) e.preventDefault();
  });

  document.getElementById("viewerPrev").onclick = () => show(at - 1);
  document.getElementById("viewerNext").onclick = () => show(at + 1);
  document.getElementById("viewerClose").onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); }); // a click on the backdrop
  dlg.addEventListener("close", () => { img.removeAttribute("src"); opener?.focus(); });
  dlg.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") { e.preventDefault(); show(at - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(at + 1); }
  });
  img.addEventListener("touchstart", (e) => { touchX = e.touches.length === 1 ? e.touches[0].clientX : null; }, { passive: true });
  img.addEventListener("touchend", (e) => {
    if (touchX === null) return;
    const dx = e.changedTouches[0].clientX - touchX;
    touchX = null;
    if (Math.abs(dx) > 50) show(at + (dx < 0 ? 1 : -1));
  });
})();
