const CLASSES = [
  { id: "s1", day: "Lunes", time: "16:30", end: "17:15", name: "Estimulación temprana", age: "1 a 3 años", type: "estimula", teacher: "Profes a cargo", cap: 8, spots: 3 },
  { id: "s2", day: "Lunes", time: "17:15", end: "18:00", name: "Psicomotricidad", age: "3 a 5 años", type: "psicomo", teacher: "Profes a cargo", cap: 10, spots: 5 },
  { id: "s3", day: "Lunes", time: "18:00", end: "19:00", name: "Gimnasia infantil", age: "6 a 10 años", type: "gimnasia", teacher: "Profes a cargo", cap: 12, spots: 2 },
  { id: "s4", day: "Martes", time: "16:30", end: "17:15", name: "Psicomotricidad", age: "3 a 5 años", type: "psicomo", teacher: "Profes a cargo", cap: 10, spots: 6 },
  { id: "s5", day: "Martes", time: "17:15", end: "18:15", name: "Juegos y recreación", age: "4 a 10 años", type: "juegos", teacher: "Profes a cargo", cap: 12, spots: 4 },
  { id: "s6", day: "Martes", time: "18:15", end: "19:15", name: "Gimnasia infantil", age: "6 a 10 años", type: "gimnasia", teacher: "Profes a cargo", cap: 12, spots: 0 },
  { id: "s7", day: "Miércoles", time: "16:30", end: "17:15", name: "Estimulación temprana", age: "1 a 3 años", type: "estimula", teacher: "Profes a cargo", cap: 8, spots: 4 },
  { id: "s8", day: "Miércoles", time: "17:15", end: "18:00", name: "Psicomotricidad", age: "3 a 5 años", type: "psicomo", teacher: "Profes a cargo", cap: 10, spots: 1 },
  { id: "s9", day: "Miércoles", time: "18:00", end: "19:00", name: "Gimnasia infantil", age: "6 a 10 años", type: "gimnasia", teacher: "Profes a cargo", cap: 12, spots: 7 },
  { id: "s10", day: "Jueves", time: "16:30", end: "17:15", name: "Psicomotricidad", age: "3 a 5 años", type: "psicomo", teacher: "Profes a cargo", cap: 10, spots: 0 },
  { id: "s11", day: "Jueves", time: "17:15", end: "18:15", name: "Juegos y recreación", age: "4 a 10 años", type: "juegos", teacher: "Profes a cargo", cap: 12, spots: 5 },
  { id: "s12", day: "Jueves", time: "18:15", end: "19:15", name: "Gimnasia infantil", age: "6 a 10 años", type: "gimnasia", teacher: "Profes a cargo", cap: 12, spots: 3 },
  { id: "s13", day: "Viernes", time: "16:30", end: "17:15", name: "Estimulación temprana", age: "1 a 3 años", type: "estimula", teacher: "Profes a cargo", cap: 8, spots: 2 },
  { id: "s14", day: "Viernes", time: "17:15", end: "18:00", name: "Psicomotricidad", age: "3 a 5 años", type: "psicomo", teacher: "Profes a cargo", cap: 10, spots: 4 },
  { id: "s15", day: "Viernes", time: "18:00", end: "19:00", name: "Juegos y recreación", age: "4 a 10 años", type: "juegos", teacher: "Profes a cargo", cap: 12, spots: 6 },
  { id: "s16", day: "Sábado", time: "10:00", end: "11:00", name: "Gimnasia infantil", age: "6 a 10 años", type: "gimnasia", teacher: "Profes a cargo", cap: 12, spots: 5 },
  { id: "s17", day: "Sábado", time: "11:30", end: "13:30", name: "Cumpleaños en el gimnasio", age: "Reserva de fecha", type: "cumple", teacher: "Profes a cargo", cap: 1, spots: 1 }
];
const DAYS = [...new Set(CLASSES.map((c) => c.day))];
const KEY = "ritmo-reservas-demo";
let currentDay = DAYS[0];

const $ = (id) => document.getElementById(id);
function loadReservas() { try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; } }
function saveReservas(d) { localStorage.setItem(KEY, JSON.stringify(d)); }

function spotsHTML(c, reserved) {
  if (c.type === "cumple") return `<div class="spots ${reserved ? "ok" : "warn"}"><span class="bar"><i style="width:${reserved ? 100 : 0}%"></i></span>${reserved ? "Fecha pedida" : "Fecha libre en el ejemplo"}</div>`;
  const left = Math.max(0, c.spots - (reserved ? 1 : 0));
  const pct = Math.round(((c.cap - left) / c.cap) * 100);
  let cls = "ok", txt = `Quedan ${left} lugares`;
  if (reserved) { cls = "ok"; txt = "Lugar reservado"; }
  else if (c.spots === 0) { cls = "full"; txt = "Clase completa"; }
  else if (c.spots <= 2) { cls = "warn"; txt = c.spots === 1 ? "Queda 1 lugar" : "Quedan 2 lugares"; }
  return `<div class="spots ${cls}"><span class="bar"><i style="width:${pct}%"></i></span>${txt}</div>`;
}

function renderDays() {
  $("days").innerHTML = DAYS.map((d) => {
    const n = CLASSES.filter((c) => c.day === d).length;
    return `<button class="day" role="tab" type="button" aria-selected="${d === currentDay}" data-day="${d}"><b>${d.slice(0, 3)}</b><small>${n} ${n === 1 ? "clase" : "clases"}</small></button>`;
  }).join("");
}

