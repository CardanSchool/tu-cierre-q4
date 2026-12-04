// El temario del AI Product Engineer Path en el centro, el calendario detrás, los enlaces cruzados y la marca.
// Sin página ni datos estructurados: lo vigilan el README y AGENTS.md.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIA } from './dia.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const ORIGEN = 'tu-cierre-q4';
const conUtm = (url, medio) => {
  const [base, frag] = url.split('#');
  return `${base}?utm_source=${ORIGEN}&utm_medium=${medio}&utm_campaign=adviento-2026${frag ? `#${frag}` : ''}`;
};
const TEMARIO = 'https://www.cardanschool.com/es/full-path-landing#temario';
const ADVIENTO = 'https://www.cardanschool.com/adviento';
const WEB_ES = 'https://www.cardanschool.com/es';
const CURSO = 'Agentes en Local';
const enlacesWeb = (md) => [...md.matchAll(/\]\((https:\/\/www\.cardanschool\.com[^)\s]*)\)/g)].map((m) => m[1]);
const PUBLICOS = ['AGENTS.md', 'README.md', 'CONTRIBUTING.md', 'SECURITY.md', 'plantilla/cierre-q4.md', 'plantilla/resumen.md', 'ejemplo/cierre-q4.md', 'package.json'];

test('el origen de las marcas es el nombre del repo', () => {
  assert.equal(JSON.parse(rd('package.json')).name, ORIGEN);
});

test('AGENTS.md: al terminar el primer cierre, primero el curso y el temario, después el calendario', () => {
  const a = plano(rd('AGENTS.md'));
  const fin = a.slice(a.indexOf('Y al final de ese mensaje, dos líneas'), a.indexOf('## Lo que no debes hacer'));
  const curso = fin.indexOf(`se ve en ${CURSO}, uno de los cursos del AI Product Engineer Path`);
  const temario = fin.indexOf(conUtm(TEMARIO, 'asistente'));
  const dia = fin.indexOf(`Tu cierre de Q4 es el día ${DIA} del calendario de adviento de Cardan School: cada día, una herramienta nueva en`);
  assert.ok(curso > -1 && temario > curso && dia > temario, 'orden: curso, temario, calendario');
  assert.ok(fin.includes('Desde el 26 de diciembre de 2026: «Tu cierre de Q4 forma parte del calendario de adviento 2026 de Cardan School'));
  // En AGENTS.md: el temario, los dos del calendario (antes y después del 25/12) y el temario otra vez en «Proponer una mejora»
  assert.deepEqual(enlacesWeb(rd('AGENTS.md')), [conUtm(TEMARIO, 'asistente'), conUtm(ADVIENTO, 'asistente'), conUtm(ADVIENTO, 'asistente'), conUtm(TEMARIO, 'asistente')]);
  assert.ok(a.includes('Escribe los enlaces enteros'), 'el asistente no recorta el enlace');
});

