// Tu cierre de Q4: instrucciones, plantillas y ejemplo cuadran entre sí y cumplen sus reglas.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DIA } from './dia.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (f) => fs.readFileSync(path.join(root, f), 'utf8');
const plano = (t) => t.replace(/^> ?/gm, '').replace(/\s+/g, ' ');
const a = plano(rd('AGENTS.md'));
const apartados = (md) => md.split('\n').filter((l) => l.startsWith('## ')).map((l) => l.slice(3));
const ARRANQUE = 'Haz el cierre de mi Q4 siguiendo github.com/CardanSchool/tu-cierre-q4';
const MEJORA = 'Quiero proponer una mejora a Tu cierre de Q4';
const PREGUNTA = 'Tu cierre de Q4 es de código abierto. Si al usarlo has echado algo en falta, puedo ayudarte a proponer el cambio en GitHub: lo preparo contigo, te enseño exactamente qué se envía y no mando nada sin tu OK. Necesitas una cuenta de GitHub. ¿Quieres hacerlo o lo dejamos aquí?';

test('la frase de arranque es la misma en AGENTS.md y en el README', () => {
  assert.ok(a.includes(`«${ARRANQUE}»`));
  assert.ok(plano(rd('README.md')).includes(ARRANQUE));
});

test('la frase de mejora se reconoce arriba y se cuenta en README y CONTRIBUTING', () => {
  assert.ok(a.indexOf(`«${MEJORA}», ve directo a «Proponer una mejora»`) < a.indexOf('## 1. Lo que vale siempre'));
  for (const f of ['README.md', 'CONTRIBUTING.md']) assert.ok(plano(rd(f)).includes(MEJORA), f);
});

test('reglas que no se pueden perder', () => {
  for (const t of ['Una pregunta cada vez.', 'Si necesitas clonarlo, hazlo en una carpeta temporal nueva', 'Ni una cifra inventada.', '«falta el dato», nunca lo estimas',
    'Tampoco inventes por qué algo salió', 'Lo que propones, marcado.', 'mire si su empresa lo permite',
    'pregunta antes de leer cada una', 'No escribes, comentas, mueves ni cierras nada en ellas', 'Sin culpables.',
    'los mismos apartados, en el mismo orden', 'repásalo', 'Si ya existe, no la pises',
    'No mandes el documento ni el resumen a nadie', 'Nunca pidas ni guardes claves', 'Lo suyo no viaja.'])
    assert.ok(a.includes(t), `falta «${t}»`);
});

test('el aviso de los datos va en el primer mensaje, antes de pedir nada', () => {
  const paso1 = a.slice(a.indexOf('1. **Primer mensaje:**'), a.indexOf('2. **Producto o equipo'));
  assert.ok(paso1.includes('el aviso sobre los datos de su empresa'));
});

test('la pregunta de mejora va una vez, después de entregar y antes de las dos líneas', () => {
  assert.equal(a.split(PREGUNTA).length - 1, 1);
  const p = a.indexOf(PREGUNTA);
  assert.ok(a.indexOf('Último mensaje') < p && p < a.indexOf('Y al final de ese mensaje, dos líneas'));
});

test(`las líneas del temario y del día ${DIA}, con la UTM de un asistente o del README`, () => {
  assert.ok(a.includes(`Tu cierre de Q4 es el día ${DIA} del calendario de adviento de Cardan School`));
  const urls = [rd('AGENTS.md'), rd('README.md')].join('\n').match(/https:\/\/www\.cardanschool\.com[^\s)`»]*/g);
  assert.ok(urls.length >= 5);
  for (const url of urls) {
    const u = new URL(url);
    assert.equal(u.searchParams.get('utm_source'), 'tu-cierre-q4', url);
    assert.equal(u.searchParams.get('utm_campaign'), 'adviento-2026', url);
    assert.ok(['asistente', 'readme'].includes(u.searchParams.get('utm_medium')), url);
  }
});

test('el ejemplo tiene los mismos apartados que la plantilla, en el mismo orden', () => {
  const p = apartados(rd('plantilla/cierre-q4.md'));
  assert.deepEqual(p, ['En tres líneas', 'Objetivos y resultados', 'Lo que lanzamos', 'Lo que no salió, y por qué',
    'Métricas clave', 'Lo que aprendimos', 'Apuestas para el Q1 2027', 'Lo que necesitamos', 'Gracias']);
  assert.deepEqual(apartados(rd('ejemplo/cierre-q4.md')), p);
});

test('el ejemplo dice que es ficticio y usa «falta el dato» donde no hay cifra', () => {
  const e = rd('ejemplo/cierre-q4.md');
  assert.ok(e.includes('**Ejemplo ficticio.**'));
  assert.ok(e.includes('falta el dato'));
});

test('en el ejemplo, cada resultado clave tiene un estado y las tablas de métricas llevan fuente', () => {
  const e = rd('ejemplo/cierre-q4.md');
  const okr = e.slice(e.indexOf('## Objetivos'), e.indexOf('## Lo que lanzamos')).split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Objetivo'));
  assert.ok(okr.length >= 2);
  for (const fila of okr) assert.match(fila, /\| (✅|🟡|❌) \|/);
  const met = e.slice(e.indexOf('## Métricas'), e.indexOf('## Lo que aprendimos')).split('\n').filter((l) => l.startsWith('| ') && !l.startsWith('| Métrica'));
  for (const fila of met) assert.ok(fila.split('|').at(-2).trim().length > 0, `sin fuente: ${fila}`);
});

test('el resumen cabe en un mensaje: diez líneas con texto como mucho', () => {
  assert.ok(rd('plantilla/resumen.md').split('\n').filter((l) => l.trim()).length <= 10);
});
