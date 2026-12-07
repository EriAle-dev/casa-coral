// Lee el calendario público de Google (ICS) y escribe events.json para la agenda.
// También suma eventos-curados.json (los que Claude agrega cada semana desde las carteleras).
// Uso: node sync/ics-a-json.mjs "<url .ics o vacío>" events.json
import fs from "node:fs";
const [url, out = "events.json"] = process.argv.slice(2);
const TZ = "America/Mexico_City";
const txt = url ? await (await fetch(url)).text() : "";
const lines = txt.replace(/\r?\n[ \t]/g, "").split(/\r?\n/);
const unesc = s => s.replace(/\\n/gi, "\n").replace(/\\([,;\\])/g, "$1");
const evs = []; let cur = null;
for (const l of lines) {
  if (l === "BEGIN:VEVENT") cur = {};
  else if (l === "END:VEVENT") { if (cur.STATUS !== "CANCELLED") evs.push(cur); cur = null; }
  else if (cur) { const i = l.indexOf(":"); if (i < 0) continue; const [k, ...ps] = l.slice(0, i).split(";"); cur[k] = { v: l.slice(i + 1), p: ps.join(";") }; if (k === "STATUS") cur.STATUS = l.slice(i + 1); }
}
const pad = n => String(n).padStart(2, "0");
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
// Devuelve {fecha:Date local (solo día), hora:"HH:MM"|null}
function when(f) {
  if (!f) return null;
  const v = f.v;
  if (/^\d{8}$/.test(v)) return { d: new Date(+v.slice(0, 4), +v.slice(4, 6) - 1, +v.slice(6, 8)), h: null };
  const m = v.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})/);
  let dt = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3], +m[4], +m[5]));
  if (!v.endsWith("Z")) return { d: new Date(+m[1], +m[2] - 1, +m[3]), h: `${m[4]}:${m[5]}` };
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-CA", { timeZone: TZ, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(dt).map(x => [x.type, x.value]));
  return { d: new Date(+parts.year, +parts.month - 1, +parts.day), h: `${parts.hour}:${parts.minute}` };
}
const DIAS = { SU: "domingo", MO: "lunes", TU: "martes", WE: "miercoles", TH: "jueves", FR: "viernes", SA: "sabado" };
const hoy = new Date(); const desde = new Date(hoy.getFullYear(), hoy.getMonth() - 2, 1);
const res = [];
for (const e of evs) {
  const s = when(e.DTSTART); if (!s) continue;
  let fin = when(e.DTEND);
  let hasta = null;
  if (fin) { if (!fin.h) fin.d.setDate(fin.d.getDate() - 1); if (fin.d > s.d) hasta = fin.d; }
  const o = { fecha: ymd(s.d), titulo: unesc(e.SUMMARY?.v || "Evento") };
  if (s.h) o.hora = s.h + (fin?.h && !hasta ? " a " + fin.h : "");
  else o.hora = "Todo el día";
  const rr = e.RRULE?.v;
  if (rr && /FREQ=WEEKLY/.test(rr)) {
    const by = (rr.match(/BYDAY=([A-Z,]+)/) || [])[1]; const until = (rr.match(/UNTIL=(\d{8})/) || [])[1];
    const cnt = (rr.match(/COUNT=(\d+)/) || [])[1];
    const lim = until ? new Date(+until.slice(0, 4), +until.slice(4, 6) - 1, +until.slice(6, 8)) : cnt ? new Date(s.d.getTime() + (cnt - 1) * 7 * 864e5) : new Date(hoy.getFullYear() + 1, hoy.getMonth(), 1);
    o.cada = DIAS[(by || "").split(",")[0]] || ["domingo","lunes","martes","miercoles","jueves","viernes","sabado"][s.d.getDay()];
    o.hasta = ymd(lim);
  } else if (hasta) o.hasta = ymd(hasta);
  if ((o.hasta ? new Date(o.hasta) : s.d) < desde) continue;
  const loc = e.LOCATION ? unesc(e.LOCATION.v).trim() : "";
  if (loc) { o.lugar = loc.split(",")[0]; o.mapa = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(loc + (/zihua|ixtapa|troncones/i.test(loc) ? "" : ", Zihuatanejo")); }
  let desc = e.DESCRIPTION ? unesc(e.DESCRIPTION.v).replace(/<[^>]+>/g, " ") : "";
  const url1 = desc.match(/https?:\/\/[^\s"<>]+/); if (url1) o.link = url1[0];
  for (const t of desc.matchAll(/(^|\s)#(\S+)/g)) { const w = t[2].toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, ""); if (["mar","musica","cultura","tradicion"].includes(w)) o.tipo = w; else o.etiqueta = t[2]; }
  desc = desc.replace(/https?:\/\/[^\s"<>]+/g, "").replace(/(^|\s)#\S+/g, " ").replace(/\s+/g, " ").trim();
  if (desc) o.desc = desc;
  res.push(o);
}
if (fs.existsSync("eventos-curados.json")) {
  const ya = new Set(res.map(e => e.fecha + "|" + e.titulo.toLowerCase()));
  for (const e of JSON.parse(fs.readFileSync("eventos-curados.json", "utf8")))
    if (e.fecha && e.titulo && !ya.has(e.fecha + "|" + e.titulo.toLowerCase())) res.push(e);
}
res.sort((a, b) => a.fecha.localeCompare(b.fecha));
fs.writeFileSync(out, JSON.stringify(res, null, 1));
console.log(`${res.length} eventos escritos en ${out}`);
