// Editorial titles for gaps in the gallery. Never overwrite a translation from the creator or CMS.
const entries = [
  [1410, 'GODWAKE · The Lost Night', {
    'zh-CN':'GODWAKE · 失落之夜', 'zh-TW':'GODWAKE · 失落之夜',
    ko:'GODWAKE · 잃어버린 밤', es:'GODWAKE · La noche perdida', fr:'GODWAKE · La nuit perdue',
    it:'GODWAKE · La notte perduta', ru:'GODWAKE · Потерянная ночь', ar:'GODWAKE · الليلة الضائعة',
    tr:'GODWAKE · Kayıp Gece', uk:'GODWAKE · Загублена ніч', vi:'GODWAKE · Đêm thất lạc'
  }],
  [1278, 'Riffraff Regatta', {
    'zh-TW':'四人帆船賽', ja:'4人でヨットレース', ko:'4인 요트 레이스', es:'Regata para cuatro',
    'pt-BR':'Regata para quatro', de:'Segelregatta zu viert', fr:'Régate à quatre', it:'Regata in quattro',
    ru:'Регата на четверых', ar:'سباق شراعي لأربعة لاعبين', tr:'Dört kişilik yelken yarışı',
    uk:'Регата на чотирьох', vi:'Đua thuyền buồm bốn người'
  }, 'Riffraff Regatta'],
  [1186, 'Face Value', {
    'zh-CN':'银币寻宝', 'zh-TW':'銀幣尋寶', ja:'銀貨探し', ko:'은화 찾기',
    es:'En busca de monedas de plata', 'pt-BR':'Caça às moedas de prata', de:'Silbermünzen suchen',
    fr:'Chasse aux pièces en argent', it:'Caccia alle monete d’argento', ru:'Охота за серебряными монетами',
    ar:'البحث عن العملات الفضية', tr:'Gümüş para avı', uk:'Пошук срібних монет', vi:'Săn đồng xu bạc'
  }, 'Face Value'],
  [1191, 'FROSTLINE', {
    'zh-CN':'高山单板滑雪', 'zh-TW':'高山單板滑雪', ja:'スノーボードレース', ko:'스노보드 레이스',
    es:'Carreras de snowboard', 'pt-BR':'Corrida de snowboard', de:'Snowboardrennen',
    fr:'Course de snowboard', it:'Gara di snowboard', ru:'Гонки на сноуборде',
    ar:'سباق ألواح التزلج على الثلج', tr:'Snowboard yarışı', uk:'Перегони на сноуборді', vi:'Đua ván trượt tuyết'
  }, 'FROSTLINE'],
  [784, '3D Golf Game', {ar:'لعبة غولف ثلاثية الأبعاد'}],
  [719, 'Browser 3D Driver', {
    'zh-CN':'网页版 3D 驾驶', 'zh-TW':'網頁版 3D 駕駛', ja:'ブラウザで3Dドライブ', ko:'브라우저 3D 드라이빙',
    es:'Conducción 3D en el navegador', 'pt-BR':'Direção 3D no navegador', de:'3D-Fahrsimulator im Browser',
    fr:'Conduite 3D sur navigateur', it:'Guida 3D nel browser', ru:'Вождение в 3D в браузере',
    ar:'قيادة ثلاثية الأبعاد في المتصفح', tr:'Tarayıcıda 3D sürüş', uk:'3D-водіння у браузері', vi:'Lái xe 3D trên trình duyệt'
  }],
  [717, 'F1 Browser Racing Game', {
    'zh-CN':'网页版 F1 赛车', 'zh-TW':'網頁版 F1 賽車', ja:'ブラウザでF1レース', ko:'브라우저 F1 레이싱',
    es:'Carreras de F1 en el navegador', 'pt-BR':'Corrida de F1 no navegador', de:'F1-Rennen im Browser',
    fr:'Course de F1 sur navigateur', it:'Gare di F1 nel browser', ru:'Гонки Формулы-1 в браузере',
    ar:'سباق فورمولا 1 في المتصفح', tr:'Tarayıcıda F1 yarışı', uk:'Перегони Формули-1 у браузері', vi:'Đua xe F1 trên trình duyệt'
  }],
  [469, 'Sunfall: Curse of the Nile', {
    'zh-CN':'尼罗河的诅咒', 'zh-TW':'尼羅河的詛咒', ja:'ナイルの呪い', ko:'나일강의 저주',
    es:'La maldición del Nilo', 'pt-BR':'A maldição do Nilo', de:'Der Fluch des Nils',
    fr:'La malédiction du Nil', it:'La maledizione del Nilo', ru:'Проклятие Нила',
    ar:'لعنة النيل', tr:'Nil’in Laneti', uk:'Прокляття Нілу', vi:'Lời nguyền sông Nile'
  }, 'Sunfall']
]
const editions = new Map(entries.map(([id, original, titles, brand]) => [id, {original, titles, brand}]))

export function gameTitle(game, code) {
  const translation = game.localTitle?.[code]?.trim()
  if (translation) return translation
  const original = game.localTitle?.en?.trim() || game.title
  const entry = editions.get(game.id)
  if (!entry || entry.original !== original || !entry.titles[code]) return original
  const title = entry.titles[code]
  return entry.brand ? entry.brand + ' · ' + title : title
}
