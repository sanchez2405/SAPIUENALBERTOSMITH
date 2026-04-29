import { DB, getDB, setDB } from './db.js';

export async function hash(text){
  const b = new TextEncoder().encode(text);
  const h = await crypto.subtle.digest("SHA-256", b);
  return Array.from(new Uint8Array(h))
    .map(x => x.toString(16).padStart(2,"0")).join("");
}

export async function auditar(evento, data){
  const log = getDB(DB.auditoria);
  log.push({
    fecha: new Date().toISOString(),
    evento,
    hash: await hash(JSON.stringify(data))
  });
  setDB(DB.auditoria, log);
}

export const edad = f =>
  new Date().getFullYear() - new Date(f).getFullYear();