function renderSchedule() {
  const reservas = loadReservas();
  $("schedule").innerHTML = CLASSES.filter((c) => c.day === currentDay).map((c) => {
    const reserved = Boolean(reservas[c.id]);
    const full = c.spots === 0 && !reserved;
    const btn = reserved
      ? `<button class="btn btn-ghost" type="button" disabled>${c.type === "cumple" ? "Pedido" : "Reservado"}</button>`
      : full
        ? `<button class="btn btn-ghost" type="button" disabled>Sin lugar</button>`
        : `<button class="btn btn-coral" type="button" data-reserve="${c.id}">${c.type === "cumple" ? "Pedir fecha" : "Reservar"}</button>`;
    return `<article class="slot">
      <div class="slot-time">${c.time}<small>a ${c.end}</small></div>
      <span class="row-age" aria-hidden="true">${c.age}</span>
      <div class="slot-info"><h3>${c.name}</h3><p class="slot-sub"><span class="age-inline">${c.age} · </span>${c.teacher}${c.type === "cumple" ? "" : " · " + c.cap + " lugares"}</p>${spotsHTML(c, reserved)}</div>
      ${btn}
    </article>`;
  }).join("");
}

const modalReserva = $("modal-reserva"), modalPago = $("modal-pago");
let currentClass = null;
function openModal(el) { el.hidden = false; document.body.style.overflow = "hidden"; }
function closeModals() { modalReserva.hidden = true; modalPago.hidden = true; document.body.style.overflow = ""; }

function openReserva(id) {
  currentClass = CLASSES.find((c) => c.id === id);
  if (!currentClass) return;
  $("reserva-form").hidden = false; $("reserva-ok").hidden = true;
  $("nombre").value = ""; $("hijo").value = ""; $("whatsapp").value = "";
  $("reserva-titulo").textContent = currentClass.type === "cumple" ? "Pedir fecha de cumpleaños" : "Inscripción y reserva";
  $("reserva-resumen").textContent = `${currentClass.name} · ${currentClass.age} · ${currentClass.day} ${currentClass.time} a ${currentClass.end}`;
  openModal(modalReserva);
  setTimeout(() => $("nombre").focus(), 50);
}
function codigo() { return "PI-" + Math.random().toString(36).slice(2, 6).toUpperCase(); }
function hhmm() { const d = new Date(); return d.toTimeString().slice(0, 5); }
function esc(s) { return s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch])); }

function confirmar() {
  const nombre = $("nombre").value.trim(), hijo = $("hijo").value.trim(), whatsapp = $("whatsapp").value.trim();
  if (!nombre) { $("nombre").reportValidity(); $("nombre").focus(); return; }
  if (!hijo) { $("hijo").reportValidity(); $("hijo").focus(); return; }
  if (!whatsapp) { $("whatsapp").reportValidity(); $("whatsapp").focus(); return; }
  const reservas = loadReservas(), code = codigo();
  reservas[currentClass.id] = { nombre, hijo, whatsapp, code, at: Date.now() };
  saveReservas(reservas);
  const first = esc(nombre.split(" ")[0]);
  $("reserva-form").hidden = true; $("reserva-ok").hidden = false;
  $("ok-resumen").textContent = `${hijo} · ${currentClass.name}, ${currentClass.day.toLowerCase()} a las ${currentClass.time}.`;
  document.querySelector("#reserva-ok h2").textContent = currentClass.type === "cumple" ? "Fecha pedida" : "Lugar reservado";
  $("ok-wa").innerHTML = `<p>¡Hola ${first}! ${currentClass.type === "cumple" ? `El pedido de fecha de cumpleaños de <b>${esc(hijo)}</b> quedó registrado.` : `El lugar de <b>${esc(hijo)}</b> en <b>${esc(currentClass.name)}</b> quedó reservado.`}<br>${currentClass.day} ${currentClass.time} · Código ${code}<br><br>${currentClass.type === "cumple" ? "Te escribimos para confirmar los detalles del festejo." : "Que traiga ropa cómoda y una botellita de agua."} Si no pueden venir, respondé <b>CANCELAR</b> y liberamos el lugar.</p><time>${hhmm()}</time>`;
  renderSchedule();
}

$("days").addEventListener("click", (e) => {
  const b = e.target.closest("[data-day]"); if (!b) return;
  currentDay = b.dataset.day; renderDays(); renderSchedule();
});
$("schedule").addEventListener("click", (e) => {
  const b = e.target.closest("[data-reserve]"); if (b) openReserva(b.dataset.reserve);
});
$("btn-confirmar").addEventListener("click", confirmar);

$("btn-mp").addEventListener("click", () => {
  if ($("badge-dic").classList.contains("badge-ok")) return;
  $("pago-form").hidden = false; $("pago-ok").hidden = true;
  openModal(modalPago);
});
$("btn-pagar").addEventListener("click", (e) => {
  const b = e.currentTarget; b.classList.add("loading"); b.textContent = "Procesando";
  setTimeout(() => {
    b.classList.remove("loading"); b.textContent = "Pagar $18.000";
    $("pago-form").hidden = true; $("pago-ok").hidden = false;
    const badge = $("badge-dic"); badge.className = "badge badge-ok"; badge.textContent = "Pagada";
    $("btn-mp").textContent = "Cuota al día"; $("btn-mp").disabled = true;
  }, 1100);
});

document.querySelectorAll(".modal").forEach((m) => m.addEventListener("click", (e) => {
  if (e.target === m || e.target.closest("[data-close]")) closeModals();
}));
document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeModals(); });

const header = document.querySelector(".site-header");
const onScroll = () => header.classList.toggle("solid", window.scrollY > 40 || nav.classList.contains("open"));
const menuBtn = document.querySelector(".menu-btn"), nav = $("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open"); menuBtn.setAttribute("aria-expanded", String(open)); onScroll();
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => { nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); onScroll(); }));
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

renderDays();
renderSchedule();
