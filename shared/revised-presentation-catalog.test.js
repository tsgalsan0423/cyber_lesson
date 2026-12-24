import test from 'node:test'
import assert from 'node:assert/strict'
import {existsSync,readFileSync} from 'node:fs'
import {fileURLToPath} from 'node:url'
import {revisedPresentationCatalog} from './revised-presentation-catalog.js'
import {revisedPresentationCourses} from '../server/revised-presentation-courses.js'

const publicFile=url=>fileURLToPath(new URL('../public'+url,import.meta.url))

test('every catalog deck matches its lesson and loads only existing local files',()=>{
  assert.equal(revisedPresentationCatalog.length,16)
  for(const deck of revisedPresentationCatalog){
    const html=readFileSync(publicFile(deck.url),'utf8'),course=revisedPresentationCourses.find(c=>c.id===deck.id)
    assert.match(html,new RegExp(`<body data-lesson-id="${deck.id}">`))
    assert.equal(html.split('<section class="slide').length-1,deck.slideCount,deck.url)
    assert.ok(html.includes(course.title)&&html.includes(course.description),deck.url)
    assert.doesNotMatch(html,/<script>|<style>|\son\w+=/)
    const files=[...html.matchAll(/(?:src|href)="([^"]+)"/g)].map(m=>m[1])
    assert.ok(files.length>=8)
    for(const file of files)assert.ok(file.startsWith('/presentations/')&&existsSync(publicFile(file)),file)
    for(const id of ['cur','lesson-exam'])assert.ok(html.includes(`id="${id}"`),deck.url)
  }
})
