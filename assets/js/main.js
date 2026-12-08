"use strict";

const book = document.getElementById("book");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const counter = document.getElementById("count");

book.innerHTML = `<div class="track" id="track">${pages
  .map((p, i) => `<section class="slot" id="${p.id}" aria-label="${esc(p.label)}">${p.html(i + 1)}</section>`)
  .join("")}</div>`;

const track = document.getElementById("track");
const slots = [...track.children];
let cur = 0;

function show(i, smooth = true) {
  i = Math.max(0, Math.min(slots.length - 1, i));
  track.style.transition = smooth ? "" : "none";
  track.style.transform = `translateX(${-i * 100}%)`;
  if (!smooth) void track.offsetWidth;
  track.style.transition = "";
  set(i);
}

function set(i) {
  cur = i;
  book.scrollLeft = 0;
  slots.forEach((slot, j) => {
    slot.classList.toggle("on", j === i);
    slot.inert = j !== i;
  });
  fitHeight();
  counter.textContent = `${i + 1} / ${slots.length}`;
  prevBtn.disabled = i === 0;
  nextBtn.disabled = i === slots.length - 1;
  if (location.hash !== "#" + pages[i].id) history.replaceState(null, "", "#" + pages[i].id);
}

function go(i) {
  show(i);
  window.scrollTo({ top: 0 });
}

prevBtn.addEventListener("click", () => go(cur - 1));
nextBtn.addEventListener("click", () => go(cur + 1));

document.addEventListener("keydown", (e) => {
  if (e.target.closest("input, textarea")) return;
  if (e.key === "ArrowRight") show(cur + 1);
  if (e.key === "ArrowLeft") show(cur - 1);
});

document.addEventListener("click", (e) => {
  const link = e.target.closest('a[href^="#"]');
  if (!link) return;
  e.preventDefault();
  link.blur();
  go(pages.findIndex((p) => p.id === link.getAttribute("href").slice(1)));
});

let touchX = null;
let touchY = null;
book.addEventListener("touchstart", (e) => {
  touchX = e.touches[0].clientX;
  touchY = e.touches[0].clientY;
}, { passive: true });
book.addEventListener("touchend", (e) => {
  if (touchX === null) return;
  const dx = e.changedTouches[0].clientX - touchX;
  const dy = e.changedTouches[0].clientY - touchY;
  touchX = null;
  if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) go(cur + (dx < 0 ? 1 : -1));
}, { passive: true });

function fromHash() {
  const i = pages.findIndex((p) => "#" + p.id === location.hash);
  show(i < 0 ? 0 : i, false);
}

window.addEventListener("hashchange", fromHash);
function fitHeight() {
  book.style.height = slots[cur].offsetHeight + "px";
}

const sizeWatcher = new ResizeObserver(fitHeight);
slots.forEach((slot) => sizeWatcher.observe(slot));
window.addEventListener("resize", fitHeight);
window.addEventListener("load", fitHeight);
document.fonts?.ready.then(fitHeight);
fromHash();
