/*
 * Тренажер «Невідомий член пропорції» — розділ «Відношення і пропорція».
 * Основна властивість пропорції: a : b = c : d  →  a · d = b · c (добуток крайніх = добутку середніх).
 * Невідомий крайній член = добуток середніх : відомий крайній;
 * невідомий середній член = добуток крайніх : відомий середній.
 * Як описати тренажер — див. коментар до MB.trainer у js/core.js.
 */
// Картка «Основна властивість пропорції» — спільна для тренажерів розділу «Відношення і пропорція»
function proportionRuleCard(note) {
  return `<div class="rulecard prop-rule"><span class="rc-n">Основна властивість пропорції</span>
    <span><span class="p-ext">a</span> : <span class="p-mid">b</span> = <span class="p-mid">c</span> : <span class="p-ext">d</span></span><span class="op">→</span>
    <span><span class="p-ext">a</span> · <span class="p-ext">d</span> = <span class="p-mid">b</span> · <span class="p-mid">c</span></span>
    <span class="rc-note">${note || '<span class="p-ext">Крайні</span> · <span class="p-ext">крайні</span> = <span class="p-mid">середні</span> · <span class="p-mid">середні</span>'}</span></div>`;
}

MB.trainer('Невідомий член пропорції', {
  section: 'Відношення і пропорція',
  desc: 'Добуток крайніх членів дорівнює добутку середніх. Знайди x.',
  hint: t => t.pos === 0 || t.pos === 3
    ? 'x — крайній член. Помнож середні члени і поділи на відомий крайній.'
    : 'x — середній член. Помнож крайні члени і поділи на відомий середній.',
  make() {
    // a : b = c : d будуємо з одного відношення p : q, тож відповідь завжди ціле число
    let p, q; do { p = ri(1, 9); q = ri(2, 12); } while (p === q || gcdI(p, q) !== 1);
    let m1, m2; do { m1 = ri(1, 6); m2 = ri(2, 9); } while (m1 === m2);
    const terms = [p * m1, q * m1, p * m2, q * m2];
    return { terms, pos: ri(0, 3), form: Math.random() < 0.65 ? 'colon' : 'frac' };
  },
  view(t) {
    // крайні члени (1-й і 4-й) — червоні, середні (2-й і 3-й) — сині
    const term = i => `<span class="${i === 0 || i === 3 ? 'p-ext' : 'p-mid'}">${i === t.pos ? '<i>x</i>' : t.terms[i]}</span>`;
    const prop = t.form === 'frac'
      ? `${F(term(0), term(1))}<span class="op">=</span>${F(term(2), term(3))}`
      : `${term(0)}<span class="op">:</span>${term(1)}<span class="op">=</span>${term(2)}<span class="op">:</span>${term(3)}`;
    const card = proportionRuleCard();
    return `${card}<div class="eqn-row prop">${prop}</div>
      <div class="eqn-row"><i class="xv">x</i><span class="op">=</span>(${inp('перший множник')}<span class="dot">·</span>${inp('другий множник')})<span class="op">:</span>${inp('дільник')}</div>
      <div class="eqn-row"><i class="xv">x</i><span class="op">=</span>${inp('значення x')}</div>`;
  },
  check(t, [u, v, w, res]) {
    const T = t.terms, extreme = t.pos === 0 || t.pos === 3;
    const pair = extreme ? [T[1], T[2]] : [T[0], T[3]];       // ті, що множимо
    const known = T[3 - t.pos];                                // відомий член з тієї ж пари, що й x
    const x = pair[0] * pair[1] / known;
    if (!((u === pair[0] && v === pair[1]) || (u === pair[1] && v === pair[0]))) {
      return { msg: extreme
        ? `x — крайній член. Множимо середні: ${pair[0]} · ${pair[1]}.`
        : `x — середній член. Множимо крайні: ${pair[0]} · ${pair[1]}.`, bad: [0, 1] };
    }
    if (w !== known) return { msg: `Ділимо на відомий ${extreme ? 'крайній' : 'середній'} член: ${known}.`, bad: [2] };
    if (res !== x) return { msg: `Обчисли: ${pair[0]} · ${pair[1]} = ${pair[0] * pair[1]}, потім ${pair[0] * pair[1]} : ${known}.`, bad: [3] };
    return { ok: true };
  },
  solution(t) {
    const T = t.terms, extreme = t.pos === 0 || t.pos === 3;
    const pair = extreme ? [T[1], T[2]] : [T[0], T[3]], known = T[3 - t.pos], x = pair[0] * pair[1] / known;
    const shown = T.map((n, i) => i === t.pos ? 'x' : n);
    return `${shown[0]} : ${shown[1]} = ${shown[2]} : ${shown[3]} → x = (${pair[0]} · ${pair[1]}) : ${known} = ${pair[0] * pair[1]} : ${known} = <b>${x}</b>`;
  },
});
