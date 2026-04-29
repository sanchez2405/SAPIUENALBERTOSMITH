import { DB, getDB, setDB } from "../db.js";
import { auditar } from "../utils.js";

window.addEventListener("module", e => {
  if (e.detail !== "asistencia") return;

  content.innerHTML = `
  <h2>Asistencia</h2>
  <input id="c" placeholder="Cédula">
  <input id="f" type="date">
  <select id="s">
    <option>Asistencia</option>
    <option>Retardo</option>
    <option>Inasistencia</option>
  </select>
  <button onclick="go()">Registrar</button>
  <button class="danger" onclick="back()">Volver</button>`;
});

window.go = async () => {
  const a = getDB(DB.asistencias);
  const r = { cedula: c.value, fecha: f.value, estado: s.value };
  a.push(r);
  setDB(DB.asistencias, a);
  await auditar("ASISTENCIA", r);
  alert("Registrado");
};