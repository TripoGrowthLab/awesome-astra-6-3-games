import assert from 'node:assert/strict'
import test from 'node:test'
import {catalog, launch} from './catalog.mjs'
import {gameTitle} from './titles.mjs'
import {languages} from './words.mjs'

const game = {
  id:1, slug:'first-game', title:'Example', author:'artist', sourceUrl:'https://x.com/artist/status/1234567',
  status:'published', model:{active:true,slug:'gpt-6-3-astra'}, kind:{slug:'games'},
  video:{mimeType:'video/mp4',filename:'clip.mp4'},videoChecked:true, playable:true,desktop:'playable',
  playUrl:'https://game.example.org/play?utm_medium=x&level=2',sourceDate:'2026-12-13'
}
test('only public playable browser games for Astra',()=>{
  assert.equal(catalog([game]).length,1)
  for(const change of [{status:'draft'},{playable:false},{desktop:'unknown'},{model:{active:true,slug:'other'}},
    {kind:{slug:'interactive-3d'}},{videoChecked:false},{video:null},{sourceUrl:'javascript:bad'},{playUrl:''}]) {
    assert.equal(catalog([{...game,...change}]).length,0)
  }
})
test('prefer the newest submission for each destination, preserving game state',()=>{
  const rows=catalog([game,{...game,id:2,playUrl:'https://game.example.org/play?level=2'}])
  assert.deepEqual(rows.map(x=>x.id),[2])
  assert.equal(launch('https://play.example.org/#game=one'),'https://play.example.org/#game=one')
})
test('exclude downloads, social links and non-public hosts',()=>{
  for(const u of ['http://example.org','https://youtube.com/a','https://site.org/g.exe','https://127.0.0.1',
    'https://u:p@site.com','javascript:alert(1)','https://github.com/a/b','https://t.co/a','https://site.org/?token=x']) {
    assert.equal(launch(u),undefined)
  }
})
test('map all Growth languages to existing website paths',()=>{
  assert.equal(new Set(languages.map(t=>t.file)).size,15)
  assert.deepEqual(languages.map(t=>t.prefix),['','/zh','/zh-Hant','/ja','/ko','/es','/pt','/de','/fr','/it','/ru','','/tr','/uk','/vi'])
})
test('every edition has localized spotlight captions and a game count',()=>{
  for (const t of languages) {
    assert.match(t.count(91), /91/)
    for(const id of [490,875,1155]) assert.ok(t.captions[id])
  }
})
test('genre signals describe play, not rendering technology',()=>{
  const classify = brief => catalog([{ ...game, brief }])[0].genre
  assert.equal(classify('Octopus game with ray tracing'), 'arcade')
  assert.equal(classify('Action game with tank driving'), 'action')
  assert.equal(classify('Kart racing'), 'racing')
})
test('editorial names only fill untranslated slots for the exact game',()=>{
  const source = {id:1191, localTitle:{en:'FROSTLINE'}}
  assert.equal(gameTitle(source,'zh-CN'),'FROSTLINE · 高山单板滑雪')
  assert.equal(gameTitle({...source,localTitle:{en:'FROSTLINE','zh-CN':'雪线'}},'zh-CN'),'雪线')
  assert.equal(gameTitle({id:1191, title:'New title'},'zh-CN'),'New title')
  assert.equal(gameTitle({...source,id:10000},'zh-CN'),'FROSTLINE')
})
