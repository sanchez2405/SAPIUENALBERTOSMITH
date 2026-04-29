import "./ui.js";
import "./modules/estudiantes.js";
import "./modules/docentes.js";
import "./modules/asistencia.js";
import "./modules/estadisticas.js";

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js");
}