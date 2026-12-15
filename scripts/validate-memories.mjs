import fs from 'node:fs/promises';
const memories = JSON.parse(await fs.readFile('src/content/memories.json','utf8'));
if(memories.length!==30 || new Set(memories.map(m=>m.id)).size!==30) throw new Error('Expected 30 unique memories.');
for(const [kind,total] of [['photo',29],['exhibition-material',1]]) if(memories.filter(m=>m.kind===kind).length!==total)throw new Error(`Incorrect ${kind} count.`);
if(memories.map(m=>m.checklistNumber).sort((a,b)=>a-b).some((n,i)=>n!==i+1))throw new Error('Expected checklist numbers 1–30 exactly once.');
for(const m of memories){
 if(!m.description||!m.descriptionOriginal||!m.sourceFilename||!m.alt)throw new Error(`Missing content for ${m.id}`);
 if(/[\u3400-\u9fff]/u.test([m.title,m.description,m.location,m.alt].join(' ')))throw new Error(`Non-English display copy for ${m.id}`);
 for(const key of ['thumbnail','display'])await fs.access(`public/${m.image[key]}`);
}
console.log('Validated 30 memory records, original captions, two categories, and 60 images.');
