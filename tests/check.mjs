import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const examples = JSON.parse(script.match(/const examples = (\[[\s\S]*?\n\]);/)[1]);
const tables = vm.runInNewContext(script.match(/const tables = (\{[\s\S]*?\n\});/)[0] + 'tables');
const cases = ['Nominativ', 'Akkusativ', 'Dativ', 'Genitiv'];
const genders = ['m','f','n','pl'];
const prompts = new Set(), completed = new Set(), cells = new Map();
const normalize = s => s.normalize('NFC').toLowerCase().replace(/[^\p{L}]/gu,'');
for (const [c,t,g,text,hint] of examples) {
  const i = cases.indexOf(c), j = genders.indexOf(g);
  assert(i >= 0 && j >= 0 && ['Weak','Mixed','Strong'].includes(t), text);
  assert(hint && text.split('[]').length === 2 && /\p{L}\[\] \p{Lu}/u.test(text), text);
  const ending = tables[t][i].split(' ')[j];
  const weak = i === 0 && j < 3 || i === 1 && [1,2].includes(j) ? 'e' : 'en';
  const strong = [['er','e','es','e'],['en','e','es','e'],['em','er','em','en'],['en','er','en','er']][i][j];
  assert.equal(ending, t === 'Strong' || (t === 'Mixed' && i < 2 && j < 3) ? strong : weak);
  const answer = text.replace('[]',ending);
  assert(!prompts.has(normalize(text)),text);
  assert(!completed.has(normalize(answer)),answer);
  prompts.add(normalize(text));
  completed.add(normalize(answer));
  const key = [c,t,g].join('/');
  cells.set(key,(cells.get(key) || 0)+1);
}
assert.equal(cells.size,48);
assert(examples.length >= 1000);
console.log(completed.size,'unique sentences across',cells.size,'forms.',Math.min(...cells.values()),'to',Math.max(...cells.values()),'examples per form.');
