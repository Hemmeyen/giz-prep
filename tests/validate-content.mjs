import assert from 'node:assert/strict';
import fs from 'node:fs';
const c=JSON.parse(fs.readFileSync(new URL('../assets/content.json',import.meta.url),'utf8'));
const js=fs.readFileSync(new URL('../assets/content.js',import.meta.url),'utf8');
assert.deepEqual(JSON.parse(js.replace(/^window\.PREP_CONTENT = /,'').replace(/;\s*$/,'')),c);
assert.equal(c.exams.length,3);assert.equal(c.courses.length,8);assert.equal(c.flashcards.length,25);assert.equal(c.quizzes.length,24);assert.equal(c.exams.flatMap(e=>e.questions).length,21);
const ids=new Set(c.sources.map(s=>s.id));assert.equal(ids.size,c.sources.length);
for(const e of c.exams){assert.equal(e.questions.reduce((n,q)=>n+q.points,0),100);assert.equal(e.questions.reduce((n,q)=>n+q.minutes,0),e.duration);for(const q of e.questions){assert.equal(q.rubric.reduce((n,r)=>n+r.points,0),q.points,q.id);assert.ok(q.answer&&q.prompt);for(const s of q.refs)assert.ok(ids.has(s));}}
for(const course of c.courses)for(const s of course.refs)assert.ok(ids.has(s));
for(const q of c.quizzes)assert.ok(q.correct>=0&&q.correct<q.options.length&&q.explanation);
for(const group of [c.exams,c.exams.flatMap(e=>e.questions),c.courses,c.flashcards,c.quizzes])assert.equal(new Set(group.map(x=>x.id)).size,group.length);
console.log('OK — 3 examens, 300 points, 540 minutes, 21 corrigés, 8 cours, 25 cartes, 24 QCM, références et barèmes cohérents.');
