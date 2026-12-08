// Chequeos estáticos de LittleBox (Node, solo módulos built-in).
// No forma parte del sitio ni está enlazado desde la página.
//
// Uso, desde la raíz del repo:
//   node scripts/check.mjs
//
// Sale con código 0 si todo pasa; si algo falla, lista los problemas y sale con 1.

import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const PUBLISHED = ['index.html', 'styles.css', 'app.js'];
// Único "URL" permitido: el namespace de SVG (es un identificador, no se pide nada).
const SVG_NS = 'http://www.w3.org/2000/svg';

const errors = [];
const fail = (msg) => errors.push(msg);

const files = {};
for (const name of PUBLISHED) {
  const path = join(root, name);
  if (!existsSync(path)) {
    fail(`Falta el archivo publicado ${name}.`);
    files[name] = '';
  } else {
    files[name] = readFileSync(path, 'utf8');
  }
}
const html = files['index.html'];
const css = files['styles.css'];
const js = files['app.js'];
const all = PUBLISHED.map((n) => files[n]).join('\n');

// Metadatos y privacidad
if (!/<html[^>]*\blang="es-AR"/i.test(html)) fail('Falta lang="es-AR" en <html>.');
if (!/<meta\s+name="robots"\s+content="noindex,\s*nofollow"/i.test(html)) {
  fail('Falta <meta name="robots" content="noindex, nofollow">.');
}
if (/<form\b/i.test(html)) fail('Hay un <form>: no se permiten formularios.');
for (const api of ['localStorage', 'sessionStorage', 'document.cookie', 'pushState', 'replaceState']) {
  if (all.includes(api)) fail(`Se usa ${api}: no se permite estado guardado.`);
}
if (/location\.hash\s*=/.test(js)) fail('Se escribe location.hash: no se permite estado en la URL.');
if (/property="og:image"/i.test(html)) fail('Hay una imagen Open Graph: no se permite.');
if (/scripts\//.test(html)) fail('La página referencia scripts/: el script de chequeos no se enlaza.');

// Marca propia
for (const name of PUBLISHED) {
  if (/bigbox/i.test(files[name])) fail(`"Bigbox" aparece en ${name}.`);
}

// Nada externo: atributos src/href, url() de CSS, imports de JS y cualquier http(s):// suelto.
const attrUrl = /\b(?:src|href|srcset|action|poster|data)\s*=\s*["']\s*(?:https?:)?\/\//gi;
if (attrUrl.test(html)) fail('index.html tiene un src/href externo.');
if (/url\(\s*["']?\s*(?:https?:)?\/\//i.test(all)) fail('Hay un url() externo.');
if (/\bimport\b[^;]*["'](?:https?:)?\/\//.test(js) || /\bimport\(\s*["'](?:https?:)?\/\//.test(js)) {
  fail('app.js importa algo externo.');
}
if (/\bfetch\s*\(/.test(js) || /XMLHttpRequest|sendBeacon|WebSocket/.test(js)) {
  fail('app.js hace pedidos de red.');
}
for (const name of PUBLISHED) {
  const urls = files[name].match(/https?:\/\/[^\s"'<>)]*/gi) || [];
  for (const u of urls) {
    if (u !== SVG_NS) fail(`${name} contiene una URL externa: ${u}`);
  }
}

// Título y descripción neutros (nada de tío/bebé/embarazo fuera de la marca)
const spoiler = /t[ií]o|beb[eé]|embarazo/i;
const title = (html.match(/<title>([\s\S]*?)<\/title>/i) || [])[1];
if (!title) fail('Falta <title>.');
else {
  if (title.trim() !== 'LittleBox — Tenés un regalo') fail(`El <title> no es "LittleBox — Tenés un regalo": "${title}".`);
  if (spoiler.test(title)) fail(`El <title> spoilea: "${title}".`);
}
const desc = (html.match(/<meta\s+name="description"\s+content="([^"]*)"/i) || [])[1];
if (desc === undefined) fail('Falta <meta name="description">.');
else if (spoiler.test(desc)) fail(`La descripción spoilea: "${desc}".`);

// La marca visible es "LittleBox": "TíoBox" spoilearía la sorpresa
if (/T[ií]oBox/i.test(html)) fail('La página muestra "TíoBox": la marca visible tiene que ser "LittleBox".');

// Fallback sin JS
const noscript = (html.match(/<noscript>(?:(?!<\/noscript>)[\s\S])*¡Vas a ser tío!(?:(?!<\/noscript>)[\s\S])*<\/noscript>/));
if (!noscript) fail('No hay un <noscript> que diga "¡Vas a ser tío!".');

// Copy fija (textual)
const COPY = [
  'LittleBox',
  'Tarjeta de regalo · Experiencia única',
  'Lucas, tenés un regalo',
  'Alguien pensó que te merecías una experiencia inolvidable. Y no, no es un fin de semana en un spa.',
  'Abrir mi regalo',
  'Letra chica: válido para 1 (un) Lucas. Intransferible. No canjeable por dinero ni por un perro.',
  'Nico y Dali',
  'Elegí tu experiencia',
  'Tenemos dos opciones en el catálogo. Elegí con cuidado (no reembolsable).',
  'Experiencia Sobrino',
  'Experiencia Sobrina',
  'Incluye: partidos de futbol, asados, preguntas que no se le puede hacer a los padres y malcriarlo (no mucho, por favor).',
  'Incluye: dejarse peinar y/o maquillar, malcriarla (no mucho, por favor), si quiere jugar al fubol que no sea patadura como Luli (nah chiste).',
  'Duración: para siempre.',
  'Elegir Sobrino',
  'Elegir Sobrina',
  'Excelente gusto. Pequeño problema: todavía no sabemos si es sobrino o sobrina.',
  'Pero hay algo que sí es seguro:',
  '¡Vas a ser tío!',
  'Ser Tío',
  'toda la vida',
  'cuando el bebé quiera',
  'No hay nadie a quien nos guste más regalarle esto. Te queremos, tío.',
  'Volver a abrir'
];
for (const phrase of COPY) {
  if (!html.includes(phrase)) fail(`Falta la copy fija: "${phrase}".`);
}

// CSS y JS enlazados con rutas relativas
if (!/<link[^>]+href="styles\.css"/.test(html)) fail('index.html no enlaza styles.css con ruta relativa.');
if (!/<script[^>]+src="app\.js"/.test(html)) fail('index.html no enlaza app.js con ruta relativa.');
if (/(?:src|href)="\//.test(html)) fail('Hay una ruta absoluta (empieza con "/"): en GitHub Pages se sirve bajo un subpath.');

if (errors.length) {
  console.error(`✗ Chequeos estáticos: ${errors.length} problema(s)`);
  for (const e of errors) console.error(`  - ${e}`);
  process.exit(1);
}
console.log(`✓ Chequeos estáticos OK (${PUBLISHED.join(', ')})`);
