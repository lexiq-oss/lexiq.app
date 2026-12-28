// The mark is a page that reads. Its eye follows the pointer, and it becomes the product you point at.
const mark = document.getElementById("mark");
const pupil = document.getElementById("pupil");
const shapes = document.getElementById("shapes");
const blink = document.getElementById("blink");
const peel = document.getElementById("peel");
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
const REST = 24; // the brand kit's reading position: down and to the right, at the turning corner
let product = "oss";

function look(x, y) {
  pupil.setAttribute("transform", `translate(${x} ${y})`);
}
function show(name, color) {
  product = name;
  for (const g of shapes.children) g.toggleAttribute("hidden", g.dataset.pupil !== name);
  peel.setAttribute("fill", color);
  if (name === "oss") look(REST, REST);
  else look(0, 0);
}
show("oss", "#b9a9f0");

for (const row of document.querySelectorAll("[data-product]")) {
  const on = () => show(row.dataset.product === "fastacro" ? "oss" : row.dataset.product, row.dataset.peel);
  const off = () => show("oss", "#b9a9f0");
  row.addEventListener("pointerenter", on);
  row.addEventListener("pointerleave", off);
  row.addEventListener("focusin", on);
  row.addEventListener("focusout", off);
}

if (!still) {
  addEventListener("pointermove", (e) => {
    if (e.pointerType === "touch") return;
    const box = mark.getBoundingClientRect();
    const dx = e.clientX - (box.left + box.width * .39), dy = e.clientY - (box.top + box.height * .39);
    const reach = Math.min(product === "oss" ? 38 : 12, Math.hypot(dx, dy) / 6), angle = Math.atan2(dy, dx);
    look(Math.cos(angle) * reach, Math.sin(angle) * reach);
  }, { passive: true });
  mark.addEventListener("click", () => {
    shapes.setAttribute("hidden", "");
    blink.removeAttribute("hidden");
    setTimeout(() => { shapes.removeAttribute("hidden"); blink.setAttribute("hidden", ""); }, 220);
  });
}
