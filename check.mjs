// Run "node check.mjs" before every push. It fails if a card would look broken in the app.
import {readFileSync} from 'node:fs';
const bad = [];
const need = (ok, where, what) => { if (!ok) bad.push(where + ': ' + what); };
const text = (s) => typeof s === 'string' && s.trim().length > 0;
const plain = (s) => String(s).replace(/\$[^$]+\$/g, 'xxxxx');
const known = ['shorts','history','geography','geoit','ai','news','maths','music','movies','books','languages','trends','art','lyrics'];
const sports = ['football','basketball','mma'];

const {updated, topics, cards} = JSON.parse(readFileSync('cards.json', 'utf8'));
need(/^\d{4}-\d\d-\d\d$/.test(updated), 'cards.json', 'updated must be a date like 2026-12-27');
const ids = new Set();
function check(c, allowed) {
  const w = c.id || JSON.stringify(c).slice(0, 40);
  need(/^[a-z0-9-]{3,60}$/.test(c.id || ''), w, 'id: 3-60 small letters, digits and hyphens');
  need(!ids.has(c.id), w, 'id is used twice'); ids.add(c.id);
  need(allowed(c.t), w, 'unknown topic ' + c.t);
  need(text(c.title) && plain(c.title).length <= 75, w, 'title: 1-75 characters');
  need(Array.isArray(c.body) && c.body.length >= 1 && c.body.length <= 3 && c.body.every(text), w, 'body: 1-3 paragraphs');
  need(plain((c.body || []).join(' ')).length <= 420, w, 'body is longer than 420 characters');
  need(!!c.big !== !!c.math, w, 'needs either big or math');
  if (c.big) { need(c.big.length <= 18, w, 'big: at most 18 characters'); need(text(c.note) && c.note.length <= 45, w, 'note: 1-45 characters'); }
  need(!c.ground || ['ochre','wool','chalk'].includes(c.ground), w, 'ground: ochre, wool or chalk');
  if (c.q) need(c.q.length === 3 && Number.isInteger(c.a) && c.a >= 0 && c.a <= 2 && text(c.why), w, 'a question needs 3 answers, a (0-2) and why');
  if (['geoit','ai','news','trends',...sports].includes(c.t)) need(c.src && c.date, w, 'news-like cards need src and date');
  need(!c.kick || (text(c.kick) && c.kick.length <= 40), w, 'kick: at most 40 characters');
  if (c.src) need(text(c.src[0]) && /^https:\/\//.test(c.src[1] || ''), w, 'src: [name, https address]');
  need(!/[\u2013\u2014\u00b7]/.test(JSON.stringify(c)), w, 'use a plain hyphen, no long dashes or middle dots');
}
for (const c of cards) check(c, (t) => known.includes(t) || text(topics?.[t]));
const s = JSON.parse(readFileSync('shorts.json', 'utf8'));
const seen = new Set();
for (const [id, title, channel] of s.shorts) {
  need(/^[A-Za-z0-9_-]{11}$/.test(id), 'short ' + id, 'not a video id');
  need(!seen.has(id), 'short ' + id, 'is listed twice'); seen.add(id);
  need(text(title) && s.channels.some((c) => c.name === channel), 'short ' + id, 'needs a title and a listed channel');
}
const sp = JSON.parse(readFileSync('sports.json', 'utf8'));
need(/^\d{4}-\d\d-\d\d$/.test(sp.updated), 'sports.json', 'updated must be a date');
for (const c of sp.cards) check(c, (t) => sports.includes(t));
for (const c of sp.channels) need(/^UC[A-Za-z0-9_-]{22}$/.test(c.id) && text(c.name) && sports.includes(c.t) && c.w >= 1 && c.w <= 3, 'channel ' + c.name, 'needs id, name, t and w (1-3)');
for (const [id, title, channel] of sp.clips) need(/^[A-Za-z0-9_-]{11}$/.test(id) && text(title) && sp.channels.some((c) => c.name === channel), 'clip ' + id, 'needs a title and a listed channel');
const bites = JSON.parse(readFileSync('bites.json', 'utf8'));
need(/^\d{4}-\d\d-\d\d$/.test(bites.updated), 'bites.json', 'updated must be a date');
for (const c of bites.cards) check(c, (t) => known.includes(t));
const culture = JSON.parse(readFileSync('culture.json', 'utf8'));
need(/^\d{4}-\d\d-\d\d$/.test(culture.updated), 'culture.json', 'updated must be a date');
for (const c of culture.cards) {
  check(c, (t) => ['movies','books','music','art','lyrics'].includes(t));
  need(c.src && c.date, c.id, 'culture cards need src and date');
  need(c.t !== 'art' || text(c.pic), c.id, 'an art card needs pic, the title of its English Wikipedia page');
  need(!c.clip || (/^[A-Za-z0-9_-]{11}$/.test(c.clip[0]) && text(c.clip[1])), c.id, 'clip: [YouTube id, title]');
  // Songs are protected. A card quotes a title or a phrase of a few words, never a line or a verse.
  if (c.t === 'lyrics') need(c.big.split(/\s+/).length <= 6 && c.note.split(/\s+/).length <= 8, c.id, 'quote only a short phrase');
}
if (bad.length) { console.error(bad.join('\n')); process.exit(1); }
console.log(`ok: ${cards.length} cards, ${s.shorts.length} Shorts, ${sp.cards.length} sports cards, ${bites.cards.length} bites, ${culture.cards.length} culture cards`);
