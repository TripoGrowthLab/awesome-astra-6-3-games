const model = 'gpt-6-3-astra'
const blocked = /(^|\.)(localhost|local|internal|lan|test|invalid|example|onion|arpa|tripo3d\.ai|tripogrowth\.space|store\.steampowered\.com|github\.com|x\.com|twitter\.com|t\.co|youtube\.com|youtu\.be|tiktok\.com|vimeo\.com)$/i

export function launch(raw) {
  if (!/^https:\/\//i.test(raw) || /[\s<>\\]/.test(raw)) return
  const u = URL.parse(raw)
  if (!u || u.username || u.password || u.port || blocked.test(u.hostname)
    || !/^(?:[a-z0-9][a-z0-9-]*\.)+[a-z]{2,}$/.test(u.hostname)
    || /\.(exe|msi|dmg|pkg|apk|zip|rar|7z|mp4|webm)($|\/)/i.test(u.pathname)) return
  for (const key of [...u.searchParams.keys()]) {
    if (/^utm_/i.test(key)) u.searchParams.delete(key)
    if (/token|secret|password|api_key|signature/i.test(key)) return
  }
  return u.href
}

// Confirmed broken destinations and a trailer-only entry. Recheck when the link changes.
const skip = new Set(['unlucky-25.marlonnik.chatgpt.site/', 'rick-and-morty-game-ten.vercel.app/', 'versezero.com/games/what_the_forge'])
export function catalog(docs) {
  const seen = new Set()
  const games = []
  for (const x of docs.toSorted((a,b) => b.id - a.id)) {
    if (x.status !== 'published' || !x.model?.active || x.model.slug !== model || x.kind?.slug !== 'games'
      || x.playable !== true || !x.videoChecked || x.desktop !== 'playable'
      || !/^video\/(mp4|webm)$/.test(x.video?.mimeType) || !/^[\w-]+\.(mp4|webm)$/i.test(x.video?.filename)
      || !/^[a-z0-9-]{2,180}$/.test(x.slug) || !x.author || !x.localTitle?.en && !x.title
      || !/^https:\/\/x\.com\/\w+\/status\/\d+$/.test(x.sourceUrl)) continue
    const url = launch(x.playUrl)
    if (!url || skip.has(url.replace('https://','')) || seen.has(url)) continue
    seen.add(url)
    games.push({ ...x, url, genre: genre(x) })
  }
  return games.sort((a,b) => b.sourceDate.localeCompare(a.sourceDate) || b.id-a.id)
}

function genre(x) {
  const s = [x.title, x.brief].join(' ').toLowerCase()
  if (/horror|werewolf|haunted/.test(s)) return 'horror'
  if (/\b(shooter|gunship|fight|boss battle|combat|action game|ninja|rampage|whale hunter|battlefield|mecha game)/.test(s)) return 'action'
  if (/\b(racing|driving|driver|kart|truck|rally|drift)/.test(s)) return 'racing'
  if (/basketball|snowboard|cycling|golf|football|soccer|tennis|baseball|skating/.test(s)) return 'sports'
  if (/adventure|explor|rpg|story|open.world|habitat|city walk|city game|flight|flying|diving|simulat|yacht/.test(s)) return 'worlds'
  return 'arcade'
}

export async function readCMS() {
  const key = process.env.CMS_API_KEY || process.env.TRIPO_GROWTH_CMS_API_KEY
  if (!key) throw Error('CMS_API_KEY required')
  const query = new URLSearchParams({locale:'all', depth:'1', limit:'50', sort:'id'})
  for (const [k,v] of Object.entries({'model.slug':model,'kind.slug':'games',status:'published',playable:true,videoChecked:true,'model.active':true})) {
    query.set('where[' + k + '][equals]', v)
  }
  for (const k of 'slug title localTitle model kind author sourceUrl sourceDate status videoChecked video playable desktop poster playUrl brief'.split(' ')) query.set('select[' + k + ']', 'true')
  for (const [k,v] of Object.entries({'ai-models':['active','slug'],'3d-ai-slop-categories':['slug'],media:['filename','mimeType']})) {
    for (const f of v) query.set('populate['+k+']['+f+']','true')
  }
  const docs = []
  let total
  for (let page=1; page<=200; page++) {
    query.set('page', page)
    const response = await fetch('https://cms.tripogrowth.space/api/3d-ai-slop?' + query, {
      redirect:'error', signal:AbortSignal.timeout(30000), headers:{Authorization:'users API-Key '+key}
    })
    if (!response.ok) throw Error('CMS returned HTTP '+response.status)
    const data = await response.json()
    total ??= data.totalDocs
    if (data.totalDocs !== total || data.page !== page || !data.docs?.length) throw Error('Unstable CMS pagination')
    docs.push(...data.docs)
    if (!data.hasNextPage) break
  }
  if (docs.length !== total || new Set(docs.map(x=>x.id)).size !== total) throw Error('Incomplete CMS snapshot')
  return docs
}
