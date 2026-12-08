// Independent check of math.js: re-derives every answer from the question text only.
// Run: node tests/math.test.mjs
import { createRequire } from 'module';
const require = createRequire(import.meta.url);
const M = require('../math.js');

// exact rationals as [n, d] with BigInt-free small ints
const g = (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; };
const norm = ([n, d]) => { if (d < 0) { n = -n; d = -d; } const k = g(n, d) || 1; return [n / k, d / k]; };
const parseAns = s => s.includes('/') ? norm(s.split('/').map(Number)) : [Number(s), 1];
const eq = (x, y) => x[0] * y[1] === y[0] * x[1];

// tiny expression evaluator over rationals: numbers, a/b fractions, + - * / parentheses, implicit x
function evalExpr(src, x) {
  const s = src.replace(/−/g, '-').replace(/×|·/g, '*').replace(/÷/g, '/').replace(/\s+/g, '');
  let i = 0;
  const peek = () => s[i];
  const add = (a, b) => norm([a[0] * b[1] + b[0] * a[1], a[1] * b[1]]);
  const sub = (a, b) => norm([a[0] * b[1] - b[0] * a[1], a[1] * b[1]]);
  const mul = (a, b) => norm([a[0] * b[0], a[1] * b[1]]);
  const div = (a, b) => norm([a[0] * b[1], a[1] * b[0]]);
  function atom() {
    if (peek() === '(') { i++; const v = expr(); i++; return v; }
    if (peek() === 'x') { i++; return x; }
    let j = i; while (/[0-9]/.test(s[i])) i++;
    let v = [Number(s.slice(j, i)), 1];
    if (peek() === 'x' || peek() === '(') v = mul(v, atom()); // implicit multiplication 3x, 3(x+1)
    return v;
  }
  function term() { let v = atom(); while (peek() === '*' || peek() === '/') { const op = s[i++]; const r = atom(); v = op === '*' ? mul(v, r) : div(v, r); } return v; }
  function expr() { let v = term(); while (peek() === '+' || peek() === '-') { const op = s[i++]; const r = term(); v = op === '+' ? add(v, r) : sub(v, r); } return v; }
  const v = expr(); if (i !== s.length) throw new Error('parse leftover in ' + src); return v;
}

function solve(q) {
  let m;
  if ((m = q.match(/^(?:Сократи|Simplify): (\d+)\/(\d+)$/))) return norm([+m[1], +m[2]]);
  if ((m = q.match(/^(\d+)% (?:от|of) (\d+)$/))) return norm([+m[1] * +m[2], 100]);
  if ((m = q.match(/^Сколько процентов составляет (\d+) от (\d+)\?$/))) return norm([+m[1] * 100, +m[2]]);
  if ((m = q.match(/^What percent of (\d+) is (\d+)\?$/))) return norm([+m[2] * 100, +m[1]]);
  if ((m = q.match(/^Цена (\d+), скидка (\d+)%\. /))) return norm([+m[1] * (100 - +m[2]), 100]);
  if ((m = q.match(/^It costs (\d+), now (\d+)% off\. /))) return norm([+m[1] * (100 - +m[2]), 100]);
  if (q.includes('=')) { // linear equation in x: f(x) = lhs - rhs
    const [l, r] = q.split('=');
    const f = x => { const a = evalExpr(l, x), b = evalExpr(r, x); return norm([a[0] * b[1] - b[0] * a[1], a[1] * b[1]]); };
    const f0 = f([0, 1]), f1 = f([1, 1]);
    const slope = norm([f1[0] * f0[1] - f0[0] * f1[1], f1[1] * f0[1]]);
    if (slope[0] === 0) throw new Error('not linear/unique: ' + q);
    return norm([-f0[0] * slope[1], f0[1] * slope[0]]);
  }
  return evalExpr(q, [0, 1]);
}

let n = 0, fails = 0;
for (const lang of ['ru', 'en']) for (const t of M.TOPICS) for (let lv = 0; lv < 3; lv++) for (let k = 0; k < 3000; k++) {
  const o = M.make(t, lv, lang); n++;
  const err = m => { fails++; if (fails < 25) console.log('FAIL', t, lv, lang, JSON.stringify(o), m); };
  let truth;
  try { truth = solve(o.q); } catch (e) { err(e.message); continue; }
  const a = parseAns(o.a);
  if (!eq(a, truth)) err('answer mismatch, expected ' + truth.join('/'));
  if (o.a.includes('/')) { const [p, d] = o.a.split('/').map(Number); if (g(p, d) !== 1 || d === 1) err('answer not reduced'); }
  if (truth[1] === 1 && o.a.includes('/')) err('integer answer written as fraction');
  if (!(truth[0] / truth[1] > 0)) err('non-positive answer');
  if (!Array.isArray(o.opts) || o.opts.length !== 4) err('need 4 options');
  if (new Set(o.opts).size !== 4) err('duplicate options');
  if (!o.opts.includes(o.a)) err('answer not among options');
  const vals = o.opts.map(parseAns);
  for (let i = 0; i < 4; i++) {
    if (!(vals[i][0] / vals[i][1] > 0)) err('non-positive option ' + o.opts[i]);
    if (o.opts[i] !== o.a && eq(vals[i], truth)) err('distractor equals answer ' + o.opts[i]);
    if (o.opts[i].length > 6) err('option too long for a block face ' + o.opts[i]);
  }
  if (!o.why || o.why.length < 5) err('missing explanation');
  if (/undefined|NaN|Infinity/.test(o.q + o.why + o.opts.join())) err('bad text');
}
console.log(`${n} tasks checked, ${fails} failures`);
process.exit(fails ? 1 : 0);
