"use strict";

const book = document.getElementById("book");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const counter = document.getElementById("count");

book.innerHTML = pages
  .map((p, i) => `<section class="slot" id="${p.id}" aria-label="${esc(p.label)}">${p.html(i + 1)}</section>`)
  .join("");

const slots = [...book.children];
let cur = 0;

function show(i, smooth = true) {
  i = Math.max(0, Math.min(slots.length - 1, i));
  book.scrollTo({ left: slots[i].offsetLeft, behavior: smooth ? "smooth" : "instant" });
  set(i);
}

function set(i) {
  cur = i;
  slots.forEach((slot, j) => slot.classList.toggle("on", j === i));
  book.style.height = slots[i].offsetHeight + "px";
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
  go(pages.findIndex((p) => p.id === link.getAttribute("href").slice(1)));
});

let scrollTimer;
book.addEventListener("scroll", () => {
  clearTimeout(scrollTimer);
  scrollTimer = setTimeout(() => {
    const i = Math.round(book.scrollLeft / book.clientWidth);
    if (i !== cur) set(i);
  }, 80);
});

function fromHash() {
  const i = pages.findIndex((p) => "#" + p.id === location.hash);
  show(i < 0 ? 0 : i, false);
}

window.addEventListener("hashchange", fromHash);
window.addEventListener("resize", () => show(cur, false));
fromHash();
