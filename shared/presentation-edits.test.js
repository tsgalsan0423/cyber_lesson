import test from 'node:test'
import assert from 'node:assert/strict'
import {presentationChanges} from './presentation-edits.js'
const row={title:'Хичээл',description:'Тайлбар',content_json:JSON.stringify([{title:'Онол',text:'Үндсэн текст',presentation:'keep',process:['Алхам']},{title:'Онол 2',text:'Хэвээр'}]),quiz_json:JSON.stringify([{question:'Асуулт?',options:['А','Б'],answer:0,explain:'Тайлбар'}])}
test('text edits survive reload without replacing the original course or quiz',()=>{
 const edits={'cover-title':'Шинэ хичээл','p3:0.1:t0':'Шинэ слайдын текст','s2:0.1.3:t0':'<img src=x onerror=alert(1)> & Монгол\nмөр'}
 const saved=presentationChanges(row,{edits})
 const next=presentationChanges({...row,...saved},{edits:JSON.parse(saved.content_json)[0].presentationEdits})
 assert.deepEqual(next,saved)
 assert.equal(next.quiz_json,row.quiz_json)
 assert.deepEqual(JSON.parse(next.content_json)[0],{...JSON.parse(row.content_json)[0],presentationEdits:edits})
 assert.deepEqual(JSON.parse(next.content_json)[1],JSON.parse(row.content_json)[1])
 assert.equal(next.title,'Шинэ хичээл')
})
test('invalid keys, blank titles and invalid exam answers cannot be saved',()=>{
 for(const edits of [{'<script>':'x'},{'cover-title':''},{'cover-description':'x'.repeat(601)},{'s1:0:t0':123},JSON.parse('{"__proto__":"x"}')])assert.throws(()=>presentationChanges(row,{edits}))
 assert.throws(()=>presentationChanges(row,{edits:{},quiz:[{question:'А?',options:['А','Б'],answer:3,explain:'Т'}]}))
})
test('formal exam changes persist alongside slide text and retain answer validation',()=>{
 const quiz=[{question:'Шинэ асуулт',options:['Нэг','Хоёр'],answer:1,explain:'Шинэ тайлбар'}]
 assert.deepEqual(JSON.parse(presentationChanges(row,{edits:{},quiz}).quiz_json),quiz)
})
