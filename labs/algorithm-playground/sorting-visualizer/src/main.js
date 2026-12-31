import {bubble, selection, insertion, trace, parseInput} from "./sort.js";

const $ = selector => document.querySelector(selector);
const algorithms = [
  ["Burbuja", bubble, "Compara vecinos y mueve el mayor a la derecha."],
  ["Selección", selection, "Busca el mínimo del tramo pendiente."],
  ["Inserción", insertion, "Inserta cada clave en el tramo ya ordenado."]
];
const panels = algorithms.map(([name, sort, hint]) => {
  const card = $("template").content.firstElementChild.cloneNode(true);
  card.querySelector("h2").textContent = name;
  $("#panels").append(card);
  return {card, sort, hint};
});
let cursor = 0;
let last = 0;
let playing = false;
let tick = 0;
let request;

function draw(canvas, state, done) {
  const {width, height} = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext("2d");
  ctx.scale(ratio, ratio);
  const {values, active} = state;
  const max = Math.max(1, ...values);
  const slot = width / Math.max(values.length, 1);
  const bar = Math.min(62, slot * .72);
  ctx.fillStyle = "#e5ebe8";
  for (let row = 0; row <= 4; row++) ctx.fillRect(0, (height - 1) * row / 4, width, 1);
  ctx.textAlign = "center";
  ctx.font = "bold " + Math.min(16, slot * .68) + "px monospace";
  values.forEach((value, i) => {
    const x = slot * (i + .5);
    const h = Math.max(2, (height - 32) * value / max);
    const current = !done && active.includes(i);
    ctx.fillStyle = current ? "#be4b28" : done ? "#00685d" : "#397d76";
    ctx.fillText(value, x, height - h - 9);
    ctx.beginPath();
    ctx.roundRect(x - bar/2, height - h, bar, h, [5,5,0,0]);
    ctx.fill();
    if (current) {
      ctx.fillStyle = "#772c10";
      ctx.fillRect(x - bar/2, height - 3, bar, 3);
    }
  });
}

function render() {
  const finished = cursor === last;
  for (const {card, steps, hint} of panels) {
    const done = cursor >= steps.length - 1;
    const state = steps[Math.min(cursor, steps.length - 1)];
    const empty = !state.values.length;
    card.querySelector("small").textContent = empty ? "Sin datos" : done ? "Ordenado" : cursor ? "En curso" : "Inicio";
    card.querySelector(".numbers").textContent = "[" + state.values.join(", ") + "]";
    card.querySelector(".message").textContent = empty ? "No hay valores para ordenar." :
      cursor ? state.message : done ? "Un valor ya está ordenado." : hint;
    const [comparisons, writes] = card.querySelectorAll(".stats strong");
    comparisons.textContent = state.comparisons;
    writes.textContent = state.writes;
    draw(card.querySelector("canvas"), state, done);
  }
  $("#position").textContent = `Paso ${cursor} de ${last}`;
  $("progress").max = last || 1;
  $("progress").value = cursor;
  $("#play").textContent = playing ? "Ⅱ Pausar" : finished && last ? "▶ Repetir" : "▶ Reproducir";
  $("#play").disabled = last === 0;
  $("#step").disabled = finished;
  $("#back").disabled = cursor === 0;
  $("#lesson").textContent = finished ? "Resultado" : "¿Qué se cuenta?";
  const totals = panels.map(panel => panel.steps.at(-1).writes);
  $("#summary").textContent = finished ?
    (last ? `Escrituras por algoritmo: burbuja ${totals[0]}, selección ${totals[1]} e inserción ${totals[2]}. Prueba otra lista para comparar.` :
    "Con menos de dos valores no hace falta comparar ni escribir.") :
    "Cada paso avanza un evento por algoritmo. Solo se comparan valores. Un intercambio escribe en dos posiciones y un desplazamiento en una.";
}

function pause() {
  playing = false;
  cancelAnimationFrame(request);
}

function moveTo(n) {
  pause();
  cursor = Math.max(0, Math.min(n, last));
  render();
}

function loadList() {
  pause();
  const field = $("#numbers");
  try {
    const values = parseInput(field.value);
    for (const panel of panels) panel.steps = trace(panel.sort, values);
    last = Math.max(...panels.map(p => p.steps.length)) - 1;
    $("#error").textContent = "";
    field.removeAttribute("aria-invalid");
    moveTo(0);
  } catch (error) {
    field.setAttribute("aria-invalid", "true");
    $("#error").textContent = error.message + " Se conserva la última lista válida.";
    render();
  }
}

function animate(now) {
  if (now - tick >= Number($("#speed").value)) {
    tick = now;
    cursor++;
    if (cursor === last) pause();
    render();
  }
  if (playing) request = requestAnimationFrame(animate);
}

$("form").onsubmit = e => { e.preventDefault(); loadList(); };
$("#sample").onclick = () => {
  $("#numbers").value = Array.from({length: 7}, () => Math.floor(Math.random() * 20)).join(", ");
  loadList();
};
$("#play").onclick = () => {
  if (playing) return moveTo(cursor);
  if (cursor === last) cursor = 0;
  tick = performance.now();
  playing = true;
  render();
  request = requestAnimationFrame(animate);
};
$("#step").onclick = () => moveTo(cursor + 1);
$("#back").onclick = () => moveTo(cursor - 1);
$("#reset").onclick = () => moveTo(0);
loadList();
window.addEventListener("resize", render);
