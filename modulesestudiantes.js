import { DB, getDB, setDB } from "../db.js";
import { edad, auditar } from "../utils.js";

window.addEventListener("module", e => {
  if (e.detail !== "estudiantes") return;

  content.innerHTML = `
  <h2>Estudiantes</h2>
  <input id="c" placeholder="Cédula">
  <input id="n" placeholder="Nombre">
  <input id="f" type="date">
  <button onclick="save()">Guardar</button>
  <button onclick="list()">Listar</button>
  <button class="danger" onclick="back()">Volver</button>
  <div id="out"></div>`;
});

window.save = async () => {
  const e = getDB(DB.estudiantes);
  const obj = {
    cedula: c.value,
    nombre: n.value,
    edad: edad(f.value)
  };
  e.push(obj);
  setDB(DB.estudiantes, e);
  await auditar("ALTA_ESTUDIANTE", obj);
  alert("Guardado");
};

window.list = () => {
  out.innerHTML =
    "<table><tr><th>Cédula</th><th>Nombre</th><th>Edad</th></tr>" +
    getDB(DB.estudiantes)
      .map(x =>
        `<tr><td>${x.cedula}</td><td>${x.nombre}</td><td>${x.edad}</td></tr>`
      ).join("") +
    "</table>";
};