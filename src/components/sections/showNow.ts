// Знімає інлайнові стилі появи, щоб елемент стояв видимим на місці.
// Звичайний DOM, а не GSAP: інакше відкат контексту знову поверне «сховано».
// Потрібно для елементів, що вже з'являлися: при приховуванні сторінки GSAP відкочує
// їхні твіни до стартового стану (прозорий), і після повернення блок лишився б невидимим.
const PROPS = ["opacity", "transform", "translate", "rotate", "scale", "clip-path", "transition"];

export function showNow(...els: (Element | null | undefined)[]) {
  for (const el of els) {
    if (!(el instanceof HTMLElement)) continue;
    for (const prop of PROPS) el.style.removeProperty(prop);
  }
}
