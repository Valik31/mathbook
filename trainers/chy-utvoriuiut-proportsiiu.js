/*
 * Тренажер «Чи утворюють пропорцію?» — розділ «Відношення і пропорція».
 * Два відношення утворюють пропорцію, якщо добуток крайніх членів дорівнює добутку середніх.
 * Учень рахує обидва добутки, порівнює їх і відповідає «Так» або «Ні».
 * Картку з правилом бере з trainers/nevidomyi-chlen-proportsii.js (proportionRuleCard), тож підключати після нього.
 */
MB.trainer('Чи утворюють пропорцію?', {
  section: 'Відношення і пропорція',
  desc: 'Порівняй добуток крайніх і добуток середніх членів — і скажи, чи це пропорція.',
  hint: 'Знайди добуток крайніх і добуток середніх членів. Якщо вони рівні — це пропорція.',
  make() {
    let p, q; do { p = ri(1, 9); q = ri(2, 12); } while (p === q || gcdI(p, q) !== 1);
    let m1, m2; do { m1 = ri(1, 5); m2 = ri(2, 8); } while (m1 === m2);
    let T = [p * m1, q * m1, p * m2, q * m2];
    if (Math.random() < 0.5) { // «не пропорція»: типова пастка — переставлені члени, або трохи інше число
      if (Math.random() < 0.4) T = [T[0], T[1], T[3], T[2]];
      else { const i = ri(0, 3), d = ri(1, 3) * (Math.random() < .5 ? -1 : 1); T[i] = Math.max(1, T[i] + d); }
      if (T[0] * T[3] === T[1] * T[2]) T[3] += 1; // про всяк випадок: рівність не має випадково справдитися
    }
    return { T, form: Math.random() < 0.7 ? 'colon' : 'frac' };
  },
  view(t) {
    const [a, b, c, d] = t.T;
    const ext = n => `<span class="p-ext">${n}</span>`, mid = n => `<span class="p-mid">${n}</span>`;
    const prop = t.form === 'frac'
      ? `${F(ext(a), mid(b))}<span class="op">=?</span>${F(mid(c), ext(d))}`
      : `${ext(a)}<span class="op">:</span>${mid(b)}<span class="op">=?</span>${mid(c)}<span class="op">:</span>${ext(d)}`;
    return `${proportionRuleCard('Пропорція — якщо <span class="p-ext">крайні</span> · <span class="p-ext">крайні</span> = <span class="p-mid">середні</span> · <span class="p-mid">середні</span>')}
      <div class="eqn-row prop">${prop}</div>
      <div class="eqn-row">${ext(a)}<span class="dot">·</span>${ext(d)}<span class="op">=</span>${inp('добуток крайніх членів')}</div>
      <div class="eqn-row">${mid(b)}<span class="dot">·</span>${mid(c)}<span class="op">=</span>${inp('добуток середніх членів')}</div>
      <div class="yn"><span>Чи утворюють пропорцію?</span><input type="hidden" class="yn-val">
        <button type="button" onclick="pickYN(this, 1)">Так</button><button type="button" onclick="pickYN(this, 0)">Ні</button></div>`;
  },
  check(t, [x, y, yn]) {
    const [a, b, c, d] = t.T, E = a * d, M = b * c, yes = E === M;
    if (x !== E) return { msg: `Добуток крайніх членів: ${a} · ${d}.`, bad: [0] };
    if (y !== M) return { msg: `Добуток середніх членів: ${b} · ${c}.`, bad: [1] };
    if (yn !== (yes ? 1 : 0)) return { msg: yes ? `Добутки рівні (${E} = ${M}), отже це пропорція.` : `Добутки різні (${E} ≠ ${M}), отже це не пропорція.`, bad: [] };
    return { ok: true };
  },
  solution(t) {
    const [a, b, c, d] = t.T, E = a * d, M = b * c;
    return `${a} · ${d} = ${E}, ${b} · ${c} = ${M}. ${E === M ? `${E} = ${M} — <b>це пропорція</b>.` : `${E} ≠ ${M} — <b>це не пропорція</b>.`}`;
  },
});

// Кнопки «Так / Ні»: записують відповідь у приховане поле й одразу перевіряють
function pickYN(btn, v) {
  if ($('#fcheck').hidden) return; // завдання вже розв'язано
  btn.parentNode.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === btn));
  btn.parentNode.querySelector('.yn-val').value = v;
  fracCheck();
}
