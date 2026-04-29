export const DB = {
  estudiantes: "sapi_estudiantes",
  docentes: "sapi_docentes",
  asistencias: "sapi_asistencias",
  auditoria: "sapi_auditoria"
};

export const getDB = k => JSON.parse(localStorage.getItem(k) || "[]");
export const setDB = (k, d) => localStorage.setItem(k, JSON.stringify(d));