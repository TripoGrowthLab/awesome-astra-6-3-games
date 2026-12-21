// CMS code | public language | intro | collection | latest | play | preview | creator | genres | footer
const rows = `
en|English|Pick a game. Open the creator’s build or watch a run on Tripo.|Explore the Astra gallery|Just added|Play|Watch|Creator|Racing|Action|Sports|Adventure & flight|Horror|Arcade & more|Updated daily from Tripo’s playable games. Try desktop first. Some titles use English.|Report a broken link
zh-CN|简体中文|挑一款直接玩，或者先去 Tripo 看看别人怎么玩。|逛逛 Astra 游戏馆|最近上架|试玩|看演示|作者|竞速驾驶|动作格斗|体育运动|探索与飞行|惊悚求生|街机与其他|每天从 Tripo 同步可玩游戏，建议用电脑体验。部分游戏保留英文名。|反馈失效链接
zh-TW|繁體中文|挑一款直接玩，或先到 Tripo 看看實際玩法。|逛逛 Astra 遊戲館|最新上架|試玩|看示範|作者|競速駕駛|動作格鬥|運動|探索與飛行|恐怖生存|街機與其他|每天從 Tripo 同步可玩遊戲，建議用電腦體驗。部分遊戲保留英文名稱。|回報失效連結
ja|日本語|作者のゲームを遊ぶか、まずは Tripo でプレイ動画を見てみよう。|Astra ギャラリーを見る|新着|遊ぶ|動画|作者|レース|アクション|スポーツ|冒険と飛行|ホラー|アーケードほか|Tripo から毎日更新。パソコンでのプレイをおすすめします。一部のタイトルは英語です。|リンク切れを報告
ko|한국어|제작자의 게임을 바로 플레이하거나 Tripo에서 플레이 영상을 먼저 보세요.|Astra 갤러리 둘러보기|새 게임|플레이|영상|제작자|레이싱|액션|스포츠|모험과 비행|공포|아케이드 등|Tripo에서 매일 업데이트합니다. PC 사용을 권장하며 일부 제목은 영어로 표시됩니다.|링크 오류 신고
es|Español|Juega en la web del creador o mira una partida en Tripo.|Explora la galería de Astra|Recién añadidos|Jugar|Ver vídeo|Autor|Carreras|Acción|Deportes|Aventura y vuelo|Terror|Arcade y más|Actualización diaria desde Tripo. Recomendamos jugar en ordenador. Algunos títulos están en inglés.|Avisar de un enlace roto
pt-BR|Português|Jogue no site do criador ou assista a uma partida no Tripo.|Explorar a galeria Astra|Novidades|Jogar|Ver vídeo|Criador|Corrida|Ação|Esportes|Aventura e voo|Terror|Arcade e mais|Atualização diária do Tripo. Prefira jogar no computador. Alguns títulos estão em inglês.|Informar link quebrado
de|Deutsch|Spiel direkt beim Entwickler oder sieh dir zuerst das Gameplay auf Tripo an.|Zur Astra-Galerie|Neu dabei|Spielen|Video|Von|Rennen|Action|Sport|Abenteuer und Flug|Horror|Arcade und mehr|Täglich aus Tripo aktualisiert. Am besten am Computer spielen. Einige Titel sind auf Englisch.|Defekten Link melden
fr|Français|Lancez le jeu sur le site de son auteur ou regardez une partie sur Tripo.|Voir la galerie Astra|Nouveautés|Jouer|Vidéo|Auteur|Course|Action|Sport|Aventure et vol|Horreur|Arcade et autres|Mise à jour quotidienne depuis Tripo. Jouez de préférence sur ordinateur. Certains titres sont en anglais.|Signaler un lien cassé
it|Italiano|Gioca sul sito dell’autore o guarda una partita su Tripo.|Esplora la galleria Astra|Novità|Gioca|Video|Autore|Corse|Azione|Sport|Avventura e volo|Horror|Arcade e altro|Aggiornamento quotidiano da Tripo. Si consiglia il computer. Alcuni titoli sono in inglese.|Segnala un link non funzionante
ru|Русский|Откройте игру на сайте автора или сначала посмотрите запись на Tripo.|В галерею Astra|Новинки|Играть|Видео|Автор|Гонки|Экшен|Спорт|Приключения и полёты|Ужасы|Аркады и другое|Ежедневное обновление из Tripo. Лучше играть на компьютере. Часть названий на английском.|Сообщить о нерабочей ссылке
ar|العربية|العب على موقع المطوّر أو شاهد تجربة اللعب على Tripo أولًا.|تصفّح معرض Astra|أضيفت مؤخرًا|العب|شاهد|المطوّر|سباقات|أكشن|رياضة|مغامرات وطيران|رعب|أركيد والمزيد|تحديث يومي من Tripo. يُفضّل اللعب على الكمبيوتر. بعض العناوين وصفحات Tripo باللغة الإنجليزية.|الإبلاغ عن رابط معطّل
tr|Türkçe|Geliştiricinin sitesinde oyna veya önce Tripo’da oynanış videosunu izle.|Astra galerisine göz at|Yeni eklenenler|Oyna|İzle|Yapımcı|Yarış|Aksiyon|Spor|Macera ve uçuş|Korku|Arcade ve diğerleri|Tripo’dan her gün güncellenir. Bilgisayarda oynamanızı öneririz. Bazı başlıklar İngilizcedir.|Bozuk bağlantıyı bildir
uk|Українська|Грайте на сайті автора або спершу перегляньте запис гри на Tripo.|До галереї Astra|Новинки|Грати|Відео|Автор|Перегони|Екшн|Спорт|Пригоди та польоти|Жахи|Аркади та інше|Щоденне оновлення з Tripo. Радимо грати на комп’ютері. Деякі назви подано англійською.|Повідомити про несправне посилання
vi|Tiếng Việt|Chơi ngay trên trang của tác giả hoặc xem trước cách chơi trên Tripo.|Khám phá thư viện Astra|Mới thêm|Chơi|Xem|Tác giả|Đua xe|Hành động|Thể thao|Phiêu lưu và bay|Kinh dị|Arcade và khác|Cập nhật hằng ngày từ Tripo. Nên chơi trên máy tính. Một số tên trò chơi bằng tiếng Anh.|Báo liên kết hỏng
`
export const languages = rows.trim().split('\n').map(row => {
  const [code,name,intro,explore,latest,play,watch,creator,racing,action,sports,worlds,horror,arcade,note,report] = row.split('|')
  if (!report) throw Error('Missing translation '+code)
  const site = ({'zh-CN':'zh','zh-TW':'zh-Hant','pt-BR':'pt',en:'',ar:''})[code] ?? code
  return {code,name,intro,explore,latest,play,watch,creator,genres:{racing,action,sports,worlds,horror,arcade},note,report,
    file:code==='en'?'README.md':'docs/'+code+'.md',prefix:site?'/'+site:''}
})

