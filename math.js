/* BlockCraft Math: task generator. Works in the browser (window.BCMath) and in node (module.exports).
   make(topic, level, lang) -> {q, a, opts[4], why, topic}
   topic: add sub mul div mixed fractions percent equations ; level: 0 easy, 1 medium, 2 hard
   Answers are strings: integers ("42") or reduced fractions ("3/4"). */
(function (root) {
  'use strict';
  var R = function (a, b) { return a + Math.floor(Math.random() * (b - a + 1)); };
  var pick = function (a) { return a[R(0, a.length - 1)]; };
  var gcd = function (a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; };
  var lcm = function (a, b) { return a / gcd(a, b) * b; };
  var fr = function (n, d) { var g = gcd(n, d) || 1; n /= g; d /= g; if (d < 0) { n = -n; d = -d; } return d === 1 ? String(n) : n + '/' + d; };
  var val = function (s) { s = String(s); if (s.indexOf('/') >= 0) { var p = s.split('/'); return +p[0] / +p[1]; } return +s; };
  var MIN = '−', MUL = '×', DIV = '÷', DOT = '·';
  var T = {
    ru: { simp: 'Сократи', of: 'от', whatQ: function (a, y) { return 'Сколько процентов составляет ' + a + ' от ' + y + '?'; }, saleQ: function (y, p) { return 'Цена ' + y + ', скидка ' + p + '%. Новая цена?'; },
      same: 'знаменатель тот же', common: 'общий знаменатель', divBy: 'делим на', order: 'сначала', then: 'потом', check: 'проверка',
      pct1: '1% это', move: 'переносим', both: 'делим обе части на', open: 'раскрываем скобки' },
    en: { simp: 'Simplify', of: 'of', whatQ: function (a, y) { return 'What percent of ' + y + ' is ' + a + '?'; }, saleQ: function (y, p) { return 'It costs ' + y + ', now ' + p + '% off. New price?'; },
      same: 'same denominator', common: 'common denominator', divBy: 'divide by', order: 'first', then: 'then', check: 'check',
      pct1: '1% is', move: 'move', both: 'divide both sides by', open: 'expand brackets' }
  };

  // distractors: unique, positive, numerically different from the answer. The answer's rank among the four
  // values is random (0..3 smaller options), so "pick the middle one" or "pick the smallest" never works.
  function near(a, dir) {
    if (a.indexOf('/') >= 0) {
      var p = a.split('/'), n = +p[0], d = +p[1];
      return Math.random() < 0.6 ? fr(n + dir * R(1, 3), d) : fr(n, d - dir * pick([1, 2]));
    }
    var x = +a; return String(x + dir * pick([1, 2, 3, 10, 5, 9, 11]) * (x > 60 ? R(1, 2) : 1));
  }
  function finish(o, cands, lang) {
    var a = o.a, av = val(a), seen = {}, lo = [], hi = []; seen[a] = 1;
    function ok(c) { c = String(c); if (seen[c]) return false; var v = val(c); if (!isFinite(v) || v <= 0 || Math.abs(v - av) < 1e-9) return false; if (c.indexOf('/') >= 0 && /\/1$|\/0$/.test(c)) return false; if (c.length > 6) return false; return true; }
    function add(c) { c = String(c); if (!ok(c)) return; seen[c] = 1; (val(c) < av ? lo : hi).push(c); }
    cands = cands.slice(); for (var s = cands.length - 1; s > 0; s--) { var r = R(0, s), w = cands[s]; cands[s] = cands[r]; cands[r] = w; }
    cands.forEach(add);
    var want = R(0, 3), g = 0;
    while (lo.length < want && g++ < 120) add(near(a, -1));
    while (hi.length < 3 - want && g++ < 240) add(near(a, 1));
    var nlo = Math.min(want, lo.length), out = [a].concat(lo.slice(0, nlo), hi.slice(0, 3 - nlo));
    var rest = lo.slice(nlo).concat(hi.slice(3 - nlo)); while (out.length < 4 && rest.length) out.push(rest.shift());
    while (out.length < 4 && g++ < 500) { var c2 = near(a, 1); if (ok(c2)) { seen[c2] = 1; out.push(c2); } }
    for (var k = out.length - 1; k > 0; k--) { var j = R(0, k), t = out[k]; out[k] = out[j]; out[j] = t; }
    o.opts = out; return o;
  }

  var G = {
    add: function (l, L) {
      var x, y;
      if (l === 0) { x = R(2, 15); y = R(2, 20 - x < 2 ? 2 : 20 - x); }
      else if (l === 1) { x = R(14, 79); y = R(12, 99 - x < 12 ? 12 : 99 - x); }
      else { x = R(120, 780); y = R(110, 990 - x < 110 ? 110 : 990 - x); }
      var a = x + y;
      return { q: x + ' + ' + y, a: String(a), c: [a + 1, a - 1, a + 10, a - 10, a + 2, a - 2, a + 11, a - 9], why: x + ' + ' + y + ' = ' + a };
    },
    sub: function (l, L) {
      var x, y;
      if (l === 0) { x = R(8, 20); y = R(2, x - 2); }
      else if (l === 1) { x = R(31, 99); y = R(12, x - 5); }
      else { x = R(300, 999); y = R(120, x - 40); }
      var a = x - y;
      return { q: x + ' ' + MIN + ' ' + y, a: String(a), c: [a + 1, a - 1, a + 10, a - 10, x + y, a + 2, a - 11], why: x + ' ' + MIN + ' ' + y + ' = ' + a + ' (' + L.check + ': ' + a + ' + ' + y + ' = ' + x + ')' };
    },
    mul: function (l, L) {
      var x, y;
      if (l === 0) { x = R(2, 5); y = R(2, 10); }
      else if (l === 1) { x = R(3, 9); y = R(4, 10); }
      else { x = R(12, 49); y = R(3, 9); }
      var a = x * y;
      return { q: x + ' ' + MUL + ' ' + y, a: String(a), c: [a + x, a - x, a + y, a - y, x + y, a + 10], why: x + ' ' + MUL + ' ' + y + ' = ' + a };
    },
    div: function (l, L) {
      var y, a;
      if (l === 0) { y = R(2, 5); a = R(2, 10); }
      else if (l === 1) { y = R(3, 9); a = R(4, 10); }
      else { y = R(3, 9); a = R(12, 49); }
      var x = a * y;
      return { q: x + ' ' + DIV + ' ' + y, a: String(a), c: [a + 1, a - 1, a + 2, a * 2, x - y], why: x + ' ' + DIV + ' ' + y + ' = ' + a + ' (' + L.check + ': ' + a + ' ' + MUL + ' ' + y + ' = ' + x + ')' };
    },
    mixed: function (l, L) {
      if (l === 0) { var t = pick(['add', 'sub', 'mul', 'div']); var o = G[t](0, L); o.sub = t; return o; }
      if (l === 1) { // a + b × c   or   a − b × c
        var b = R(2, 9), c = R(2, 9), p = b * c, plus = Math.random() < 0.6, a;
        a = plus ? R(2, 40) : R(p + 2, p + 40);
        var ans = plus ? a + p : a - p;
        return { q: a + (plus ? ' + ' : ' ' + MIN + ' ') + b + ' ' + MUL + ' ' + c, a: String(ans),
          c: [plus ? (a + b) * c : Math.abs((a - b) * c), ans + 1, ans - 1, ans + c],
          why: L.order + ' ' + b + ' ' + MUL + ' ' + c + ' = ' + p + ', ' + L.then + ' ' + a + (plus ? ' + ' : ' ' + MIN + ' ') + p + ' = ' + ans };
      }
      // (a + b) × c − d
      var a2 = R(2, 12), b2 = R(2, 12), c2 = R(2, 6), s = (a2 + b2) * c2, d = R(2, s - 2), ans2 = s - d;
      return { q: '(' + a2 + ' + ' + b2 + ') ' + MUL + ' ' + c2 + ' ' + MIN + ' ' + d, a: String(ans2),
        c: [a2 + b2 * c2 - d, ans2 + c2, ans2 - 1, s + d],
        why: '(' + a2 + ' + ' + b2 + ') = ' + (a2 + b2) + ', ' + MUL + ' ' + c2 + ' = ' + s + ', ' + MIN + ' ' + d + ' = ' + ans2 };
    },
    fractions: function (l, L) {
      var kinds = l === 0 ? ['simp', 'addS', 'subS'] : l === 1 ? ['addS', 'subS', 'mul', 'addD', 'simp'] : ['addD', 'subD', 'mul', 'three'];
      var k = pick(kinds), n, d, a, b, p, r, M;
      if (k === 'simp') {
        d = pick(l === 0 ? [4, 6, 8, 10, 12] : [12, 14, 15, 16, 18, 20, 21, 24]);
        do { n = R(2, d - 1); } while (gcd(n, d) === 1);
        var g = gcd(n, d), A = fr(n, d);
        return { q: L.simp + ': ' + n + '/' + d, a: A, c: [fr(n / g + 1, d / g), (n / g) + '/' + d, n + '/' + (d / g), fr(n / g, d / g + 1)],
          why: n + '/' + d + ' = ' + A + ' (' + L.divBy + ' ' + g + ')' };
      }
      if (k === 'addS' || k === 'subS') {
        d = pick([5, 6, 7, 8, 9, 10, 12]);
        if (k === 'addS') { a = R(1, d - 2); b = R(1, d - 1 - a); n = a + b; }
        else { a = R(3, d - 1); b = R(1, a - 1); n = a - b; }
        var op = k === 'addS' ? ' + ' : ' ' + MIN + ' ';
        return { q: a + '/' + d + op + b + '/' + d, a: fr(n, d), c: [n + '/' + (2 * d), fr(n + 1, d), fr(n === 1 ? 2 : n - 1, d), fr(k === 'addS' ? Math.abs(a - b) || 1 : a + b, d)],
          why: (k === 'addS' ? a + ' + ' + b : a + ' ' + MIN + ' ' + b) + ' = ' + n + ', ' + L.same + ': ' + fr(n, d) };
      }
      if (k === 'mul') {
        b = pick([2, 3, 4, 5, 6]); d = pick([2, 3, 4, 5, 6, 8]); a = R(1, b - 1); var c = R(1, d - 1);
        return { q: a + '/' + b + ' ' + DOT + ' ' + c + '/' + d, a: fr(a * c, b * d), c: [(a * c) + '/' + (b + d), fr(a + c, b * d), fr(a * d, b * c), fr(a * c + 1, b * d)],
          why: a + DOT + c + ' / ' + b + DOT + d + ' = ' + (a * c) + '/' + (b * d) + (fr(a * c, b * d) !== (a * c) + '/' + (b * d) ? ' = ' + fr(a * c, b * d) : '') };
      }
      if (k === 'addD' || k === 'subD') {
        var pr = pick([[2, 3], [3, 4], [2, 5], [4, 6], [3, 5], [4, 5], [6, 8], [2, 7]]); p = pr[0]; r = pr[1]; M = lcm(p, r);
        for (var t = 0; t < 60; t++) { a = R(1, p - 1); b = R(1, r - 1); n = k === 'addD' ? a * M / p + b * M / r : a * M / p - b * M / r; if (n > 0) break; }
        if (n <= 0) { k = 'addD'; n = a * M / p + b * M / r; }
        var op2 = k === 'addD' ? ' + ' : ' ' + MIN + ' ';
        return { q: a + '/' + p + op2 + b + '/' + r, a: fr(n, M), c: [(k === 'addD' ? a + b : Math.abs(a - b) || 1) + '/' + (p + r), fr(n + 1, M), fr(a * b, p * r), fr(n + 2, M)],
          why: L.common + ' ' + M + ': ' + (a * M / p) + '/' + M + op2 + (b * M / r) + '/' + M + ' = ' + fr(n, M) };
      }
      // three terms
      var tr = pick([[3, 4, 6], [2, 3, 6], [4, 6, 12], [2, 5, 10], [2, 4, 8]]); M = tr.reduce(lcm); var x1, x2, x3;
      for (var u = 0; u < 80; u++) { x1 = R(1, tr[0] - 1); x2 = R(1, tr[1] - 1); x3 = R(1, tr[2] - 1); n = x1 * M / tr[0] + x2 * M / tr[1] - x3 * M / tr[2]; if (n > 0) break; }
      if (n <= 0) { x3 = 1; n = x1 * M / tr[0] + x2 * M / tr[1] - M / tr[2]; }
      return { q: x1 + '/' + tr[0] + ' + ' + x2 + '/' + tr[1] + ' ' + MIN + ' ' + x3 + '/' + tr[2], a: fr(n, M), c: [fr(n + 1, M), fr(n + 2, M), (x1 + x2 + x3) + '/' + (tr[0] + tr[1] + tr[2]), fr(n + M, M)],
        why: L.common + ' ' + M + ': ' + (x1 * M / tr[0]) + ' + ' + (x2 * M / tr[1]) + ' ' + MIN + ' ' + (x3 * M / tr[2]) + ' = ' + n + ' → ' + fr(n, M) };
    },
    percent: function (l, L) {
      var p, y, a, kind = l === 2 ? pick(['of', 'what', 'sale']) : 'of';
      if (kind === 'of') {
        if (l === 0) { p = pick([10, 50, 25, 20]); y = pick([20, 40, 60, 80, 100, 120, 200]); }
        else { p = pick([5, 15, 30, 40, 60, 75, 35, 45]); y = pick([20, 40, 60, 80, 120, 140, 160, 200, 240, 300, 400]); }
        if ((p * y) % 100) { y = 100 * R(1, 4); }
        a = p * y / 100;
        return { q: p + '% ' + L.of + ' ' + y, a: String(a), c: [a * 2, a + 10, y - a, p, Math.round(y / p) || a + 3],
          why: y + ' ' + DIV + ' 100 ' + MUL + ' ' + p + ' = ' + a };
      }
      if (kind === 'what') {
        y = pick([20, 40, 50, 80, 200, 25]); p = pick([10, 20, 25, 40, 50, 60, 75, 30]);
        if ((p * y) % 100) { y = 100; }
        a = p * y / 100;
        return { q: L.whatQ(a, y), a: String(p), c: [a, p + 10, 100 - p, p * 2],
          why: a + ' / ' + y + ' = ' + (a / y) + ' = ' + p + '%' };
      }
      p = pick([10, 20, 25, 15, 30, 40]); y = pick([40, 60, 80, 120, 200, 160, 240]);
      if ((p * y) % 100) y = 200;
      var off = p * y / 100; a = y - off;
      return { q: L.saleQ(y, p), a: String(a), c: [off, y + off, y - p, a + 10],
        why: p + '% ' + L.of + ' ' + y + ' = ' + off + ', ' + y + ' ' + MIN + ' ' + off + ' = ' + a };
    },
    equations: function (l, L) {
      var x, a, b, c, d, q, why;
      if (l === 0) {
        x = R(2, 20); a = R(2, 15);
        if (Math.random() < 0.5) { b = x + a; q = 'x + ' + a + ' = ' + b; why = 'x = ' + b + ' ' + MIN + ' ' + a + ' = ' + x; return { q: q, a: String(x), c: [b + a, x + 1, a, x - 1], why: why }; }
        b = x - a; if (b < 1) { b = x; x = b + a; }
        q = 'x ' + MIN + ' ' + a + ' = ' + (x - a); why = 'x = ' + (x - a) + ' + ' + a + ' = ' + x; return { q: q, a: String(x), c: [Math.abs(x - 2 * a) || x + 2, x + 1, a, x - 1], why: why };
      }
      if (l === 1) {
        x = R(2, 12); a = R(2, 9); b = R(1, 20); c = a * x + b;
        q = a + 'x + ' + b + ' = ' + c;
        why = a + 'x = ' + c + ' ' + MIN + ' ' + b + ' = ' + (c - b) + ', x = ' + (c - b) + ' ' + DIV + ' ' + a + ' = ' + x;
        return { q: q, a: String(x), c: [(c + b) / a % 1 === 0 ? (c + b) / a : x + 2, c - b, x + 1, Math.round(c / a)], why: why };
      }
      if (Math.random() < 0.5) { // a(x + b) = c
        x = R(2, 12); a = R(2, 7); b = R(1, 9); c = a * (x + b);
        q = a + '(x + ' + b + ') = ' + c;
        why = 'x + ' + b + ' = ' + c + ' ' + DIV + ' ' + a + ' = ' + (c / a) + ', x = ' + x;
        return { q: q, a: String(x), c: [c / a + b, x + 1, c / a, Math.abs(x - 1) || x + 3], why: why };
      }
      // a x + b = c x + d, a > c
      x = R(2, 12); c = R(1, 5); a = c + R(1, 5); b = R(1, 15); d = (a - c) * x + b;
      q = a + 'x + ' + b + ' = ' + (c === 1 ? '' : c) + 'x + ' + d;
      why = (a - c) + 'x = ' + d + ' ' + MIN + ' ' + b + ' = ' + (d - b) + ', x = ' + x;
      return { q: q, a: String(x), c: [d - b, x + 1, (d + b) % (a - c) === 0 ? (d + b) / (a - c) : x + 2, Math.abs(x - 2) || x + 4], why: why };
    }
  };
  G.frac = G.fractions; G.mix = G.mixed;
  var TOPICS = ['add', 'sub', 'mul', 'div', 'mixed', 'fractions', 'percent', 'equations'];

  function make(topic, level, lang) {
    var L = T[lang === 'en' ? 'en' : 'ru'];
    var t = G[topic] ? topic : 'fractions';
    if (t === 'frac') t = 'fractions'; if (t === 'mix') t = 'mixed';
    var lv = Math.max(0, Math.min(2, level | 0));
    var o = G[t](lv, L);
    o.topic = t; o.level = lv;
    o.show = t === 'equations' ? o.q + ';  x = ?' : /\?$/.test(o.q) ? o.q : o.q + ' = ?';
    return finish(o, o.c, lang);
  }
  var api = { make: make, TOPICS: TOPICS, val: val, gcd: gcd, fr: fr };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.BCMath = api;
})(this);