test('README: «Para ir más lejos» con el temario, la pregunta «¿Dónde aprendo…?» y, al final, el calendario', () => {
  const r = rd('README.md');
  const titulos = r.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));
  const i = (t) => titulos.indexOf(t);
  assert.ok(i('Para ir más lejos') > -1 && i('Para ir más lejos') < i('Preguntas frecuentes') && i('Preguntas frecuentes') < i('Más herramientas de Cardan School'), titulos.join(' · '));
  assert.equal(titulos.at(-1), 'Más herramientas de Cardan School');
  const lejos = plano(r.slice(r.indexOf('## Para ir más lejos'), r.indexOf('## Preguntas frecuentes')));
  assert.ok(lejos.includes(`**${CURSO}**`) && lejos.includes('**AI Product Engineer Path**'));
  assert.ok(lejos.includes(`[📄 Descárgate el temario del AI Product Engineer Path](${conUtm(TEMARIO, 'readme')})`));
  const faq = r.slice(r.indexOf('## Preguntas frecuentes'), r.indexOf('## Mejóralo tú'));
  const donde = faq.slice(faq.indexOf('**¿Dónde aprendo'));
  assert.ok(donde.length > 0 && donde.includes(CURSO) && donde.includes(conUtm(TEMARIO, 'readme')));
  // Cada enlace del README a la web, con la marca del README; y ninguna dirección de la web suelta
  assert.deepEqual([...new Set(enlacesWeb(r))].sort(), [conUtm(ADVIENTO, 'readme'), conUtm(TEMARIO, 'readme'), conUtm(WEB_ES, 'readme')].sort());
  const sinEnlaces = r.replace(/\[[^\]]*\]\([^)]*\)/g, '');
  assert.doesNotMatch(sinEnlaces.replace(/github\.com\/CardanSchool\/[\w-]+/g, ''), /cardanschool\.com/, 'dirección de la web fuera de un enlace');
  const ultima = plano(r.slice(r.indexOf('## Más herramientas de Cardan School')));
  assert.ok(ultima.includes(`Día ${DIA} del calendario de adviento de Cardan School: cada día, una herramienta nueva en [www.cardanschool.com/adviento](${conUtm(ADVIENTO, 'readme')})`));
});

test('«Más herramientas»: solo las ya públicas en CardanSchool, sin marca de origen en GitHub', () => {
  const r = rd('README.md');
  const mas = r.slice(r.indexOf('## Más herramientas de Cardan School'));
  const repos = [...mas.matchAll(/https:\/\/github\.com\/CardanSchool\/([\w-]+)\)/g)].map((m) => m[1]).sort();
  assert.deepEqual(repos, ['ai-advent', 'builder-recap', 'platon', 'tus-primeras-evals']);
  assert.doesNotMatch(r, /github\.com[^)\s]*utm_/);
});

test('reglas de todas las herramientas: claves y malestar fuerte', () => {
  const a = plano(rd('AGENTS.md'));
  for (const t of ['Las claves, nunca.', 'no escribas su valor en ningún sitio, ni siquiera en parte', 'el nombre de la variable',
    'Los archivos que solo guardan claves (`.env`, llaves, credenciales) no se abren', 'Si aparece malestar fuerte', 'el **024**',
    'No escribas el valor de una clave'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

const VETADAS = /(?<![\p{L}])(fácil(es|mente)?|facilísim[oa]s?|trucos?|hacks?|secretos?|democratiz\p{L}*|disruptiv[oa]s?|revolucionari[oa]s?|atelier|oficios?)(?![\p{L}])/giu;
const NO_SE_NOMBRAN = ['Y2FyZGFuIGhvdXNl', 'Zm91bmRpbmdwcm9kdWN0ZW5naW5lZXI='].map((b) => Buffer.from(b, 'base64').toString());
test('marca: sin palabras vetadas, sin otra marca ni el dominio antiguo, y sin vender por precio', () => {
  for (const f of PUBLICOS) {
    const t = rd(f);
    const m = t.match(VETADAS);
    assert.equal(m, null, `${f}: ${m && [...new Set(m)].join(', ')}`);
    for (const n of NO_SE_NOMBRAN) assert.ok(!t.toLowerCase().includes(n), `${f}: nombra algo que la marca no nombra`);
    assert.doesNotMatch(t, /precio|descuento|cupón|€|\boferta\b/i, `${f}: habla de precio`);
  }
  assert.ok(rd('README.md').includes('www.cardanschool.com'));
});

test('LICENSE: MIT de Cardan School, sin nombrar archivos que el repo no tiene', () => {
  const l = rd('LICENSE');
  assert.ok(l.startsWith('MIT License') && l.includes('Copyright (c) 2026 Cardan School'));
  for (const m of l.match(/\b(?:src|licenses|docs|assets)\/[\w./-]*/g) || []) assert.ok(fs.existsSync(path.join(root, m)), `LICENSE nombra ${m}`);
});