// Copy for the opening shelf only. A replacement game falls back to its own title.
const spotlight = `
en|games|Drive 24 km to the coast|Dive into Jules Verne’s world|Challenge a friend to 1v1
zh-CN|款游戏|从山巅一路开到海边，全程 24 公里|潜入凡尔纳笔下的海底世界|约个朋友，来场篮球单挑
zh-TW|款遊戲|從山頂開到海邊，全程 24 公里|潛入凡爾納筆下的海底世界|找朋友來場籃球單挑
ja|作品|海まで24kmを駆け抜けよう|ヴェルヌの海底世界へ|友達とバスケで1対1
ko|개 게임|해안까지 24km 달리기|쥘 베른의 바닷속 탐험|친구와 1대1 농구
es|juegos|Conduce 24 km hasta la costa|Explora el mar de Julio Verne|Reta a un amigo a un 1 contra 1
pt-BR|jogos|Dirija 24 km até o litoral|Mergulhe no mar de Júlio Verne|Chame um amigo para um x1
de|Spiele|Fahre 24 km bis zur Küste|Tauch ab mit Jules Verne|Fordere Freunde zum 1:1 heraus
fr|jeux|Roulez 24 km jusqu’à la côte|Plongez avec Jules Verne|Défiez un ami en un contre un
it|giochi|Guida per 24 km fino al mare|Immergiti con Jules Verne|Sfida un amico a basket
ru|игр|Проедьте 24 км до моря|Погрузитесь в мир Жюля Верна|Сыграйте с другом один на один
ar|لعبة|قد السيارة ٢٤ كم إلى الساحل|اغص في عالم جول فيرن|تحدّ صديقًا في كرة السلة
tr|oyun|Sahile kadar 24 km sür|Jules Verne’in denizine dal|Arkadaşınla teke tek oyna
uk|ігор|Проїдьте 24 км до моря|Пірніть у світ Жуля Верна|Зіграйте з другом сам на сам
vi|trò chơi|Lái xe 24 km ra biển|Lặn vào thế giới của Jules Verne|Đấu bóng rổ 1 chọi 1 với bạn
`
for (const line of spotlight.trim().split('\n')) {
  const [code, unit, drive, dive, duel] = line.split('|')
  const t = languages.find(t=>t.code===code)
  t.count = n => code === 'ru' || code === 'uk' ? '🎮 × '+n : n + (/^(zh|ja|ko)/.test(code)?'':' ') + unit
  t.captions = {490:drive,875:dive,1155:duel}
}
