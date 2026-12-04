# Cierre del Q4 2026 · Reservas (app de un gimnasio de ejemplo)

> **Ejemplo ficticio.** El producto, las personas y las cifras son inventados, solo para enseñar cómo queda.

15 de diciembre de 2026 · Producto de Reservas · Para: el equipo y dirección

## En tres líneas

Queríamos que reservar una clase fuera más rápido y que menos gente faltara sin avisar. Lo primero lo conseguimos
(de 4 a 2 pasos); lo segundo, a medias: los avisos funcionan, pero la lista de espera no llegó. En el Q1 cerramos la
lista de espera y medimos si baja la ocupación perdida.

## Objetivos y resultados

| Objetivo | Resultado clave | Meta | Resultado | Estado | Nota |
|---|---|---|---|---|---|
| Reservar en menos pasos | Pasos para reservar una clase | 2 | 2 | ✅ | Desde el 3/11 |
| Reservar en menos pasos | Reservas desde el móvil | 70 % | 74 % | ✅ | Analítica de la app |
| Menos plazas vacías | Ausencias sin avisar | −30 % | −18 % | 🟡 | Solo con avisos; sin lista de espera |
| Menos plazas vacías | Plazas recuperadas por la lista de espera | 500 / mes | falta el dato | ❌ | La lista de espera no se lanzó |

✅ conseguido · 🟡 parcial (más de la mitad) · ❌ no conseguido

## Lo que lanzamos

- **Reserva en dos pasos** (3/11): eliges la clase y confirmas. Las reservas desde el móvil pasan del 61 % al 74 %.
- **Aviso dos horas antes** (24/11): con un botón para cancelar. Las ausencias sin avisar bajan un 18 %.

## Lo que no salió, y por qué

- **Lista de espera:** la integración con el sistema de pagos llevó tres semanas más de lo previsto. Se retoma en
  enero, ya con la integración hecha.

## Métricas clave

| Métrica | Inicio del Q4 | Final del Q4 | Meta | Fuente |
|---|---|---|---|---|
| Reservas desde el móvil | 61 % | 74 % | 70 % | Analítica de la app |
| Ausencias sin avisar | 11 % | 9 % | 7,7 % | Base de datos de reservas |

## Lo que aprendimos

- **De quien usa el producto:** quien falta no lo hace por olvido, sino porque cancelar costaba. Sale de 12
  entrevistas en octubre.
- **Del producto:** el botón de cancelar en el aviso hizo más que el aviso solo.
- **De cómo trabajamos:** las dependencias con pagos tienen que estar resueltas antes de empezar el trimestre.

## Apuestas para el Q1 2027

1. **Lista de espera automática.** Por qué: las plazas que se cancelan hoy se pierden. Sabremos que funciona si se
   recuperan 500 plazas al mes.
2. **Reservar la clase de siempre en un toque.** Por qué: 6 de cada 10 personas repiten clase cada semana.
   Sabremos que funciona si el 40 % reserva así en marzo.

## Lo que necesitamos

- Una persona del equipo de pagos dos semanas en enero: de dirección, antes del 8/1.

## Gracias

- Al equipo de soporte, por las entrevistas de octubre.
