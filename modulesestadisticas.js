import { DB, getDB } from ..db.js;

window.addEventListener(module, e = {
  if (e.detail !== estadisticas) return;

  content.innerHTML = `
  h2Estadísticash2
  canvas id=gcanvas
  button class=danger onclick=back()Volverbutton`;

  const data = {};
  getDB(DB.asistencias).forEach(x =
    data[x.estado] = (data[x.estado]  0) + 1
  );

  new Chart(g, {
    type pie,
    data {
      labels Object.keys(data),
      datasets [{ data Object.values(data) }]
    }
  });
});