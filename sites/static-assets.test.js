import test from 'node:test'
import assert from 'node:assert/strict'
import worker from '../dist/server/index.js'

const fetchAsset=(path,headers={},method='GET')=>worker.fetch(new Request('https://example.test'+path,{method,headers}),{}, {})
test('assets preserve exact content regardless of requested encoding',async()=>{
  const html=await (await fetchAsset('/')).text()
  const path=html.match(/src="([^"]+\.js)"/)[1]
  const raw=await fetchAsset(path),bytes=Buffer.from(await raw.arrayBuffer())
  const zipped=await fetchAsset(path,{'accept-encoding':'br, gzip'})
  const compressed=Buffer.from(await zipped.arrayBuffer())
  assert.equal(zipped.headers.get('content-encoding'),null)
  assert.deepEqual(compressed,bytes)
  assert.equal((await fetchAsset(path,{'accept-encoding':'gzip;q=0'})).headers.get('content-encoding'),null)
  const range=await fetchAsset(path,{'accept-encoding':'gzip',range:'bytes=0-9'})
  assert.equal(range.status,206)
  assert.deepEqual(Buffer.from(await range.arrayBuffer()),bytes.subarray(0,10))
  assert.equal(range.headers.get('content-encoding'),null)
  const head=await fetchAsset(path,{'accept-encoding':'gzip'},'HEAD')
  assert.equal((await head.arrayBuffer()).byteLength,0)
  assert.equal(Number(head.headers.get('content-length')),compressed.length)
})


test('intro deck and its scripts load with a narrowly scoped same-origin frame policy',async()=>{
  const page=await fetchAsset('/presentations/cyber-intro-v1.html')
  assert.equal(page.status,200)
  assert.match(page.headers.get('content-type'),/text\/html/)
  assert.equal(page.headers.get('x-frame-options'),'SAMEORIGIN')
  assert.match(page.headers.get('content-security-policy'),/frame-ancestors 'self'/)
  assert.match(page.headers.get('content-security-policy'),/font-src data:/)
  assert.doesNotMatch(page.headers.get('content-security-policy'),/script-src[^;]*unsafe-inline/)
  const html=await page.text()
  const scripts=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1])
  assert.equal(scripts.length,4)
  for(const path of scripts){
    const script=await fetchAsset(path)
    assert.equal(script.status,200)
    assert.match(script.headers.get('content-type'),/javascript/)
    assert.ok((await script.text()).length>100)
  }
  const app=await fetchAsset('/')
  assert.equal(app.headers.get('x-frame-options'),'DENY')
  assert.match(app.headers.get('content-security-policy'),/frame-ancestors 'none'/)
})
