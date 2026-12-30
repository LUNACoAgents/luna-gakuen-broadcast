/* LUNA Academy — built-in translations. No translation network calls.
   BASE maps normalized Japanese text to message keys. Keep rows in language menu order after ja. */
(() => {
'use strict';
const site = document.currentScript.dataset.campus;
const locales = [['ja','日本語','JA'],['en','English','EN'],['zh-Hans','简体中文','简'],['zh-Hant','繁體中文（台灣）','繁'],['ko','한국어','KO'],['es','Español','ES'],['fr','Français','FR'],['pt-BR','Português (Brasil)','PT'],['id','Bahasa Indonesia','ID'],['de','Deutsch','DE'],['th','ไทย','TH']];
const BASE = {
"LUNA学園":"2",
"LUNA学園 公式サイト":"0",
"LUNA学園 ホーム":"3",
"学園":"6",
"メインナビゲーション":"8",
"作品・部活動":"9",
"学園について":"10",
"登場人物":"11",
"物語の舞台":"12",
"お知らせ":"13",
"メニューを開く":"15",
"学園のひみつ":"16",
"緑に囲まれたLUNA学園の校舎":"17",
"ようこそ、":"19",
"LUNA学園へ。":"20",
"何気ない日常、友情、成長、":"21",
"そして誰にも言えない秘密——。":"22",
"漫画・音楽・映像で紡ぐ、LUNA学園の物語。":"23",
"何気ない日常、友情、成長、そして誰にも言えない秘密——。オリジナル漫画・音楽・アニメーション・映像作品を通して、LUNA学園の世界をお届けします。":"1",
"作品を見る":"24",
"放送部を開設しました。":"29",
"部活動":"30",
"気になる作品から、LUNA学園の世界へ。":"32",
"投資部":"34",
"ルナと仲間たちの投資漫画と、市場の動きをまとめた「ルナとしおりの市況メモ」。":"35",
"漫画を読む":"36",
"市況メモを見る":"37",
"放送部":"39",
"オリジナル音楽、アニメーション、映像作品。学園のさまざまな物語をYouTubeでお届けします。":"40",
"放送室に入る":"41",
"YouTubeを見る":"42",
"LUNA学園について":"44",
"個性豊かな生徒たちが、それぞれの夢や想いを紡いでいく場所。LUNA学園は、そんな架空の学園を舞台にしたオリジナル作品の世界です。":"45",
"笑顔になったり、ちょっぴり切なくなったり。漫画・音楽・アニメーションを通して、あなたの心に残る物語を届けられますように。":"46",
"投資部の仲間たちを紹介します。":"48",
"月城ルナ":"49",
"白石栞":"51",
"天宮ミライ":"53",
"好奇心いっぱい。ゼロから投資を学んでいく物語の主人公。":"50",
"冷静で優しい分析担当。会社を見る目と、仲間を思う気持ち。":"52",
"新しいものが大好き。明るく元気に、みんなを巻き込んでいく。":"54",
"投資部のキャラクター紹介を見る":"55",
"ルナたちが過ごす学園の風景。":"57",
"画像をタップすると、大きく見ることができます。":"58",
"校門":"61",
"中庭":"64",
"図書室":"67",
"音楽室":"70",
"カフェテリア":"73",
"展望テラス":"76",
"桜に囲まれたLUNA学園の校門":"59",
"桜の木とベンチがある中庭":"62",
"2階建てで中央に階段がある図書室":"65",
"グランドピアノのある音楽室":"68",
"大きな窓のあるカフェテリア":"71",
"夕焼けの町を見わたす展望テラス":"74",
"放課後の投資部室":"78",
"ルナたちの物語が始まる場所。":"79",
"窓から桜が見える投資部の部室":"80",
"身近なお店や会社をきっかけに、ルナたちは少しずつ投資を学んでいきます。仲間と過ごす、何気ない放課後もこの物語の大切な一部です。":"81",
"投資部の漫画を読む":"82",
"学園からのお知らせ":"84",
"作品やサイトの更新情報":"85",
"LUNA学園に放送部を開設しました。オリジナル音楽・アニメーション・映像作品を、公式YouTubeチャンネルを通してお届けします。あわせて学園公式サイトをリニューアルし、漫画・市況メモ・音楽・映像など、LUNA学園の作品を楽しめる総合サイトになりました。":"87",
"部活動紹介へ":"88",
"部活動紹介に「投資部」をのせました":"90",
"部活動紹介のページに、投資部の活動をのせました。部員の紹介は、これから少しずつ公開していきます。":"91",
"合言葉を知っている方はこちらから。":"93",
"合言葉":"94",
"合言葉をひらがなで":"95",
"ひらく":"96",
"今日も、LUNA学園で。":"97",
"漫画も音楽も映像も。物語の続きを、あなたと。":"98",
"作品・部活動を見る":"99",
"フッターナビゲーション":"100",
"LUNA学園はオリジナル漫画・音楽・映像作品の架空の学園です。実在の学校・団体とは関係ありません。画像・文章の無断転載、AIの学習への利用はご遠慮ください。":"103",
"写真を大きく表示":"104",
"閉じる":"105",
"放課後の放送室 ｜ LUNA学園 放送部":"107",
"こちら、LUNA学園放送部です。ルナたちの歌と、放課後の小さな物語をお届けします。":"108",
"放送アーカイブに移動":"109",
"LUNA学園 放送部 トップへ":"110",
"メインメニュー":"112",
"放送室":"113",
"放送アーカイブ":"114",
"放送台本":"115",
"学園トップ":"116",
"LUNA学園 公式YouTubeチャンネルを開く":"117",
"放課後の放送室。うさぎのぬいぐるみをそばに置いて、ヘッドホンを片手で押さえながらマイクに向かう月城ルナ。":"118",
"チャイムが鳴ったら、":"120",
"もう少しだけ、ここにいて。":"121",
"こちら、LUNA学園放送部です。":"122",
"雪の校庭の本編をYouTubeで見る":"123",
"雪の校庭 本編を見る":"124",
"雪の校庭の予告をYouTubeで見る":"125",
"予告を見る":"126",
"雪の校庭と赤いリボンを持つルナ":"128",
"音楽・MV":"131",
"雪の校庭":"132",
"机の隅の手紙と、指に結んだ赤いリボン。":"133",
"月城ルナが歌う、冬の放課後の物語。":"134",
"本編を見る":"135",
"放送台本をひらく":"136",
"ルナが投資部に入る日をYouTubeで見る":"137",
"桜が舞う廊下で投資部の札を見上げるルナ":"138",
"学園ショート":"140",
"ルナが投資部に入る日":"141",
"入部届をぎゅっと握って、深呼吸。":"142",
"扉の向こうで、どんな出会いが待ってる？":"143",
"漫画で第0話を読む":"144",
"放送台本を選ぶ":"146",
"雪の校庭の放送台本":"147",
"No. 02 雪の校庭":"148",
"読み手 月城ルナ":"149",
"（チャイムのあと、一拍おいて）":"150",
"ねえ、窓の外、見てみて。":"151",
"校庭に、雪が積もり始めたよ。":"152",
"手紙には書けたのに、":"153",
"顔を見ると言えなかったこと。":"154",
"今日はね、":"155",
"歌にしてみました。":"156",
"予告をYouTubeで見る":"157",
"ルナが投資部に入る日の放送台本":"158",
"No. 01 投資部":"159",
"（小さく深呼吸）":"160",
"「入部したいです」って、":"161",
"廊下で何回も練習したの。":"162",
"なのに、いざ扉の前に立ったら、":"163",
"最初のひと言が出てこなくて。":"164",
"代わりに、":"165",
"こん、こん。":"166",
"この放送をYouTubeで見る":"167",
"学園のリンク":"168",
"公式YouTube":"169",
"第14話「未来にわくわく」":"title14",
"メニューを閉じる":"105",
"ようこそ、学園のひみつへ。":"16",
"合言葉を入れてね。":"95",
"たしかめています…":"wait",
"何回もまちがえたので、15分たってからもう一度ためしてね。":"limit",
"学園のひみつは、ただいま準備中です。":"soon",
"合言葉がちがうみたいです。もう一度ためしてね。":"wrong",
"うまくつながりませんでした。少したってからもう一度ためしてね。":"retry",
"春が来ても":"spring",
"この画面では鳴らせません":"audio",
"ぜんぶ":"all",
"その言葉は、まだノートにないみたい……。べつの言葉でさがしてみてね。":"empty",
"しらべたところ":"source",
"第1章 第000話":"e0",
"第1章 第001話":"e1",
"第1章 第002話":"e2",
"第1章 第003話":"e3",
"第1章 第004話":"e4",
"第1章 第005話":"e5",
"第1章 第006話":"e6",
"第1章 第007話":"e7",
"第1章 第008話":"e8",
"第1章 第009話":"e9",
"第1章 第010話":"e10",
"第1章 第011話":"e11",
"第1章 第012話":"e12",
"第1章 第013話":"e13",
"第1章 第014話":"e14",
"第0話「投資部へようこそ。」":"title0",
"第1話「好きからはじまる」":"title1",
"第2話「お店のむこうがわ」":"title2",
"第3話「売上って、もうけじゃないの？」":"title3",
"第4話「売上は増えたのに？」":"title4",
"第5話「この子の会社、大丈夫？」":"title5",
"第6話「一回だけ？ ずっと？」":"title6",
"第7話「いっしょに帰ろう」":"title7",
"第8話「千円の階段」":"title8",
"第9話「そのひと切れ、ください！」":"title9",
"第10話「減った利益と、その先。」":"title10",
"第11話「うさぎが、ふえた。」":"title11",
"第12話「見ている、時間。」":"title12",
"第13話「3人の、帰り道。」":"title13",
"第0話「投資部へようこそ。」｜LUNA学園 投資部":"meta0",
"第0話 投資部へようこそ。｜LUNA学園 投資部":"meta0",
"第1話「好きからはじまる」｜LUNA学園 投資部":"meta1",
"第1話 好きからはじまる｜LUNA学園 投資部":"meta1",
"第2話「お店のむこうがわ」｜LUNA学園 投資部":"meta2",
"第2話 お店のむこうがわ｜LUNA学園 投資部":"meta2",
"第3話「売上って、もうけじゃないの？」｜LUNA学園 投資部":"meta3",
"第3話 売上って、もうけじゃないの？｜LUNA学園 投資部":"meta3",
"第4話「売上は増えたのに？」｜LUNA学園 投資部":"meta4",
"第4話 売上は増えたのに？｜LUNA学園 投資部":"meta4",
"第5話「この子の会社、大丈夫？」｜LUNA学園 投資部":"meta5",
"第5話 この子の会社、大丈夫？｜LUNA学園 投資部":"meta5",
"第6話「一回だけ？ ずっと？」｜LUNA学園 投資部":"meta6",
"第6話 一回だけ？ ずっと？｜LUNA学園 投資部":"meta6",
"第7話「いっしょに帰ろう」｜LUNA学園 投資部":"meta7",
"第7話 いっしょに帰ろう｜LUNA学園 投資部":"meta7",
"第8話「千円の階段」｜LUNA学園 投資部":"meta8",
"第8話 千円の階段｜LUNA学園 投資部":"meta8",
"第9話「そのひと切れ、ください！」｜LUNA学園 投資部":"meta9",
"第9話 そのひと切れ、ください！｜LUNA学園 投資部":"meta9",
"第10話「減った利益と、その先。」｜LUNA学園 投資部":"meta10",
"第10話 減った利益と、その先。｜LUNA学園 投資部":"meta10",
"第11話「うさぎが、ふえた。」｜LUNA学園 投資部":"meta11",
"第11話 うさぎが、ふえた。｜LUNA学園 投資部":"meta11",
"第12話「見ている、時間。」｜LUNA学園 投資部":"meta12",
"第12話 見ている、時間。｜LUNA学園 投資部":"meta12",
"第13話「3人の、帰り道。」｜LUNA学園 投資部":"meta13",
"第13話 3人の、帰り道。｜LUNA学園 投資部":"meta13",
"第14話「未来にわくわく」｜LUNA学園 投資部":"meta14",
"第14話 未来にわくわく｜LUNA学園 投資部":"meta14",
"クリスマス特別編①「ないしょのプレゼント交換」｜LUNA学園 投資部":"meta15",
"クリスマス特別編① ないしょのプレゼント交換｜LUNA学園 投資部":"meta15"
};
const COPY = {
"lang":["Language","语言","語言","언어","Idioma","Langue","Idioma","Bahasa","Sprache","ภาษา"],
"2":["LUNA Academy","LUNA学园","LUNA學園","LUNA 학원","Academia LUNA","Académie LUNA","Academia LUNA","Akademi LUNA","LUNA-Akademie","โรงเรียน LUNA"],
"0":["LUNA Academy · Official site","LUNA学园 · 官方网站","LUNA學園 · 官方網站","LUNA 학원 · 공식 사이트","Academia LUNA · Sitio oficial","Académie LUNA · Site officiel","Academia LUNA · Site oficial","Akademi LUNA · Situs resmi","LUNA-Akademie · Offizielle Website","โรงเรียน LUNA · เว็บไซต์ทางการ"],
"3":["LUNA Academy · Official site","LUNA学园 · 官方网站","LUNA學園 · 官方網站","LUNA 학원 · 공식 사이트","Academia LUNA · Sitio oficial","Académie LUNA · Site officiel","Academia LUNA · Site oficial","Akademi LUNA · Situs resmi","LUNA-Akademie · Offizielle Website","โรงเรียน LUNA · เว็บไซต์ทางการ"],
"6":["Academy","学园","學園","학원","Academia","Académie","Academia","Akademi","Akademie","โรงเรียน"],
"8":["Navigation","导航","導覽","탐색","Navegación","Navigation","Navegação","Navigasi","Navigation","เมนู"],
"9":["Stories & clubs","作品与社团","作品與社團","작품과 동아리","Obras y clubes","Œuvres et clubs","Obras e clubes","Karya & klub","Werke & Clubs","ผลงานและชมรม"],
"10":["About","关于学园","關於學園","학원 소개","La academia","L’académie","A academia","Profil","Über uns","รู้จักเรา"],
"11":["Characters","角色","角色","등장인물","Personajes","Personnages","Personagens","Tokoh","Figuren","ตัวละคร"],
"12":["Campus","校园风景","校園風景","학교 풍경","Campus","Campus","Campus","Kampus","Schulgelände","รอบโรงเรียน"],
"13":["News","公告","最新消息","소식","Noticias","Actualités","Novidades","Kabar","Aktuelles","ข่าวสาร"],
"15":["Open menu","打开菜单","開啟選單","메뉴 열기","Abrir menú","Ouvrir le menu","Abrir menu","Buka menu","Menü öffnen","เปิดเมนู"],
"16":["Our secret room","学园的秘密","學園的祕密","학원의 비밀","La sala secreta","La salle secrète","A sala secreta","Ruang rahasia","Geheimzimmer","ห้องลับของเรา"],
"17":["LUNA Academy · Campus","LUNA学园 · 校园风景","LUNA學園 · 校園風景","LUNA 학원 · 학교 풍경","Academia LUNA · Campus","Académie LUNA · Campus","Academia LUNA · Campus","Akademi LUNA · Kampus","LUNA-Akademie · Schulgelände","โรงเรียน LUNA · รอบโรงเรียน"],
"19":["Welcome to","欢迎来到","歡迎來到","어서 와요,","Te damos la bienvenida a","Bienvenue à","Boas-vindas à","Selamat datang di","Willkommen an der","ยินดีต้อนรับสู่"],
"20":["LUNA Academy.","LUNA学园。","LUNA學園。","LUNA 학원에.","la Academia LUNA.","l’Académie LUNA.","Academia LUNA.","Akademi LUNA.","LUNA-Akademie.","โรงเรียน LUNA"],
"21":["Ordinary days. Friendships. Growing up.","平凡的日子，友情，成长，","平凡的日子、友情、成長，","평범한 하루, 우정, 성장,","Días sencillos, amistad, crecer…","Le quotidien, l’amitié, grandir…","Dias comuns, amizade, crescer…","Hari biasa, persahabatan, tumbuh dewasa,","Alltag, Freundschaft, Erwachsenwerden.","วันธรรมดา มิตรภาพ การเติบโต"],
"22":["And a secret I can’t tell a soul…","还有一个不能告诉任何人的秘密……","還有一個不能告訴任何人的祕密……","그리고 아무에게도 말 못 할 비밀…","Y un secreto que no puedo contar…","Et un secret que je ne peux confier à personne…","E um segredo que não posso contar a ninguém…","dan rahasia yang tak bisa kuceritakan…","Und ein Geheimnis, das ich niemandem verraten kann …","และความลับที่บอกใครไม่ได้…"],
"23":["Our stories unfold in manga, music and film.","用漫画、音乐和影像，讲述学园的故事。","用漫畫、音樂和影像，說著學園的故事。","만화와 음악, 영상으로 엮은 우리 이야기.","Nuestra historia en manga, música y video.","Nos histoires en manga, en musique et à l’écran.","Nossas histórias em mangá, música e vídeo.","Cerita kami lewat manga, musik, dan film.","Unsere Geschichten in Manga, Musik und Film.","เรื่องราวของเราผ่านมังงะ เพลง และวิดีโอ"],
"1":["Ordinary days. Friendships. Growing up. And a secret I can’t tell a soul… Our stories unfold in manga, music and film.","平凡的日子，友情，成长， 还有一个不能告诉任何人的秘密…… 用漫画、音乐和影像，讲述学园的故事。","平凡的日子、友情、成長， 還有一個不能告訴任何人的祕密…… 用漫畫、音樂和影像，說著學園的故事。","평범한 하루, 우정, 성장, 그리고 아무에게도 말 못 할 비밀… 만화와 음악, 영상으로 엮은 우리 이야기.","Días sencillos, amistad, crecer… Y un secreto que no puedo contar… Nuestra historia en manga, música y video.","Le quotidien, l’amitié, grandir… Et un secret que je ne peux confier à personne… Nos histoires en manga, en musique et à l’écran.","Dias comuns, amizade, crescer… E um segredo que não posso contar a ninguém… Nossas histórias em mangá, música e vídeo.","Hari biasa, persahabatan, tumbuh dewasa, dan rahasia yang tak bisa kuceritakan… Cerita kami lewat manga, musik, dan film.","Alltag, Freundschaft, Erwachsenwerden. Und ein Geheimnis, das ich niemandem verraten kann … Unsere Geschichten in Manga, Musik und Film.","วันธรรมดา มิตรภาพ การเติบโต และความลับที่บอกใครไม่ได้… เรื่องราวของเราผ่านมังงะ เพลง และวิดีโอ"],
"24":["Explore our stories","看看作品","看看作品","작품 보기","Ver las historias","Découvrir nos récits","Ver histórias","Jelajahi cerita","Geschichten entdecken","ชมผลงาน"],
"29":["Our Broadcasting Club is on the air!","广播社开播啦！","廣播社開播囉！","방송부가 문을 열었어요!","¡El club de radio está al aire!","Le club radio est à l’antenne !","O clube de rádio está no ar!","Klub radio mulai mengudara!","Unser Schulradio ist auf Sendung!","ชมรมกระจายเสียงเปิดแล้ว!"],
"30":["Clubs","社团","社團","동아리","Clubes","Clubs","Clubes","Klub","Clubs","ชมรม"],
"32":["Pick a story and step into our world.","选一个喜欢的故事，走进我们的学园吧。","挑個喜歡的故事，走進我們的學園吧。","마음이 가는 이야기부터 만나 봐요.","Elige una historia y entra en nuestro mundo.","Entre dans notre univers par le récit de ton choix.","Escolha uma história e entre no nosso mundo.","Pilih cerita untuk memasuki dunia kami.","Such dir eine Geschichte aus und komm zu uns.","เลือกเรื่องที่ชอบแล้วก้าวเข้ามาในโลกของเรา"],
"34":["Investment Club","投资社","投資社","투자부","Club de inversión","Club d’investissement","Clube de investimentos","Klub Investasi","Investmentclub","ชมรมการลงทุน"],
"35":["Learn about investing with Luna and friends in our manga. Luna and Shiori also keep a market diary.","和露娜她们一起读投资漫画，还有露娜和栞的每日行情笔记。","和露娜她們一起讀投資漫畫，還有露娜和栞的每日盤勢筆記。","루나와 친구들의 투자 만화, 루나와 시오리의 시황 노트를 만나 봐요.","El manga de Luna y sus amigas y las notas de mercado de Luna y Shiori.","Le manga de Luna et ses amies et le carnet boursier de Luna et Shiori.","O mangá da Luna e suas amigas e o diário de mercado da Luna e da Shiori.","Manga investasi Luna dan teman-teman serta catatan pasar Luna dan Shiori.","Lunas Anlagemanga mit ihren Freundinnen und die Börsennotizen von Luna und Shiori.","มังงะการลงทุนของลูน่ากับเพื่อน ๆ และบันทึกตลาดของลูน่ากับชิโอริ"],
"36":["Read the manga","读漫画","看漫畫","만화 읽기","Leer manga","Lire le manga","Ler o mangá","Baca manga","Manga lesen","อ่านมังงะ"],
"37":["Market diary","行情笔记","盤勢筆記","시황 노트","Diario bursátil","Carnet boursier","Diário do mercado","Catatan pasar","Börsennotizen","บันทึกตลาด"],
"39":["Broadcasting Club","广播社","廣播社","방송부","Club de radio","Club radio","Clube de rádio","Klub Radio","Schulradio","ชมรมกระจายเสียง"],
"40":["Come hear our original songs and watch our school stories come to life in animation and film on YouTube.","原创歌曲、动画和视频，在 YouTube 听见学园的故事。","原創歌曲、動畫和影片，在 YouTube 聽見學園的故事。","창작곡과 애니메이션, 영상으로 학교 이야기를 유튜브에서 전해요.","Canciones originales, animación y relatos de la academia en YouTube.","Sur YouTube, nos histoires prennent vie en chansons originales, en animation et en vidéo.","Músicas autorais, animações e histórias da academia no YouTube.","Lagu orisinal, animasi, dan cerita sekolah kami di YouTube.","Eigene Songs, Animationen und Geschichten aus der Schule auf YouTube.","เพลงต้นฉบับ แอนิเมชัน และเรื่องราวจากโรงเรียนทาง YouTube"],
"41":["Enter the studio","走进广播室","走進廣播室","방송실 들어가기","Entrar al estudio","Entrer au studio","Entrar no estúdio","Masuk ke studio","Ins Studio","เข้าห้องส่ง"],
"42":["Watch on YouTube","在 YouTube 观看","到 YouTube 觀看","YouTube에서 보기","Ver en YouTube","Voir sur YouTube","Ver no YouTube","Tonton di YouTube","Auf YouTube ansehen","ดูบน YouTube"],
"44":["About · LUNA Academy","关于学园 · LUNA学园","關於學園 · LUNA學園","학원 소개 · LUNA 학원","La academia · Academia LUNA","L’académie · Académie LUNA","A academia · Academia LUNA","Profil · Akademi LUNA","Über uns · LUNA-Akademie","รู้จักเรา · โรงเรียน LUNA"],
"45":["Imagine a school where every student is weaving a dream of her own. That’s the world we’ve created here at LUNA Academy.","在这座虚构的学园里，每个女孩都在编织自己的心愿和梦想。这就是我们的原创世界。","在這座虛構的學園裡，每個女孩都在編織自己的心願與夢想。這就是我們的原創世界。","저마다 다른 꿈과 마음을 엮어 가는 학생들. 여기는 우리가 상상으로 만든 LUNA 학원이에요.","Imagina una escuela donde cada alumna va tejiendo su propio sueño. Así nació nuestro mundo de ficción.","Imagine une école où chaque élève tisse ses rêves à sa façon. C’est le monde que nous avons imaginé.","Imagine uma escola onde cada aluna tece seu próprio sonho. Assim nasceu nosso universo de ficção.","Bayangkan sekolah tempat tiap siswi merajut mimpinya sendiri. Itulah dunia rekaan kami.","Stell dir eine Schule vor, in der jede Schülerin ihren eigenen Traum webt. So ist unsere Welt entstanden.","ลองนึกถึงโรงเรียนที่นักเรียนแต่ละคนถักทอความฝันของตัวเอง นี่คือโลกในจินตนาการที่เราสร้างขึ้น"],
"46":["A smile, a little ache in your heart… We hope our manga, music and animation stay with you.","愿这些漫画、音乐和动画，带给你的笑容和一丝心酸，都能留在心里。","希望漫畫、音樂與動畫裡的微笑和淡淡心酸，能一直留在你心裡。","웃음도 살짝 아린 마음도, 우리의 만화와 음악과 애니메이션이 오래 기억되면 좋겠어요.","Una sonrisa, un nudo en la garganta… Ojalá el manga, la música y la animación se queden contigo.","Un sourire, un petit pincement au cœur… Que nos mangas, nos chansons et nos animations restent avec toi.","Um sorriso, um aperto no coração… Que nosso mangá, nossa música e nossas animações fiquem com você.","Senyum dan sedikit rasa haru… Semoga manga, musik, dan animasi kami membekas di hatimu.","Ein Lächeln, ein wenig Wehmut … Hoffentlich bleiben dir unsere Manga, Musik und Animationen im Herzen.","ทั้งรอยยิ้มและความเศร้านิด ๆ หวังว่ามังงะ เพลง และแอนิเมชันของเราจะอยู่ในใจเธอไปอีกนาน"],
"48":["Meet the Investment Club.","认识一下投资社的伙伴吧。","來認識投資社的夥伴吧。","투자부 친구들을 소개해요.","Conoce al club de inversión.","Voici les filles du club.","Conheça as meninas do clube.","Kenalan dengan anggota klub, yuk.","Lerne die Mädchen aus dem Club kennen.","มารู้จักเพื่อน ๆ ในชมรมกัน"],
"49":["Luna Tsukishiro","月城露娜","月城露娜","츠키시로 루나","Luna Tsukishiro","Luna Tsukishiro","Luna Tsukishiro","Luna Tsukishiro","Luna Tsukishiro","สึกิชิโระ ลูน่า"],
"51":["Shiori Shiraishi","白石栞","白石栞","시라이시 시오리","Shiori Shiraishi","Shiori Shiraishi","Shiori Shiraishi","Shiori Shiraishi","Shiori Shiraishi","ชิราอิชิ ชิโอริ"],
"53":["Mirai Amamiya","天宫未来","天宮未來","아마미야 미라이","Mirai Amamiya","Mirai Amamiya","Mirai Amamiya","Mirai Amamiya","Mirai Amamiya","อามามิยะ มิไร"],
"50":["Our endlessly curious heroine is learning to invest from scratch.","好奇心满满的主角，从零开始学投资。","充滿好奇心的主角，從零開始學投資。","호기심 많은 주인공. 투자를 처음부터 배워요.","Nuestra curiosa protagonista aprende a invertir desde cero.","Notre héroïne curieuse découvre l’investissement de zéro.","Nossa curiosa protagonista aprende a investir do zero.","Tokoh utama yang ingin tahu segalanya, belajar investasi dari nol.","Unsere neugierige Heldin lernt das Investieren von Grund auf.","นางเอกขี้สงสัยที่เริ่มเรียนการลงทุนจากศูนย์"],
"52":["A quiet, kind analyst with an eye for companies and a heart for her friends.","冷静又温柔的分析担当，看得懂企业，也懂得关心伙伴。","冷靜又溫柔的分析高手，懂得看公司，也懂得關心朋友。","차분하고 다정한 분석가. 회사를 보는 눈과 친구를 아끼는 마음을 가졌어요.","Analista serena y amable, entiende a las empresas y cuida a sus amigas.","Calme et douce, elle analyse les entreprises et veille sur ses amies.","Analista calma e gentil, entende as empresas e cuida das amigas.","Analis yang tenang, jeli melihat perusahaan dan peduli pada teman.","Unsere ruhige Analystin versteht Firmen und hat ein Herz für ihre Freundinnen.","นักวิเคราะห์ใจเย็น มองบริษัทขาดและใส่ใจเพื่อน"],
"54":["She loves new things. Soon everyone’s caught up in her excitement!","最爱新鲜事，她的活力总能感染大家！","最愛新鮮事，她的活力總會感染大家！","새로운 걸 좋아해요. 신이 나면 모두가 덩달아 들떠요!","Le encanta lo nuevo y contagia su entusiasmo.","Elle adore les nouveautés et son entrain est contagieux !","Adora novidades e contagia todo mundo com sua energia!","Suka hal baru dan semangatnya menular!","Sie liebt Neues und steckt alle mit ihrer Begeisterung an!","ชอบของใหม่ ๆ และชวนทุกคนตื่นเต้นไปด้วย!"],
"55":["Investment Club · Characters","投资社 · 角色","投資社 · 角色","투자부 · 등장인물","Club de inversión · Personajes","Club d’investissement · Personnages","Clube de investimentos · Personagens","Klub Investasi · Tokoh","Investmentclub · Figuren","ชมรมการลงทุน · ตัวละคร"],
"57":["The places Luna and her friends call home.","露娜和伙伴们的校园时光。","露娜和夥伴們的校園時光。","루나와 친구들이 지내는 곳이에요.","Los rincones de Luna y sus amigas.","Les lieux chers à Luna et ses amies.","Os cantinhos da Luna e das amigas.","Tempat Luna dan teman-teman menghabiskan waktu.","Hier verbringen Luna und ihre Freundinnen ihre Tage.","มุมโปรดของลูน่าและเพื่อน ๆ"],
"58":["Tap a photo to enlarge it.","点击照片放大。","點一下照片即可放大。","사진을 누르면 커져요.","Toca para ampliar.","Touche la photo pour l’agrandir.","Toque para ampliar.","Ketuk foto untuk memperbesar.","Foto zum Vergrößern antippen.","แตะรูปเพื่อขยาย"],
"61":["Main gate","校门","校門","정문","Entrada","Entrée","Portão","Gerbang","Schultor","ประตูโรงเรียน"],
"64":["Courtyard","庭院","中庭","안뜰","Patio","Cour","Pátio","Halaman","Innenhof","ลานกลาง"],
"67":["Library","图书馆","圖書館","도서관","Biblioteca","Bibliothèque","Biblioteca","Perpustakaan","Bibliothek","ห้องสมุด"],
"70":["Music room","音乐教室","音樂教室","음악실","Sala de música","Salle de musique","Sala de música","Ruang musik","Musikraum","ห้องดนตรี"],
"73":["Cafeteria","食堂","餐廳","식당","Cafetería","Cafétéria","Cantina","Kantin","Cafeteria","โรงอาหาร"],
"76":["Observation terrace","观景露台","觀景露臺","전망 테라스","Mirador","Terrasse panoramique","Mirante","Teras panorama","Aussichtsterrasse","ระเบียงชมวิว"],
"59":["LUNA Academy · Main gate","LUNA学园 · 校门","LUNA學園 · 校門","LUNA 학원 · 정문","Academia LUNA · Entrada","Académie LUNA · Entrée","Academia LUNA · Portão","Akademi LUNA · Gerbang","LUNA-Akademie · Schultor","โรงเรียน LUNA · ประตูโรงเรียน"],
"62":["LUNA Academy · Courtyard","LUNA学园 · 庭院","LUNA學園 · 中庭","LUNA 학원 · 안뜰","Academia LUNA · Patio","Académie LUNA · Cour","Academia LUNA · Pátio","Akademi LUNA · Halaman","LUNA-Akademie · Innenhof","โรงเรียน LUNA · ลานกลาง"],
"65":["LUNA Academy · Library","LUNA学园 · 图书馆","LUNA學園 · 圖書館","LUNA 학원 · 도서관","Academia LUNA · Biblioteca","Académie LUNA · Bibliothèque","Academia LUNA · Biblioteca","Akademi LUNA · Perpustakaan","LUNA-Akademie · Bibliothek","โรงเรียน LUNA · ห้องสมุด"],
"68":["LUNA Academy · Music room","LUNA学园 · 音乐教室","LUNA學園 · 音樂教室","LUNA 학원 · 음악실","Academia LUNA · Sala de música","Académie LUNA · Salle de musique","Academia LUNA · Sala de música","Akademi LUNA · Ruang musik","LUNA-Akademie · Musikraum","โรงเรียน LUNA · ห้องดนตรี"],
"71":["LUNA Academy · Cafeteria","LUNA学园 · 食堂","LUNA學園 · 餐廳","LUNA 학원 · 식당","Academia LUNA · Cafetería","Académie LUNA · Cafétéria","Academia LUNA · Cantina","Akademi LUNA · Kantin","LUNA-Akademie · Cafeteria","โรงเรียน LUNA · โรงอาหาร"],
"74":["LUNA Academy · Observation terrace","LUNA学园 · 观景露台","LUNA學園 · 觀景露臺","LUNA 학원 · 전망 테라스","Academia LUNA · Mirador","Académie LUNA · Terrasse panoramique","Academia LUNA · Mirante","Akademi LUNA · Teras panorama","LUNA-Akademie · Aussichtsterrasse","โรงเรียน LUNA · ระเบียงชมวิว"],
"78":["After school in the clubroom","放学后的投资社","放學後的投資社","방과 후 투자부실","El club después de clase","Au club après les cours","O clube depois da aula","Seusai sekolah di ruang klub","Nach der Schule im Clubraum","ห้องชมรมหลังเลิกเรียน"],
"79":["Where Luna’s story begins.","露娜她们的故事从这里开始。","露娜她們的故事從這裡開始。","루나의 이야기가 시작되는 곳.","Aquí empieza la historia de Luna.","Ici commence l’histoire de Luna.","Aqui começa a história da Luna.","Di sinilah kisah Luna dimulai.","Hier beginnt Lunas Geschichte.","จุดเริ่มต้นเรื่องราวของลูน่า"],
"80":["After school in the clubroom","放学后的投资社","放學後的投資社","방과 후 투자부실","El club después de clase","Au club après les cours","O clube depois da aula","Seusai sekolah di ruang klub","Nach der Schule im Clubraum","ห้องชมรมหลังเลิกเรียน"],
"81":["Familiar shops lead the girls to the companies behind them. As they learn about investing, even an ordinary afternoon together becomes part of their story.","从熟悉的店铺和公司开始，大家一点点学投资。一起度过的平凡午后，也是故事里珍贵的一页。","從熟悉的店家和公司開始，大家一點一滴學投資。一起度過的尋常午後，也是故事裡珍貴的一頁。","익숙한 가게와 회사로 투자를 조금씩 배워요. 함께한 평범한 방과 후도 소중한 이야기예요.","De sus tiendas favoritas pasan a conocer empresas y a aprender a invertir. Cada tarde juntas cuenta.","Des boutiques familières aux entreprises, elles découvrent l’investissement. Chaque après-midi ensemble compte.","Das lojas conhecidas às empresas, elas aprendem a investir. Cada tarde juntas faz parte da história.","Dari toko langganan hingga perusahaan, mereka belajar investasi. Sore biasa bersama pun berarti.","Über vertraute Läden lernen sie Firmen und das Investieren kennen. Jeder gemeinsame Nachmittag zählt.","จากร้านคุ้นเคยสู่บริษัทต่าง ๆ พวกเธอค่อย ๆ เรียนรู้การลงทุน แม้แต่บ่ายธรรมดาที่อยู่ด้วยกันก็มีความหมาย"],
"82":["Read the manga · Investment Club","读漫画 · 投资社","看漫畫 · 投資社","만화 읽기 · 투자부","Leer manga · Club de inversión","Lire le manga · Club d’investissement","Ler o mangá · Clube de investimentos","Baca manga · Klub Investasi","Manga lesen · Investmentclub","อ่านมังงะ · ชมรมการลงทุน"],
"84":["LUNA Academy · News","LUNA学园 · 公告","LUNA學園 · 最新消息","LUNA 학원 · 소식","Academia LUNA · Noticias","Académie LUNA · Actualités","Academia LUNA · Novidades","Akademi LUNA · Kabar","LUNA-Akademie · Aktuelles","โรงเรียน LUNA · ข่าวสาร"],
"85":["New stories and site updates","作品与网站更新","作品與網站更新","작품과 사이트 소식","Obras y novedades del sitio","Œuvres et mises à jour du site","Obras e atualizações do site","Karya dan pembaruan situs","Werke und Website-Neuigkeiten","ผลงานและข่าวเว็บไซต์"],
"87":["Our Broadcasting Club is on the air! Come hear our original songs and watch our school stories come to life in animation and film on YouTube. Our stories unfold in manga, music and film.","广播社开播啦！ 原创歌曲、动画和视频，在 YouTube 听见学园的故事。 用漫画、音乐和影像，讲述学园的故事。","廣播社開播囉！ 原創歌曲、動畫和影片，在 YouTube 聽見學園的故事。 用漫畫、音樂和影像，說著學園的故事。","방송부가 문을 열었어요! 창작곡과 애니메이션, 영상으로 학교 이야기를 유튜브에서 전해요. 만화와 음악, 영상으로 엮은 우리 이야기.","¡El club de radio está al aire! Canciones originales, animación y relatos de la academia en YouTube. Nuestra historia en manga, música y video.","Le club radio est à l’antenne ! Sur YouTube, nos histoires prennent vie en chansons originales, en animation et en vidéo. Nos histoires en manga, en musique et à l’écran.","O clube de rádio está no ar! Músicas autorais, animações e histórias da academia no YouTube. Nossas histórias em mangá, música e vídeo.","Klub radio mulai mengudara! Lagu orisinal, animasi, dan cerita sekolah kami di YouTube. Cerita kami lewat manga, musik, dan film.","Unser Schulradio ist auf Sendung! Eigene Songs, Animationen und Geschichten aus der Schule auf YouTube. Unsere Geschichten in Manga, Musik und Film.","ชมรมกระจายเสียงเปิดแล้ว! เพลงต้นฉบับ แอนิเมชัน และเรื่องราวจากโรงเรียนทาง YouTube เรื่องราวของเราผ่านมังงะ เพลง และวิดีโอ"],
"88":["Stories & clubs","作品与社团","作品與社團","작품과 동아리","Obras y clubes","Œuvres et clubs","Obras e clubes","Karya & klub","Werke & Clubs","ผลงานและชมรม"],
"90":["Meet our new addition, the Investment Club.","社团介绍新增了投资社。","社團介紹新增了投資社。","동아리 소개에 투자부가 추가됐어요.","El club de inversión ya tiene su sección.","Le club d’investissement a sa rubrique.","O clube de investimentos ganhou uma seção.","Klub Investasi kini ada di daftar klub.","Der Investmentclub ist jetzt auf der Clubseite.","เพิ่มชมรมการลงทุนในหน้าชมรมแล้ว"],
"91":["Meet our new addition, the Investment Club. Meet new members as the story unfolds.","社团介绍新增了投资社。 新成员登场后会陆续介绍。","社團介紹新增了投資社。 新成員登場後會陸續介紹。","동아리 소개에 투자부가 추가됐어요. 등장하는 순서대로 소개할게요.","El club de inversión ya tiene su sección. Conocerás a cada integrante cuando aparezca.","Le club d’investissement a sa rubrique. Chaque membre arrive au fil du récit.","O clube de investimentos ganhou uma seção. Cada integrante aparece com a história.","Klub Investasi kini ada di daftar klub. Anggota baru muncul seiring cerita.","Der Investmentclub ist jetzt auf der Clubseite. Mit der Geschichte wächst der Club.","เพิ่มชมรมการลงทุนในหน้าชมรมแล้ว สมาชิกจะเพิ่มตามเนื้อเรื่อง"],
"93":["Know the secret word? Come on in.","知道暗号的话，就进来吧。","知道暗號的話，就進來吧。","암호를 안다면 들어와요.","Si sabes la clave, pasa.","Tu connais le mot secret ? Entre.","Sabe a senha? Pode entrar.","Tahu kata sandinya? Masuk, yuk.","Du kennst das Geheimwort? Komm rein.","รู้รหัสลับแล้วเหรอ เข้ามาสิ"],
"94":["Secret word","暗号","暗號","암호","Clave","Mot secret","Senha","Kata sandi","Geheimwort","รหัสลับ"],
"95":["Enter it in hiragana","请用平假名输入","請用平假名輸入","히라가나로 입력","Escribe en hiragana","Écris en hiragana","Digite em hiragana","Tulis dalam hiragana","In Hiragana eingeben","ใส่เป็นฮิรางานะ"],
"96":["Open","打开","開啟","열기","Abrir","Ouvrir","Abrir","Buka","Öffnen","เปิด"],
"97":["Another day at LUNA.","今天，也在LUNA学园。","今天，也在LUNA學園。","오늘도 LUNA 학원에서.","Otro día en LUNA.","Encore un jour à LUNA.","Mais um dia na LUNA.","Satu hari lagi di LUNA.","Wieder ein Tag an der LUNA.","อีกวันหนึ่งที่ LUNA"],
"98":["Manga, music, film… Let’s turn the page together.","漫画、音乐、影像，和你一起把故事写下去。","漫畫、音樂、影像，和你一起把故事寫下去。","만화, 음악, 영상으로 너와 함께 이어 갈 이야기.","Manga, música, video… Sigamos la historia juntos.","Manga, musique, vidéo… Écrivons la suite ensemble.","Mangá, música, vídeo… Vamos continuar juntos.","Manga, musik, film… Kita lanjutkan bersama.","Manga, Musik, Film … Schreib mit uns weiter.","มังงะ ดนตรี วิดีโอ มาเขียนเรื่องราวต่อไปด้วยกัน"],
"99":["Stories & clubs","作品与社团","作品與社團","작품과 동아리","Obras y clubes","Œuvres et clubs","Obras e clubes","Karya & klub","Werke & Clubs","ผลงานและชมรม"],
"100":["Navigation","导航","導覽","탐색","Navegación","Navigation","Navegação","Navigasi","Navigation","เมนู"],
"rights":["Please do not reproduce our art or text without permission or use it for AI training.","未经许可请勿转载图文，请勿用于AI训练。","未經許可請勿轉載圖文，請勿用於AI訓練。","이미지와 글의 무단 전재 및 AI 학습 이용을 삼가 주세요.","No reproduzcas textos o imágenes sin permiso ni los uses para entrenar IA.","Merci de ne pas reproduire les textes et images sans autorisation ni de les utiliser pour entraîner une IA.","Não reproduza textos ou imagens sem autorização nem os use para treinar IA.","Jangan salin gambar atau teks tanpa izin atau gunakan untuk melatih AI.","Bitte Bilder und Texte weder unerlaubt übernehmen noch zum KI-Training nutzen.","โปรดอย่าคัดลอกภาพหรือข้อความโดยไม่ได้รับอนุญาต หรือนำไปฝึก AI"],
"fiction":["Our fictional school has no connection to any real school or organization.","本学园纯属虚构，与现实学校及团体无关。","本學園純屬虛構，與現實學校及團體無關。","가상의 학교로 실제 학교나 단체와 무관합니다.","La escuela es ficticia y ajena a entidades reales.","Cette école fictive est sans lien avec des organismes réels.","Esta escola fictícia não tem vínculo com instituições reais.","Sekolah fiksi ini tidak terkait dengan lembaga nyata.","Die fiktive Schule steht mit keiner realen Einrichtung in Verbindung.","โรงเรียนสมมตินี้ไม่เกี่ยวข้องกับโรงเรียนหรือองค์กรจริง"],
"103":["Our fictional school has no connection to any real school or organization. Please do not reproduce our art or text without permission or use it for AI training.","本学园纯属虚构，与现实学校及团体无关。 未经许可请勿转载图文，请勿用于AI训练。","本學園純屬虛構，與現實學校及團體無關。 未經許可請勿轉載圖文，請勿用於AI訓練。","가상의 학교로 실제 학교나 단체와 무관합니다. 이미지와 글의 무단 전재 및 AI 학습 이용을 삼가 주세요.","La escuela es ficticia y ajena a entidades reales. No reproduzcas textos o imágenes sin permiso ni los uses para entrenar IA.","Cette école fictive est sans lien avec des organismes réels. Merci de ne pas reproduire les textes et images sans autorisation ni de les utiliser pour entraîner une IA.","Esta escola fictícia não tem vínculo com instituições reais. Não reproduza textos ou imagens sem autorização nem os use para treinar IA.","Sekolah fiksi ini tidak terkait dengan lembaga nyata. Jangan salin gambar atau teks tanpa izin atau gunakan untuk melatih AI.","Die fiktive Schule steht mit keiner realen Einrichtung in Verbindung. Bitte Bilder und Texte weder unerlaubt übernehmen noch zum KI-Training nutzen.","โรงเรียนสมมตินี้ไม่เกี่ยวข้องกับโรงเรียนหรือองค์กรจริง โปรดอย่าคัดลอกภาพหรือข้อความโดยไม่ได้รับอนุญาต หรือนำไปฝึก AI"],
"104":["Tap a photo to enlarge it.","点击照片放大。","點一下照片即可放大。","사진을 누르면 커져요.","Toca para ampliar.","Touche la photo pour l’agrandir.","Toque para ampliar.","Ketuk foto untuk memperbesar.","Foto zum Vergrößern antippen.","แตะรูปเพื่อขยาย"],
"105":["Close","关闭","關閉","닫기","Cerrar","Fermer","Fechar","Tutup","Schließen","ปิด"],
"wait":["Checking…","确认中…","確認中…","확인 중…","Comprobando…","Vérification…","Verificando…","Memeriksa…","Prüfe …","กำลังตรวจสอบ…"],
"retry":["Try again later.","请稍后再试。","請稍後再試。","잠시 후 다시 시도해 주세요.","Inténtalo más tarde.","Réessaie plus tard.","Tente mais tarde.","Coba lagi nanti.","Versuch es später noch einmal.","ลองใหม่อีกครั้งภายหลัง"],
"wrong":["That’s not quite it. Try again.","暗号不对，再试一次吧。","暗號不對，再試一次吧。","암호가 달라요. 다시 해 봐요.","Clave incorrecta. Inténtalo otra vez.","Mot secret incorrect. Réessaie.","Senha incorreta. Tente de novo.","Kata sandi salah. Coba lagi.","Falsches Geheimwort. Versuch es noch mal.","รหัสไม่ถูกต้อง ลองอีกครั้งนะ"],
"limit":["Try again in 15 minutes.","请在15分钟后再试。","請在15分鐘後再試。","15분 후 다시 시도해 주세요.","Vuelve en 15 minutos.","Réessaie dans 15 minutes.","Tente em 15 minutos.","Coba lagi dalam 15 menit.","In 15 Minuten erneut versuchen.","ลองใหม่ในอีก 15 นาที"],
"107":["Studio · LUNA Academy Broadcasting Club","广播室 · LUNA学园 广播社","廣播室 · LUNA學園 廣播社","방송실 · LUNA 학원 방송부","Estudio · Academia LUNA Club de radio","Studio · Académie LUNA Club radio","Estúdio · Academia LUNA Clube de rádio","Studio · Akademi LUNA Klub Radio","Studio · LUNA-Akademie Schulradio","ห้องส่ง · โรงเรียน LUNA ชมรมกระจายเสียง"],
"108":["You’re listening to LUNA Academy Radio. Come hear our original songs and watch our school stories come to life in animation and film on YouTube.","这里是LUNA学园广播社。 原创歌曲、动画和视频，在 YouTube 听见学园的故事。","這裡是LUNA學園廣播社。 原創歌曲、動畫和影片，在 YouTube 聽見學園的故事。","여기는 LUNA 학원 방송부입니다. 창작곡과 애니메이션, 영상으로 학교 이야기를 유튜브에서 전해요.","Estás en Radio LUNA. Canciones originales, animación y relatos de la academia en YouTube.","Ici Radio LUNA, en direct de l’académie. Sur YouTube, nos histoires prennent vie en chansons originales, en animation et en vidéo.","Você está na Rádio LUNA. Músicas autorais, animações e histórias da academia no YouTube.","Di sini Radio Akademi LUNA. Lagu orisinal, animasi, dan cerita sekolah kami di YouTube.","Hier ist das Schulradio der LUNA-Akademie. Eigene Songs, Animationen und Geschichten aus der Schule auf YouTube.","ที่นี่ชมรมกระจายเสียงโรงเรียน LUNA เพลงต้นฉบับ แอนิเมชัน และเรื่องราวจากโรงเรียนทาง YouTube"],
"109":["Archive","往期节目","節目典藏","지난 방송","Archivo","Archives","Arquivo","Arsip","Archiv","รายการย้อนหลัง"],
"110":["Studio · LUNA Academy Broadcasting Club","广播室 · LUNA学园 广播社","廣播室 · LUNA學園 廣播社","방송실 · LUNA 학원 방송부","Estudio · Academia LUNA Club de radio","Studio · Académie LUNA Club radio","Estúdio · Academia LUNA Clube de rádio","Studio · Akademi LUNA Klub Radio","Studio · LUNA-Akademie Schulradio","ห้องส่ง · โรงเรียน LUNA ชมรมกระจายเสียง"],
"112":["Navigation","导航","導覽","탐색","Navegación","Navigation","Navegação","Navigasi","Navigation","เมนู"],
"113":["Studio","广播室","廣播室","방송실","Estudio","Studio","Estúdio","Studio","Studio","ห้องส่ง"],
"114":["Archive","往期节目","節目典藏","지난 방송","Archivo","Archives","Arquivo","Arsip","Archiv","รายการย้อนหลัง"],
"115":["Radio scripts","广播稿","廣播稿","방송 대본","Guiones","Textes à l’antenne","Roteiros","Naskah","Sendetexte","บทออกอากาศ"],
"116":["Academy","学园首页","學園首頁","학원 홈","Academia","Académie","Academia","Sekolah","Schule","หน้าหลัก"],
"117":["LUNA Academy · YouTube","LUNA学园 · YouTube","LUNA學園 · YouTube","LUNA 학원 · YouTube","Academia LUNA · YouTube","Académie LUNA · YouTube","Academia LUNA · YouTube","Akademi LUNA · YouTube","LUNA-Akademie · YouTube","โรงเรียน LUNA · YouTube"],
"118":["Luna Tsukishiro · Studio","月城露娜 · 广播室","月城露娜 · 廣播室","츠키시로 루나 · 방송실","Luna Tsukishiro · Estudio","Luna Tsukishiro · Studio","Luna Tsukishiro · Estúdio","Luna Tsukishiro · Studio","Luna Tsukishiro · Studio","สึกิชิโระ ลูน่า · ห้องส่ง"],
"120":["When the bell rings,","放学铃响了，","放學鐘響了，","종이 울려도,","Cuando suene el timbre,","Quand la cloche sonnera,","Quando o sinal tocar,","Saat bel berbunyi,","Wenn die Glocke läutet,","พอเสียงกริ่งดัง"],
"121":["stay a little longer.","再陪我一会儿吧。","再陪我一下，好嗎？","조금만 더 여기 있어 줘.","quédate un ratito más.","reste encore un instant.","fica mais um pouquinho.","temani aku sebentar lagi.","bleib noch ein bisschen.","อยู่ด้วยกันอีกนิดนะ"],
"122":["You’re listening to LUNA Academy Radio.","这里是LUNA学园广播社。","這裡是LUNA學園廣播社。","여기는 LUNA 학원 방송부입니다.","Estás en Radio LUNA.","Ici Radio LUNA, en direct de l’académie.","Você está na Rádio LUNA.","Di sini Radio Akademi LUNA.","Hier ist das Schulradio der LUNA-Akademie.","ที่นี่ชมรมกระจายเสียงโรงเรียน LUNA"],
"123":["Snow in the Schoolyard · Watch on YouTube","雪中的操场 · 在 YouTube 观看","雪中的操場 · 到 YouTube 觀看","눈 내린 운동장 · YouTube에서 보기","Nieve en el patio · Ver en YouTube","Neige dans la cour · Voir sur YouTube","Neve no pátio · Ver no YouTube","Salju di Halaman Sekolah · Tonton di YouTube","Schnee auf dem Schulhof · Auf YouTube ansehen","หิมะในลานโรงเรียน · ดูบน YouTube"],
"124":["Watch full video","看正片","看完整版","본편 보기","Ver completo","Voir le clip","Ver na íntegra","Video lengkap","Ganzes Video","ดูตัวเต็ม"],
"125":["Snow in the Schoolyard · Trailer","雪中的操场 · 看预告","雪中的操場 · 看預告","눈 내린 운동장 · 예고편","Nieve en el patio · Avance","Neige dans la cour · Bande-annonce","Neve no pátio · Prévia","Salju di Halaman Sekolah · Cuplikan","Schnee auf dem Schulhof · Vorschau","หิมะในลานโรงเรียน · ดูตัวอย่าง"],
"126":["Trailer","看预告","看預告","예고편","Avance","Bande-annonce","Prévia","Cuplikan","Vorschau","ดูตัวอย่าง"],
"128":["Luna Tsukishiro · Snow in the Schoolyard","月城露娜 · 雪中的操场","月城露娜 · 雪中的操場","츠키시로 루나 · 눈 내린 운동장","Luna Tsukishiro · Nieve en el patio","Luna Tsukishiro · Neige dans la cour","Luna Tsukishiro · Neve no pátio","Luna Tsukishiro · Salju di Halaman Sekolah","Luna Tsukishiro · Schnee auf dem Schulhof","สึกิชิโระ ลูน่า · หิมะในลานโรงเรียน"],
"131":["Music video","音乐视频","音樂影片","뮤직비디오","Videoclip","Clip musical","Videoclipe","Video musik","Musikvideo","มิวสิกวิดีโอ"],
"132":["Snow in the Schoolyard","雪中的操场","雪中的操場","눈 내린 운동장","Nieve en el patio","Neige dans la cour","Neve no pátio","Salju di Halaman Sekolah","Schnee auf dem Schulhof","หิมะในลานโรงเรียน"],
"133":["A letter on the corner of a desk. A red ribbon tied around a finger.","桌角的信，系在指间的红丝带。","桌角的信，繫在指間的紅緞帶。","책상 모퉁이의 편지와 손가락에 맨 빨간 리본.","Una carta sobre el pupitre. Una cinta roja en el dedo.","Une lettre au coin du bureau. Un ruban rouge au doigt.","Uma carta no canto da mesa. Uma fita vermelha no dedo.","Surat di sudut meja. Pita merah di jari.","Ein Brief am Tischrand. Ein rotes Band am Finger.","จดหมายที่มุมโต๊ะกับริบบิ้นสีแดงที่ผูกนิ้ว"],
"134":["Luna sings of one winter afternoon after school.","露娜唱起那个冬日放学后的故事。","露娜唱起那個冬日放學後的故事。","루나가 노래하는 겨울 방과 후 이야기.","Luna canta una tarde de invierno al salir de clase.","Luna chante un soir d’hiver après les cours.","Luna canta uma tarde de inverno depois da aula.","Luna menyanyikan kisah sore sepulang sekolah di musim dingin.","Luna singt von einem Winternachmittag nach der Schule.","ลูน่าขับขานเรื่องราวหลังเลิกเรียนในฤดูหนาว"],
"135":["Watch full video","看正片","看完整版","본편 보기","Ver completo","Voir le clip","Ver na íntegra","Video lengkap","Ganzes Video","ดูตัวเต็ม"],
"136":["Radio scripts","广播稿","廣播稿","방송 대본","Guiones","Textes à l’antenne","Roteiros","Naskah","Sendetexte","บทออกอากาศ"],
"137":["The Day Luna Joined the Club · YouTube","露娜加入投资社的那天 · YouTube","露娜加入投資社的那天 · YouTube","루나가 투자부에 들어간 날 · YouTube","El día que Luna entró al club · YouTube","Le jour où Luna a rejoint le club · YouTube","O dia em que Luna entrou no clube · YouTube","Hari Luna Masuk Klub Investasi · YouTube","Als Luna in den Club kam · YouTube","วันที่ลูน่าเข้าชมรมการลงทุน · YouTube"],
"138":["Luna Tsukishiro · Investment Club","月城露娜 · 投资社","月城露娜 · 投資社","츠키시로 루나 · 투자부","Luna Tsukishiro · Club de inversión","Luna Tsukishiro · Club d’investissement","Luna Tsukishiro · Clube de investimentos","Luna Tsukishiro · Klub Investasi","Luna Tsukishiro · Investmentclub","สึกิชิโระ ลูน่า · ชมรมการลงทุน"],
"140":["School short","学园短片","學園短片","학원 쇼츠","Corto escolar","Court métrage","Curta escolar","Film pendek","Kurzfilm","คลิปสั้น"],
"141":["The Day Luna Joined the Club","露娜加入投资社的那天","露娜加入投資社的那天","루나가 투자부에 들어간 날","El día que Luna entró al club","Le jour où Luna a rejoint le club","O dia em que Luna entrou no clube","Hari Luna Masuk Klub Investasi","Als Luna in den Club kam","วันที่ลูน่าเข้าชมรมการลงทุน"],
"142":["Hold the form tight. Take a deep breath.","攥紧入社申请，深呼吸。","握緊入社申請表，深呼吸。","신청서를 꼭 쥐고 심호흡.","Aprieta la solicitud. Respira hondo.","Le formulaire serré en main, une grande inspiration.","Aperta a ficha. Respira fundo.","Genggam formulirnya. Tarik napas.","Den Antrag fest umklammern. Tief durchatmen.","กำใบสมัครไว้แน่นแล้วหายใจลึก ๆ"],
"143":["Who’s waiting on the other side of that door?","门的另一边，会遇见谁呢？","門的另一邊，會遇見誰呢？","문 너머엔 누가 기다릴까?","¿Quién estará tras la puerta?","Qui l’attend derrière la porte ?","Quem espera do outro lado da porta?","Siapa yang menunggu di balik pintu?","Wer wartet hinter der Tür?","ใครรออยู่หลังประตูบานนั้นนะ"],
"144":["Read the manga · Ep. 0","读漫画 · 第 0","看漫畫 · 第 0","만화 읽기 · 제 0","Leer manga · Ep. 0","Lire le manga · Ép. 0","Ler o mangá · Ep. 0","Baca manga · Ep. 0","Manga lesen · Folge 0","อ่านมังงะ · ตอนที่ 0"],
"146":["Radio scripts","广播稿","廣播稿","방송 대본","Guiones","Textes à l’antenne","Roteiros","Naskah","Sendetexte","บทออกอากาศ"],
"147":["Radio scripts · Snow in the Schoolyard","广播稿 · 雪中的操场","廣播稿 · 雪中的操場","방송 대본 · 눈 내린 운동장","Guiones · Nieve en el patio","Textes à l’antenne · Neige dans la cour","Roteiros · Neve no pátio","Naskah · Salju di Halaman Sekolah","Sendetexte · Schnee auf dem Schulhof","บทออกอากาศ · หิมะในลานโรงเรียน"],
"148":["No. 02　Snow in the Schoolyard","No. 02　雪中的操场","No. 02　雪中的操場","No. 02　눈 내린 운동장","No. 02　Nieve en el patio","No. 02　Neige dans la cour","No. 02　Neve no pátio","No. 02　Salju di Halaman Sekolah","No. 02　Schnee auf dem Schulhof","No. 02　หิมะในลานโรงเรียน"],
"149":["Voice · Luna Tsukishiro","朗读 · 月城露娜","朗讀 · 月城露娜","낭독 · 츠키시로 루나","Voz · Luna Tsukishiro","Voix · Luna Tsukishiro","Voz · Luna Tsukishiro","Suara · Luna Tsukishiro","Stimme · Luna Tsukishiro","เสียงอ่าน · สึกิชิโระ ลูน่า"],
"150":["(A beat after the bell)","（铃响后，停一拍）","（鐘聲後，停一拍）","(종소리 뒤, 한 박자 쉬고)","(Una pausa tras el timbre)","(Un silence après la sonnerie)","(Uma pausa depois do sinal)","(Hening sejenak setelah bel)","(Eine Pause nach dem Klingeln)","(เว้นจังหวะหลังเสียงกริ่ง)"],
"151":["Hey, look out the window.","欸，快看窗外。","欸，快看窗外。","있지, 창밖 좀 봐.","Oye, mira por la ventana.","Dis, regarde par la fenêtre.","Ei, olha pela janela.","Hei, coba lihat ke luar jendela.","Hey, schau mal aus dem Fenster.","นี่ มองออกไปนอกหน้าต่างสิ"],
"152":["The snow’s starting to settle in the schoolyard.","操场上开始积雪了。","操場上開始積雪了。","운동장에 눈이 쌓이기 시작했어.","La nieve empieza a cubrir el patio.","La neige commence à tenir dans la cour.","A neve está cobrindo o pátio.","Salju mulai menutupi halaman sekolah.","Auf dem Schulhof bleibt der Schnee liegen.","หิมะเริ่มทับถมบนลานโรงเรียนแล้ว"],
"153":["I wrote it all in a letter,","明明写在信里了，","明明寫在信裡了，","편지에는 쓸 수 있었는데,","Lo escribí en una carta,","J’ai su l’écrire dans une lettre,","Escrevi tudo numa carta,","Di surat aku bisa menulisnya,","Im Brief konnte ich es schreiben,","ในจดหมายฉันเขียนได้แท้ ๆ"],
"154":["but when I saw you, I couldn’t say it.","可一见到你，就说不出口。","可是一見到你，就說不出口。","네 얼굴을 보니 말이 안 나왔어.","pero al verte no pude decirlo.","mais devant toi, les mots ne venaient pas.","mas ao te ver, não consegui dizer.","tapi saat melihatmu, aku tak bisa mengatakannya.","aber vor dir fehlten mir die Worte.","แต่พอเจอหน้าเธอ กลับพูดไม่ออก"],
"155":["So today, ","所以今天，","所以今天，","그래서 오늘은 ","Así que hoy, ","Alors aujourd’hui, ","Então hoje ","Jadi hari ini, ","Heute also ","วันนี้เลย"],
"156":["I turned it into a song.","我把它唱给你听。","我把它唱給你聽。","노래로 만들어 봤어.","lo convertí en canción.","j’en ai fait une chanson.","fiz uma canção.","kujadikan lagu.","hab ich ein Lied daraus gemacht.","ลองทำเป็นเพลงดู"],
"157":["Trailer · YouTube","看预告 · YouTube","看預告 · YouTube","예고편 · YouTube","Avance · YouTube","Bande-annonce · YouTube","Prévia · YouTube","Cuplikan · YouTube","Vorschau · YouTube","ดูตัวอย่าง · YouTube"],
"158":["Radio scripts · The Day Luna Joined the Club","广播稿 · 露娜加入投资社的那天","廣播稿 · 露娜加入投資社的那天","방송 대본 · 루나가 투자부에 들어간 날","Guiones · El día que Luna entró al club","Textes à l’antenne · Le jour où Luna a rejoint le club","Roteiros · O dia em que Luna entrou no clube","Naskah · Hari Luna Masuk Klub Investasi","Sendetexte · Als Luna in den Club kam","บทออกอากาศ · วันที่ลูน่าเข้าชมรมการลงทุน"],
"159":["No. 01　Investment Club","No. 01　投资社","No. 01　投資社","No. 01　투자부","No. 01　Club de inversión","No. 01　Club d’investissement","No. 01　Clube de investimentos","No. 01　Klub Investasi","No. 01　Investmentclub","No. 01　ชมรมการลงทุน"],
"160":["(A quiet breath)","（轻轻吸气）","（輕輕吸氣）","(가만히 숨을 들이쉬고)","(Respira suavemente)","(Une petite inspiration)","(Respira baixinho)","(Menarik napas pelan)","(Leise einatmen)","(สูดหายใจเบา ๆ)"],
"161":["“I’d like to join.”","“我想加入。”","「我想加入。」","“가입하고 싶어요.”","«Quiero apuntarme».","« J’aimerais m’inscrire. »","“Quero entrar no clube.”","“Aku ingin bergabung.”","„Ich möchte mitmachen.“","“อยากเข้าชมรมค่ะ”"],
"162":["I practised it over and over in the hall.","我在走廊练了好多遍。","我在走廊練了好多遍。","복도에서 몇 번이나 연습했어.","Lo ensayé mil veces en el pasillo.","Je l’ai répété tant de fois dans le couloir.","Ensaiei tantas vezes no corredor.","Sudah kulatih berkali-kali di lorong.","So oft hatte ich das im Flur geübt.","ฉันซ้อมอยู่ที่โถงทางเดินตั้งหลายรอบ"],
"163":["But when I stood at the door,","可真的站到门前，","可是真的站到門前，","그런데 막상 문 앞에 서니,","Pero al llegar a la puerta,","Mais une fois devant la porte,","Mas na frente da porta,","Tapi begitu di depan pintu,","Doch dann stand ich vor der Tür","แต่พอมายืนหน้าประตูจริง ๆ"],
"164":["I couldn’t get a single word out.","连第一个字都说不出来。","連第一個字都說不出來。","첫마디가 안 나오는 거야.","no me salió ni una palabra.","pas un mot n’est sorti.","não saiu uma palavra sequer.","satu kata pun tak keluar.","und brachte kein Wort heraus.","กลับพูดไม่ออกสักคำ"],
"165":["So instead… ","于是就……","於是就……","대신… ","Así que… ","Alors… ","Então… ","Jadinya… ","Stattdessen … ","เลยทำแบบนี้แทน…"],
"166":["Knock, knock.","咚，咚。","叩、叩。","똑, 똑.","Toc, toc.","Toc, toc.","Toc, toc.","Tok, tok.","Klopf, klopf.","ก๊อก ก๊อก"],
"167":["Watch on YouTube","在 YouTube 观看","到 YouTube 觀看","YouTube에서 보기","Ver en YouTube","Voir sur YouTube","Ver no YouTube","Tonton di YouTube","Auf YouTube ansehen","ดูบน YouTube"],
"168":["Navigation","导航","導覽","탐색","Navegación","Navigation","Navegação","Navigasi","Navigation","เมนู"],
"169":["YouTube · LUNA Academy","YouTube · LUNA学园","YouTube · LUNA學園","YouTube · LUNA 학원","YouTube · Academia LUNA","YouTube · Académie LUNA","YouTube · Academia LUNA","YouTube · Akademi LUNA","YouTube · LUNA-Akademie","YouTube · โรงเรียน LUNA"],
"ep":["Ep.","第","第","제","Ep.","Ép.","Ep.","Ep.","Folge","ตอนที่"],
"disclaimer":["The characters and companies are fictional. This is for learning only. No investment is recommended. Research and make your own decisions.","人物与公司均为虚构。仅供学习，不构成投资建议。投资前请自行调查判断。","人物與公司均為虛構。僅供學習，不構成投資建議。投資前請自行研究判斷。","인물과 회사는 허구이며 학습용입니다. 투자 권유가 아닙니다. 충분히 조사한 뒤 직접 판단하세요.","Personajes y empresas ficticios. Material educativo sin recomendaciones de inversión. Investiga y decide por tu cuenta.","Personnages et sociétés fictifs. Ce contenu pédagogique ne constitue pas un conseil en investissement. Fais tes propres recherches et choix.","Personagens e empresas fictícios. Conteúdo educativo, sem recomendação de investimento. Pesquise e decida por conta própria.","Tokoh dan perusahaan fiktif. Hanya untuk belajar, bukan anjuran investasi. Teliti dan putuskan sendiri.","Figuren und Firmen sind erfunden. Lernmaterial ohne Anlageempfehlung. Informiere dich und entscheide selbst.","ตัวละครและบริษัทเป็นเรื่องสมมติ เพื่อการเรียนรู้เท่านั้น ไม่ใช่คำแนะนำการลงทุน โปรดศึกษาและตัดสินใจด้วยตนเอง"],
"spring":["Even When Spring Comes","即使春天来了","即使春天來了","봄이 와도","Aunque llegue la primavera","Même au printemps","Mesmo quando a primavera chegar","Meski Musim Semi Tiba","Auch wenn der Frühling kommt","แม้ฤดูใบไม้ผลิมาถึง"],
"gross":["Gross profit","毛利润","毛利","매출총이익","Beneficio bruto","Marge brute en valeur","Lucro bruto","Laba kotor","Rohertrag","กำไรขั้นต้น"],
"oper":["Operating profit","营业利润","營業利益","영업이익","Beneficio operativo","Résultat d’exploitation","Lucro operacional","Laba usaha","Betriebsergebnis","กำไรจากการดำเนินงาน"],
"ordinary":["Ordinary profit","经常利润","經常利益","경상이익","Resultado ordinario","Résultat courant","Lucro recorrente","Laba biasa","Ordentliches Ergebnis","กำไรปกติ"],
"before":["Pretax profit","税前利润","稅前利益","세전이익","Beneficio antes de impuestos","Résultat avant impôt","Lucro antes de impostos","Laba sebelum pajak","Vorsteuergewinn","กำไรก่อนภาษี"],
"net":["Net profit","净利润","淨利","순이익","Beneficio neto","Bénéfice net","Lucro líquido","Laba bersih","Nettogewinn","กำไรสุทธิ"],
"sales":["Sales","销售额","營收","매출","Ventas","Ventes","Vendas","Penjualan","Umsatz","ยอดขาย"],
"price":["Share price","股价","股價","주가","Precio por acción","Cours","Cotação","Harga saham","Aktienkurs","ราคาหุ้น"],
"shares":["Shares outstanding","发行股数","發行股數","발행 주식 수","Acciones en circulación","Actions en circulation","Ações em circulação","Saham beredar","Aktienanzahl","จำนวนหุ้น"],
"cost":["Expenses","费用","費用","비용","Gastos","Charges","Despesas","Biaya","Kosten","ค่าใช้จ่าย"],
"assets":["Assets","资产","資產","자산","Activos","Actif","Ativos","Aset","Vermögen","สินทรัพย์"],
"debt":["Liabilities","负债","負債","부채","Pasivos","Dettes","Passivos","Liabilitas","Verbindlichkeiten","หนี้สิน"],
"equity":["Equity","股东权益","股東權益","자기자본","Capital propio","Capitaux propres","Patrimônio líquido","Ekuitas","Eigenkapital","ส่วนของผู้ถือหุ้น"],
"dividend":["Annual dividend per share","每股年股息","每股年股利","연간 주당 배당금","Dividendo anual por acción","Dividende annuel par action","Dividendo anual por ação","Dividen tahunan per saham","Jahresdividende je Aktie","เงินปันผลต่อหุ้นต่อปี"],
"growth":["Earnings growth (%)","利润增长率 (%)","獲利成長率 (%)","이익 성장률 (%)","Crecimiento del beneficio (%)","Croissance du bénéfice (%)","Crescimento do lucro (%)","Pertumbuhan laba (%)","Gewinnwachstum (%)","การเติบโตของกำไร (%)"],
"d0":["The price of the whole company.","整家公司的市场价格。","整家公司的市場價格。","회사 전체의 시장 가격.","El precio de toda la empresa.","Le prix de toute l’entreprise.","O preço da empresa inteira.","Harga seluruh perusahaan.","Der Marktwert der ganzen Firma.","ราคาของทั้งบริษัท"],
"d1":["Annual profit per share.","每股一年赚多少。","每股一年賺多少。","한 주당 연간 순이익.","Beneficio anual por acción.","Bénéfice annuel par action.","Lucro anual por ação.","Laba tahunan per saham.","Jahresgewinn je Aktie.","กำไรต่อหุ้นต่อปี"],
"d2":["How many times annual earnings is the company worth?","公司市值是年净利润的几倍？","市值是年淨利的幾倍？","시가총액은 연간 순이익의 몇 배일까?","¿Cuántas veces el beneficio anual vale la empresa?","Combien de fois le bénéfice annuel vaut l’entreprise ?","Quantas vezes o lucro anual vale a empresa?","Berapa kali laba tahunan nilai perusahaan?","Wie viel Jahresgewinn steckt im Börsenwert?","บริษัทมีมูลค่ากี่เท่าของกำไรต่อปี"],
"d3":["P/E based on forecast earnings. Forecasts can miss.","按预期利润计算，预测可能有误。","用預估獲利計算，預測可能落空。","예상 이익 기준. 예측은 빗나갈 수 있어요.","PER con beneficios previstos. Pueden variar.","PER basé sur des bénéfices estimés, donc incertains.","P/L com lucros previstos, que podem variar.","PER dari perkiraan laba yang bisa meleset.","KGV mit geschätztem Gewinn. Prognosen können irren.","คำนวณจากกำไรคาดการณ์ซึ่งอาจคลาดเคลื่อน"],
"d4":["Market value relative to book value.","市值相对账面净资产的倍数。","市值相對帳面淨值的倍數。","순자산 대비 시가총액.","Valor de mercado frente al contable.","Valeur de marché rapportée à la valeur comptable.","Valor de mercado sobre o contábil.","Nilai pasar dibanding nilai buku.","Marktwert im Verhältnis zum Buchwert.","มูลค่าตลาดเทียบกับมูลค่าทางบัญชี"],
"d5":["Valuation · PER × PBR","估值 · PER × PBR","估值 · PER × PBR","가치 평가 · PER × PBR","Valoración · PER × PBR","Valorisation · PER × PBR","Avaliação · PER × PBR","Valuasi · PER × PBR","Bewertung · PER × PBR","การประเมินมูลค่า · PER × PBR"],
"d6":["PER ÷ Earnings growth (%)","PER ÷ 利润增长率 (%)","PER ÷ 獲利成長率 (%)","PER ÷ 이익 성장률 (%)","PER ÷ Crecimiento del beneficio (%)","PER ÷ Croissance du bénéfice (%)","PER ÷ Crescimento do lucro (%)","PER ÷ Pertumbuhan laba (%)","PER ÷ Gewinnwachstum (%)","PER ÷ การเติบโตของกำไร (%)"],
"d7":["Annual dividend per share ÷ Share price × 100","每股年股息 ÷ 股价 × 100","每股年股利 ÷ 股價 × 100","연간 주당 배당금 ÷ 주가 × 100","Dividendo anual por acción ÷ Precio por acción × 100","Dividende annuel par action ÷ Cours × 100","Dividendo anual por ação ÷ Cotação × 100","Dividen tahunan per saham ÷ Harga saham × 100","Jahresdividende je Aktie ÷ Aktienkurs × 100","เงินปันผลต่อหุ้นต่อปี ÷ ราคาหุ้น × 100"],
"d8":["Sales − Expenses","销售额 − 费用","營收 − 費用","매출 − 비용","Ventas − Gastos","Ventes − Charges","Vendas − Despesas","Penjualan − Biaya","Umsatz − Kosten","ยอดขาย − ค่าใช้จ่าย"],
"d9":["Gross profit ÷ Sales × 100","毛利润 ÷ 销售额 × 100","毛利 ÷ 營收 × 100","매출총이익 ÷ 매출 × 100","Beneficio bruto ÷ Ventas × 100","Marge brute en valeur ÷ Ventes × 100","Lucro bruto ÷ Vendas × 100","Laba kotor ÷ Penjualan × 100","Rohertrag ÷ Umsatz × 100","กำไรขั้นต้น ÷ ยอดขาย × 100"],
"d10":["Sales ↑ · Expenses ↑↑ · Net profit ↓","销售额 ↑ · 费用 ↑↑ · 净利润 ↓","營收 ↑ · 費用 ↑↑ · 淨利 ↓","매출 ↑ · 비용 ↑↑ · 순이익 ↓","Ventas ↑ · Gastos ↑↑ · Beneficio neto ↓","Ventes ↑ · Charges ↑↑ · Bénéfice net ↓","Vendas ↑ · Despesas ↑↑ · Lucro líquido ↓","Penjualan ↑ · Biaya ↑↑ · Laba bersih ↓","Umsatz ↑ · Kosten ↑↑ · Nettogewinn ↓","ยอดขาย ↑ · ค่าใช้จ่าย ↑↑ · กำไรสุทธิ ↓"],
"d11":["Annual return on equity.","股东权益的年回报率。","股東權益年報酬率。","자기자본의 연간 수익률.","Rentabilidad anual del capital propio.","Rentabilité annuelle des capitaux propres.","Retorno anual sobre o patrimônio.","Imbal hasil tahunan ekuitas.","Jahresrendite des Eigenkapitals.","ผลตอบแทนต่อส่วนของผู้ถือหุ้นต่อปี"],
"d12":["Assets − Liabilities","资产 − 负债","資產 − 負債","자산 − 부채","Activos − Pasivos","Actif − Dettes","Ativos − Passivos","Aset − Liabilitas","Vermögen − Verbindlichkeiten","สินทรัพย์ − หนี้สิน"],
"d13":["Equity ÷ Assets × 100","股东权益 ÷ 资产 × 100","股東權益 ÷ 資產 × 100","자기자본 ÷ 자산 × 100","Capital propio ÷ Activos × 100","Capitaux propres ÷ Actif × 100","Patrimônio líquido ÷ Ativos × 100","Ekuitas ÷ Aset × 100","Eigenkapital ÷ Vermögen × 100","ส่วนของผู้ถือหุ้น ÷ สินทรัพย์ × 100"],
"d14":["When does the money actually come in or go out?","现金实际何时流入、流出？","現金何時真的流入、流出？","돈이 실제로 언제 들어오고 나갈까?","¿Cuándo entra o sale el dinero?","Quand l’argent entre-t-il ou sort-il ?","Quando o dinheiro entra ou sai de fato?","Kapan uang benar-benar masuk atau keluar?","Wann fließt tatsächlich Geld?","เงินเข้าออกจริงเมื่อไหร่"],
"d15":["Market value above book value.","市价高于账面价值的部分。","市價高於帳面價值的部分。","시가가 장부가보다 높은 부분.","Valor de mercado sobre el contable.","Excédent de valeur sur le prix comptable.","Valor de mercado acima do contábil.","Selisih lebih nilai pasar atas nilai buku.","Marktwert über Buchwert.","ส่วนที่มูลค่าตลาดสูงกว่ามูลค่าบัญชี"],
"d16":["A cushion in case your estimate is off.","给估值误差留点余地。","替估值誤差留些空間。","추정이 틀릴 때를 위한 여유.","Un colchón por si falla tu estimación.","Une marge en cas d’erreur d’estimation.","Uma folga se a estimativa falhar.","Cadangan jika taksiran meleset.","Ein Puffer für Schätzfehler.","เผื่อไว้หากประเมินผิด"],
"d17":["Don’t put all your eggs in one basket.","别把鸡蛋都放在一个篮子里。","別把雞蛋全放在同一個籃子裡。","달걀을 한 바구니에 다 담지 않기.","No pongas todos los huevos en una cesta.","Ne mets pas tous tes œufs dans le même panier.","Não ponha todos os ovos na mesma cesta.","Jangan taruh semua telur di satu keranjang.","Nicht alle Eier in einen Korb legen.","อย่าใส่ไข่ทุกฟองไว้ในตะกร้าเดียว"],
"d18":["A strength others struggle to copy.","别人很难模仿的优势。","別人難以模仿的優勢。","다른 회사가 따라 하기 어려운 강점.","Una fortaleza difícil de copiar.","Une force difficile à imiter.","Uma força difícil de copiar.","Kekuatan yang sulit ditiru.","Eine schwer kopierbare Stärke.","จุดแข็งที่คู่แข่งเลียนแบบยาก"],
"all":["All","全部","全部","전체","Todo","Tout","Tudo","Semua","Alle","ทั้งหมด"],
"soon":["Coming soon","即将登场","即將登場","곧 등장","Próximamente","À venir","Em breve","Segera","Demnächst","เร็ว ๆ นี้"],
"empty":["Try another word.","换个词试试。","換個詞試試。","다른 말을 찾아봐요.","Prueba otra palabra.","Essaie un autre mot.","Tente outra palavra.","Coba kata lain.","Versuch ein anderes Wort.","ลองค้นคำอื่น"],
"source":["Sources","来源","來源","출처","Fuentes","Sources","Fontes","Sumber","Quellen","แหล่งอ้างอิง"],
"original":["Japanese original","日文原版","日文原版","일본어 원문","Original en japonés","Original japonais","Original em japonês","Versi Jepang","Japanisches Original","ต้นฉบับญี่ปุ่น"],
"ask":["What does that mean?","这是什么意思呀？","這是什麼意思呀？","그게 무슨 뜻이야?","¿Qué significa?","Ça veut dire quoi ?","O que significa?","Apa artinya?","Was heißt das?","แปลว่าอะไรเหรอ"],
"up":["The Nikkei rose. Let’s check the numbers!","日经涨了，一起看看数字！","日經漲了，一起看看數字！","닛케이가 올랐어. 같이 숫자를 보자!","Subió el Nikkei. ¡Miremos los datos!","Le Nikkei monte. Regardons les chiffres !","O Nikkei subiu. Vamos ver os números!","Nikkei naik. Yuk, lihat angkanya!","Der Nikkei steigt. Schauen wir auf die Zahlen!","นิกเคอิขึ้นแล้ว มาดูตัวเลขกัน"],
"down":["The Nikkei fell. Let’s see why together.","日经跌了，一起来看看原因。","日經跌了，一起來看看原因。","닛케이가 내렸어. 이유를 같이 보자.","Bajó el Nikkei. Veamos por qué.","Le Nikkei baisse. Regardons pourquoi.","O Nikkei caiu. Vamos ver por quê.","Nikkei turun. Cari tahu alasannya, yuk.","Der Nikkei fällt. Schauen wir gemeinsam, warum.","นิกเคอิลดลง มาดูเหตุผลกัน"],
"audio":["Audio unavailable","无法播放","無法播放","재생 불가","Audio no disponible","Audio indisponible","Áudio indisponível","Audio tidak tersedia","Audio nicht verfügbar","เล่นเสียงไม่ได้"],
"note0":["Price alone won’t tell you the company’s size. Count the shares, too.","别只看股价，也要看股数。","別只看股價，也要看股數。","주가만 말고 주식 수도 봐야 해.","Mira también cuántas acciones hay.","Regarde aussi le nombre d’actions.","Olhe também a quantidade de ações.","Lihat juga jumlah saham.","Schau auch auf die Zahl der Aktien.","ดูจำนวนหุ้นด้วยนะ"],
"note1":["Earnings per share aren’t all paid out as dividends.","每股收益不一定都用来分红。","每股盈餘不一定全數配息。","주당 이익 전부가 배당은 아니야.","No todo se reparte en dividendos.","Tout n’est pas versé en dividendes.","Nem tudo vira dividendo.","Tidak semuanya dibayar sebagai dividen.","Nicht alles wird als Dividende ausgezahlt.","กำไรไม่ได้จ่ายเป็นปันผลทั้งหมด"],
"note2":["A P/E of 16 doesn’t promise payback in 16 years. Earnings change.","16倍不代表16年就能回本，利润会变。","16倍不代表16年就能回本，獲利會變。","16배라고 16년 만에 회수된다는 뜻은 아니야. 이익은 변해.","Un PER de 16 no garantiza recuperar el dinero en 16 años. Los beneficios varían.","Un PER de 16 ne garantit pas un retour en 16 ans. Les bénéfices varient.","P/L de 16 não garante retorno em 16 anos. O lucro muda.","PER 16 bukan jaminan balik modal dalam 16 tahun. Laba berubah.","Ein KGV von 16 garantiert keine Rückzahlung in 16 Jahren. Gewinne ändern sich.","P/E 16 ไม่ได้แปลว่าจะคืนทุนใน 16 ปี กำไรเปลี่ยนแปลงได้"],
"note3":["A forecast isn’t a promise. But it can give us something to look forward to.","预测不是承诺，但值得期待。","預測不是承諾，但讓人有了期待。","전망은 약속이 아니지만 설렐 수는 있어.","Un pronóstico no es una promesa, pero nos ilusiona.","Une prévision n’est pas une promesse, mais elle fait rêver.","Uma projeção não é promessa, mas dá esperança.","Proyeksi bukan janji, tapi bisa membuat kita bersemangat.","Eine Prognose ist kein Versprechen. Freuen darf man sich trotzdem.","ประมาณการไม่ใช่คำสัญญา แต่ก็ทำให้เรามีเรื่องให้ตั้งตารอ"],
"note4":["Assets − Liabilities = Net assets","资产 − 负债 = 净资产","資產 − 負債 = 淨資產","자산 − 부채 = 순자산","Activos − Pasivos = Activos netos","Actif − Dettes = Actif net","Ativos − Passivos = Ativos líquidos","Aset − Liabilitas = Aset neto","Vermögen − Verbindlichkeiten = Nettovermögen","สินทรัพย์ − หนี้สิน = สินทรัพย์สุทธิ"],
"note5":["PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5","PER = 7 · PBR = 0.5"],
"note6":["A · Earnings growth (%) = 20% ↔ B · Earnings growth (%) = 10%","A · 利润增长率 (%) = 20% ↔ B · 利润增长率 (%) = 10%","A · 獲利成長率 (%) = 20% ↔ B · 獲利成長率 (%) = 10%","A · 이익 성장률 (%) = 20% ↔ B · 이익 성장률 (%) = 10%","A · Crecimiento del beneficio (%) = 20% ↔ B · Crecimiento del beneficio (%) = 10%","A · Croissance du bénéfice (%) = 20% ↔ B · Croissance du bénéfice (%) = 10%","A · Crescimento do lucro (%) = 20% ↔ B · Crescimento do lucro (%) = 10%","A · Pertumbuhan laba (%) = 20% ↔ B · Pertumbuhan laba (%) = 10%","A · Gewinnwachstum (%) = 20% ↔ B · Gewinnwachstum (%) = 10%","A · การเติบโตของกำไร (%) = 20% ↔ B · การเติบโตของกำไร (%) = 10%"],
"note7":["Annual dividend per share = ¥30 · Share price = ¥1,000","每股年股息 = ¥30 · 股价 = ¥1,000","每股年股利 = ¥30 · 股價 = ¥1,000","연간 주당 배당금 = ¥30 · 주가 = ¥1,000","Dividendo anual por acción = ¥30 · Precio por acción = ¥1,000","Dividende annuel par action = ¥30 · Cours = ¥1,000","Dividendo anual por ação = ¥30 · Cotação = ¥1,000","Dividen tahunan per saham = ¥30 · Harga saham = ¥1,000","Jahresdividende je Aktie = ¥30 · Aktienkurs = ¥1,000","เงินปันผลต่อหุ้นต่อปี = ¥30 · ราคาหุ้น = ¥1,000"],
"note8":["Hoshino · Sales ¥1,000 → Gross profit ¥500 → Operating profit ¥50 → Ordinary profit ¥45 → Net profit ≈ ¥30","Hoshino · 销售额 ¥1,000 → 毛利润 ¥500 → 营业利润 ¥50 → 经常利润 ¥45 → 净利润 ≈ ¥30","Hoshino · 營收 ¥1,000 → 毛利 ¥500 → 營業利益 ¥50 → 經常利益 ¥45 → 淨利 ≈ ¥30","Hoshino · 매출 ¥1,000 → 매출총이익 ¥500 → 영업이익 ¥50 → 경상이익 ¥45 → 순이익 ≈ ¥30","Hoshino · Ventas ¥1,000 → Beneficio bruto ¥500 → Beneficio operativo ¥50 → Resultado ordinario ¥45 → Beneficio neto ≈ ¥30","Hoshino · Ventes ¥1,000 → Marge brute en valeur ¥500 → Résultat d’exploitation ¥50 → Résultat courant ¥45 → Bénéfice net ≈ ¥30","Hoshino · Vendas ¥1,000 → Lucro bruto ¥500 → Lucro operacional ¥50 → Lucro recorrente ¥45 → Lucro líquido ≈ ¥30","Hoshino · Penjualan ¥1,000 → Laba kotor ¥500 → Laba usaha ¥50 → Laba biasa ¥45 → Laba bersih ≈ ¥30","Hoshino · Umsatz ¥1,000 → Rohertrag ¥500 → Betriebsergebnis ¥50 → Ordentliches Ergebnis ¥45 → Nettogewinn ≈ ¥30","Hoshino · ยอดขาย ¥1,000 → กำไรขั้นต้น ¥500 → กำไรจากการดำเนินงาน ¥50 → กำไรปกติ ¥45 → กำไรสุทธิ ≈ ¥30"],
"note9":["Sales ¥1,000 → Gross profit ¥500","销售额 ¥1,000 → 毛利润 ¥500","營收 ¥1,000 → 毛利 ¥500","매출 ¥1,000 → 매출총이익 ¥500","Ventas ¥1,000 → Beneficio bruto ¥500","Ventes ¥1,000 → Marge brute en valeur ¥500","Vendas ¥1,000 → Lucro bruto ¥500","Penjualan ¥1,000 → Laba kotor ¥500","Umsatz ¥1,000 → Rohertrag ¥500","ยอดขาย ¥1,000 → กำไรขั้นต้น ¥500"],
"note10":["Hoshino is preparing ten more stores. Opening and support costs are up.","星野杂货筹备十家新店，开店和总部支援成本增加。","星野雜貨籌備十家新店，開店和總部支援成本增加。","호시노 잡화가 새 점포 10곳을 준비하며 개점과 지원 비용이 늘었어요.","Hoshino prepara diez tiendas y aumentan los gastos de apertura y apoyo.","Hoshino prépare dix boutiques. Les frais d’ouverture et de soutien augmentent.","A Hoshino prepara dez lojas e aumenta os gastos de abertura e suporte.","Hoshino menyiapkan sepuluh toko. Biaya pembukaan dan dukungan naik.","Zehn neue Läden kosten Hoshino Geld für Eröffnung und Betreuung.","โฮชิโนะกำลังเตรียมเปิดสิบสาขา ค่าเปิดร้านและสนับสนุนจึงสูงขึ้น"],
"note11":["Equity A = B · Net profit B > A","股东权益 A = B · 净利润 B > A","股東權益 A = B · 淨利 B > A","자기자본 A = B · 순이익 B > A","Capital propio A = B · Beneficio neto B > A","Capitaux propres A = B · Bénéfice net B > A","Patrimônio líquido A = B · Lucro líquido B > A","Ekuitas A = B · Laba bersih B > A","Eigenkapital A = B · Nettogewinn B > A","ส่วนของผู้ถือหุ้น A = B · กำไรสุทธิ B > A"],
"note12":["BPS = Net assets ÷ Shares outstanding","BPS = 净资产 ÷ 发行股数","BPS = 淨資產 ÷ 發行股數","BPS = 순자산 ÷ 발행 주식 수","BPS = Activos netos ÷ Acciones en circulación","BPS = Actif net ÷ Actions en circulation","BPS = Ativos líquidos ÷ Ações em circulação","BPS = Aset neto ÷ Saham beredar","BPS = Nettovermögen ÷ Aktienanzahl","BPS = สินทรัพย์สุทธิ ÷ จำนวนหุ้น"],
"note13":["Equity ¥7,000,000,000 · Assets ¥10,000,000,000","股东权益 ¥7,000,000,000 · 资产 ¥10,000,000,000","股東權益 ¥7,000,000,000 · 資產 ¥10,000,000,000","자기자본 ¥7,000,000,000 · 자산 ¥10,000,000,000","Capital propio ¥7,000,000,000 · Activos ¥10,000,000,000","Capitaux propres ¥7,000,000,000 · Actif ¥10,000,000,000","Patrimônio líquido ¥7,000,000,000 · Ativos ¥10,000,000,000","Ekuitas ¥7,000,000,000 · Aset ¥10,000,000,000","Eigenkapital ¥7,000,000,000 · Vermögen ¥10,000,000,000","ส่วนของผู้ถือหุ้น ¥7,000,000,000 · สินทรัพย์ ¥10,000,000,000"],
"note14":["A sale today can bring in cash next month.","今天卖出，下个月才收到钱。","今天賣出，下個月才收到錢。","오늘 팔아도 돈은 다음 달에 들어올 수 있어.","Puedes vender hoy y cobrar el mes que viene.","On peut vendre aujourd’hui et être payé le mois prochain.","Pode vender hoje e receber só no próximo mês.","Terjual hari ini, uangnya bisa masuk bulan depan.","Heute verkauft, erst nächsten Monat bezahlt.","ขายวันนี้อาจได้เงินเดือนหน้า"],
"note15":["Before tax and selling costs.","未扣税费和出售成本。","未扣稅費與出售成本。","세금과 매각 비용 차감 전.","Antes de impuestos y gastos de venta.","Avant impôts et frais de vente.","Antes de impostos e despesas de venda.","Sebelum pajak dan biaya penjualan.","Vor Steuern und Verkaufskosten.","ก่อนหักภาษีและค่าใช้จ่ายขาย"],
"note16":["Valuation ¥1,000 · Share price ¥700","估值 ¥1,000 · 股价 ¥700","估值 ¥1,000 · 股價 ¥700","가치 평가 ¥1,000 · 주가 ¥700","Valoración ¥1,000 · Precio por acción ¥700","Valorisation ¥1,000 · Cours ¥700","Avaliação ¥1,000 · Cotação ¥700","Valuasi ¥1,000 · Harga saham ¥700","Bewertung ¥1,000 · Aktienkurs ¥700","การประเมินมูลค่า ¥1,000 · ราคาหุ้น ¥700"],
"note17":["One stock falls 20%. Compare holding just that stock with five equal holdings.","一只股票跌20%，比较只持有它和等额持有五只的情况。","一檔股票跌20%，比較只持有它和等額持有五檔的情況。","한 종목이 20% 하락했을 때 한 종목과 다섯 종목 균등 보유를 비교해 봐.","Una acción cae un 20 %. Compara tener solo esa acción con cinco a partes iguales.","Un titre perd 20 %. Compare ce titre seul à cinq titres à parts égales.","Uma ação cai 20%. Compare só essa ação com cinco em partes iguais.","Satu saham turun 20%. Bandingkan satu saham dengan lima saham berbobot sama.","Eine Aktie fällt um 20 %. Vergleiche diese allein mit fünf gleich gewichteten Aktien.","หุ้นตัวหนึ่งลด 20% ลองเทียบถือแค่ตัวนี้กับถือห้าตัวเท่า ๆ กัน"],
"note18":["Why do people still choose the bunny notebook when there’s a cheaper copy?","有便宜的仿款，为什么还选兔子笔记本呢？","有便宜的仿款，為什麼還選兔子筆記本呢？","싼 모방품이 있어도 왜 토끼 노트를 고를까?","¿Por qué eligen el cuaderno del conejo si hay una copia barata?","Pourquoi choisir le cahier lapin malgré une copie moins chère ?","Por que escolher o caderno de coelho se há uma cópia barata?","Kenapa tetap memilih buku kelinci meski ada tiruan lebih murah?","Warum das Hasenheft wählen, wenn es eine billigere Kopie gibt?","ทำไมยังเลือกสมุดกระต่ายทั้งที่มีของเลียนแบบถูกกว่า"],
"off":["Official site","官方网站","官方網站","공식 사이트","Sitio oficial","Site officiel","Site oficial","Situs resmi","Offizielle Website","เว็บไซต์ทางการ"],
"readby":["Page guide","本页导读","本頁導讀","페이지 안내","Guía de página","Repères de lecture","Guia de leitura","Panduan halaman","Lesehilfe","คำแนะนำการอ่าน"],
"page0":["“I’ve been waiting for you, Luna.”","“一直在等你呢，露娜。”","「一直在等妳呢，露娜。」","“기다렸어요, 루나.”","«Te esperaba, Luna».","« Je t’attendais, Luna. »","“Estava esperando você, Luna.”","“Ibu menunggumu, Luna.”","„Ich habe auf dich gewartet, Luna.“","“ครูรออยู่นะ ลูน่า”"],
"page1":["A box of moon-shaped charms.","一盒月亮饰品。","一盒月亮飾品。","달 장식이 담긴 상자.","Una caja de adornos de luna.","Un écrin de bijoux en forme de lune.","Uma caixa de enfeites de lua.","Kotak aksesori berbentuk bulan.","Eine Schachtel mit Mondschmuck.","กล่องเครื่องประดับรูปดวงจันทร์"],
"page2":["“I found it! The company that made my bunny!”","“找到了！就是做这只兔子的公司！”","「找到了！就是做這隻兔子的公司！」","“찾았다! 토끼를 만든 회사!”","«¡Encontré la empresa de mi conejito!»","« J’ai trouvé la société de mon lapin ! »","“Achei a empresa do meu coelhinho!”","“Ketemu! Perusahaan pembuat kelinciku!”","„Gefunden! Die Firma meines Häschens!“","“เจอแล้ว บริษัทที่ทำน้องกระต่าย!”"],
"page3":["“I could hear you from the hallway.”","“走廊里都能听见你的声音。”","「走廊上都聽得到妳的聲音。」","“복도까지 목소리가 들렸어.”","«Te oí desde el pasillo».","« Je t’entendais du couloir. »","“Ouvi sua voz lá do corredor.”","“Suaramu terdengar sampai lorong.”","„Ich hab dich bis auf den Flur gehört.“","“ได้ยินไปถึงทางเดินเลยนะ”"],
"page4":["“I don’t think bunnies make that sound…”","“兔子好像不会这样叫吧……”","「兔子應該不會這樣叫吧……」","“토끼는 그런 소리 안 낼 텐데…”","«Los conejos no suenan así…»","« Un lapin ne fait pas ce bruit… »","“Coelhos não fazem esse som…”","“Kelinci tidak bersuara begitu…”","„So klingt doch kein Hase …“","“กระต่ายคงไม่ร้องแบบนั้นนะ…”"],
"page5":["“Which end do you like, the head or the tail?”","“你喜欢头还是尾巴？”","「妳喜歡頭還是尾巴？」","“머리랑 꼬리, 어디가 좋아?”","«¿Cabeza o cola?»","« Tu préfères la tête ou la queue ? »","“Prefere a cabeça ou o rabo?”","“Mau kepala atau ekor?”","„Kopf oder Schwanz, was magst du lieber?“","“ชอบหัวหรือหางเหรอ”"],
"page6":["“Shall we get one more? This one’s for you.”","“再买一个？这次是给你的。”","「再買一個？這次是給妳的。」","“하나 더 살까? 이번엔 네 몫이야.”","«¿Otro? Esta vez para ti».","« On en reprend un ? Pour toi, cette fois. »","“Mais um? Agora é pra você.”","“Beli satu lagi? Kali ini buatmu.”","„Noch eins? Diesmal für dich.“","“ซื้ออีกชิ้นไหม คราวนี้ของเธอนะ”"],
"gift":["Luna gives Shiori the second bunny notebook as a thank-you.","露娜把第二本兔子笔记本送给栞，向她道谢。","露娜把第二本兔子筆記本送給栞，向她道謝。","루나는 고마운 마음을 담아 두 번째 토끼 노트를 시오리에게 건네요.","Luna le da a Shiori el segundo cuaderno de conejos para darle las gracias.","Pour la remercier, Luna offre le deuxième cahier lapin à Shiori.","Luna dá o segundo caderno de coelho a Shiori para agradecer.","Luna menghadiahkan buku kelinci kedua kepada Shiori sebagai ucapan terima kasih.","Zum Dank schenkt Luna Shiori das zweite Hasenheft.","ลูน่ามอบสมุดกระต่ายเล่มที่สองให้ชิโอริแทนคำขอบคุณ"],
"shop":["Hoshino sells stationery and home goods, too.","星野杂货还卖文具和生活用品。","星野雜貨也賣文具和生活用品。","호시노 잡화는 문구와 생활용품도 팔아요.","Hoshino también vende papelería y artículos del hogar.","Hoshino vend aussi de la papeterie et des articles de maison.","A Hoshino também vende papelaria e utensílios domésticos.","Hoshino juga menjual alat tulis dan peralatan rumah.","Hoshino verkauft auch Schreibwaren und Haushaltsartikel.","โฮชิโนะขายเครื่องเขียนและของใช้ในบ้านด้วย"],
"tummy":["Luna’s stomach rumbles in the middle of revision.","复习到一半，露娜肚子咕咕叫了。","複習到一半，露娜的肚子咕嚕叫了。","복습하다가 루나의 배에서 꼬르륵.","A Luna le rugen las tripas en pleno repaso.","En pleine révision, le ventre de Luna gargouille.","A barriga da Luna ronca no meio da revisão.","Perut Luna berbunyi saat mengulang pelajaran.","Mitten beim Lernen knurrt Lunas Magen.","ท้องของลูน่าร้องระหว่างทบทวนบทเรียน"],
"share":["Luna gives Shiori the half with more sweet bean paste.","露娜把红豆馅多的那半给栞。","露娜把紅豆餡多的那半給栞。","루나는 팥이 더 많은 쪽을 시오리에게 줘요.","Luna le da a Shiori la mitad con más relleno.","Luna donne à Shiori la moitié la plus garnie.","Luna dá a Shiori a metade com mais recheio.","Luna memberikan bagian dengan isian lebih banyak kepada Shiori.","Shiori bekommt von Luna die Hälfte mit mehr Bohnenpaste.","ลูน่าให้ชิโอริกินครึ่งที่มีไส้ถั่วแดงมากกว่า"],
"gone":["“You’ve finished already?”","“已经吃完了？”","「已經吃完了？」","“벌써 다 먹었어?”","«¿Ya terminaste?»","« Tu as déjà fini ? »","“Já acabou?”","“Sudah habis?”","„Schon aufgegessen?“","“กินหมดแล้วเหรอ”"],
"part":["A share is a small piece of a company.","一股是公司的一小份。","一股是公司的一小份。","주식 한 주는 회사의 한 조각이야.","Una acción es una parte de una empresa.","Une action est une petite part d’entreprise.","Uma ação é uma pequena parte da empresa.","Saham adalah bagian kecil dari perusahaan.","Eine Aktie ist ein kleiner Teil eines Unternehmens.","หุ้นหนึ่งหุ้นคือส่วนเล็ก ๆ ของบริษัท"],
"star":["They put a star on the tree.","大家一起把星星挂上树。","大家一起把星星掛上樹。","트리에 별을 달아요.","Ponen la estrella en el árbol.","Elles posent l’étoile sur le sapin.","Elas colocam a estrela na árvore.","Mereka memasang bintang di pohon.","Sie schmücken den Baum mit einem Stern.","ทุกคนประดับดาวบนต้นคริสต์มาส"],
"pen":["Shiori chose a three-colour pen anyone could use.","栞选了一支谁都能用的三色圆珠笔。","栞挑了一支誰都能用的三色原子筆。","시오리는 누구나 쓸 수 있는 삼색 볼펜을 골랐어요.","Shiori eligió un bolígrafo de tres colores para cualquiera.","Shiori a choisi un stylo trois couleurs qui servira à tout le monde.","Shiori escolheu uma caneta de três cores que qualquer um pode usar.","Shiori memilih pena tiga warna yang bisa dipakai siapa pun.","Shiori wählte einen Dreifarbkuli, den alle gebrauchen können.","ชิโอริเลือกปากกาสามสีที่ใครก็ใช้ได้"],
"room":["Those expenses pay for the lights and the staff who helped us.","这些费用点亮店里的灯，也支付店员的工资。","這些費用點亮店裡的燈，也支付店員的薪水。","비용이 매장의 조명과 직원의 월급이 돼요.","Esos gastos pagan las luces y los sueldos.","Ces frais paient l’éclairage et les salaires.","Esses gastos pagam a luz e os salários.","Biaya itu untuk lampu dan gaji karyawan.","Diese Kosten bezahlen Licht und Gehälter.","ค่าใช้จ่ายเหล่านี้คือค่าไฟและเงินเดือนพนักงาน"],
"costs":["Stock, rent and wages all cost money.","进货、租金和工资都是成本。","進貨、租金和薪水都是成本。","매입비, 임대료, 급여 모두 비용이에요.","Compras, alquiler y sueldos cuestan dinero.","Achats, loyer et salaires sont des coûts.","Compras, aluguel e salários têm custo.","Belanja barang, sewa, dan gaji butuh uang.","Einkauf, Miete und Löhne kosten Geld.","ค่าสินค้า ค่าเช่า และเงินเดือนล้วนเป็นต้นทุน"],
"e0":["Ep. 0","第0话","第0話","0화","Ep. 0","Ép. 0","Ep. 0","Ep. 0","Folge 0","ตอนที่ 0"],
"e1":["Ep. 1","第1话","第1話","1화","Ep. 1","Ép. 1","Ep. 1","Ep. 1","Folge 1","ตอนที่ 1"],
"e2":["Ep. 2","第2话","第2話","2화","Ep. 2","Ép. 2","Ep. 2","Ep. 2","Folge 2","ตอนที่ 2"],
"e3":["Ep. 3","第3话","第3話","3화","Ep. 3","Ép. 3","Ep. 3","Ep. 3","Folge 3","ตอนที่ 3"],
"e4":["Ep. 4","第4话","第4話","4화","Ep. 4","Ép. 4","Ep. 4","Ep. 4","Folge 4","ตอนที่ 4"],
"e5":["Ep. 5","第5话","第5話","5화","Ep. 5","Ép. 5","Ep. 5","Ep. 5","Folge 5","ตอนที่ 5"],
"e6":["Ep. 6","第6话","第6話","6화","Ep. 6","Ép. 6","Ep. 6","Ep. 6","Folge 6","ตอนที่ 6"],
"e7":["Ep. 7","第7话","第7話","7화","Ep. 7","Ép. 7","Ep. 7","Ep. 7","Folge 7","ตอนที่ 7"],
"e8":["Ep. 8","第8话","第8話","8화","Ep. 8","Ép. 8","Ep. 8","Ep. 8","Folge 8","ตอนที่ 8"],
"e9":["Ep. 9","第9话","第9話","9화","Ep. 9","Ép. 9","Ep. 9","Ep. 9","Folge 9","ตอนที่ 9"],
"e10":["Ep. 10","第10话","第10話","10화","Ep. 10","Ép. 10","Ep. 10","Ep. 10","Folge 10","ตอนที่ 10"],
"e11":["Ep. 11","第11话","第11話","11화","Ep. 11","Ép. 11","Ep. 11","Ep. 11","Folge 11","ตอนที่ 11"],
"e12":["Ep. 12","第12话","第12話","12화","Ep. 12","Ép. 12","Ep. 12","Ep. 12","Folge 12","ตอนที่ 12"],
"e13":["Ep. 13","第13话","第13話","13화","Ep. 13","Ép. 13","Ep. 13","Ep. 13","Folge 13","ตอนที่ 13"],
"e14":["Ep. 14","第14话","第14話","14화","Ep. 14","Ép. 14","Ep. 14","Ep. 14","Folge 14","ตอนที่ 14"],
"title0":["Ep. 0 · Welcome to the club!","第0话 · 欢迎来到投资社！","第0話 · 歡迎來到投資社！","0화 · 투자부에 어서 와!","Ep. 0 · ¡Bienvenida al club!","Ép. 0 · Bienvenue au club !","Ep. 0 · Bem-vinda ao clube!","Ep. 0 · Selamat datang di klub!","Folge 0 · Willkommen im Club!","ตอนที่ 0 · ยินดีต้อนรับเข้าชมรม"],
"title1":["Ep. 1 · Start with what you love","第1话 · 从喜欢开始","第1話 · 從喜歡開始","1화 · 좋아하는 것부터","Ep. 1 · Empieza por lo que amas","Ép. 1 · Partir de ce qu’on aime","Ep. 1 · Comece pelo que ama","Ep. 1 · Mulai dari yang disuka","Folge 1 · Was ich liebe","ตอนที่ 1 · เริ่มจากสิ่งที่ชอบ"],
"title2":["Ep. 2 · Behind the shop","第2话 · 店铺的背后","第2話 · 店家的背後","2화 · 가게 너머","Ep. 2 · Detrás de la tienda","Ép. 2 · Derrière la boutique","Ep. 2 · Por trás da loja","Ep. 2 · Di balik toko","Folge 2 · Hinter dem Laden","ตอนที่ 2 · เบื้องหลังร้านค้า"],
"title3":["Ep. 3 · Sales aren’t profit?","第3话 · 销售额不是利润吗？","第3話 · 營收不是利潤嗎？","3화 · 매출이 이익 아니야?","Ep. 3 · ¿Ventas o ganancias?","Ép. 3 · Ventes ou bénéfice ?","Ep. 3 · Vendas ou lucro?","Ep. 3 · Penjualan bukan laba?","Folge 3 · Umsatz ist kein Gewinn?","ตอนที่ 3 · ยอดขายไม่ใช่กำไรเหรอ"],
"title4":["Ep. 4 · But sales went up!","第4话 · 明明销售额涨了？","第4話 · 營收明明增加了？","4화 · 매출은 늘었는데?","Ep. 4 · ¡Pero vendimos más!","Ép. 4 · Pourtant les ventes montent !","Ep. 4 · Mas as vendas subiram!","Ep. 4 · Padahal penjualan naik!","Folge 4 · Aber der Umsatz steigt!","ตอนที่ 4 · แต่ยอดขายเพิ่มนี่นา"],
"title5":["Ep. 5 · Is my bunny’s company okay?","第5话 · 小兔子的公司还好吗？","第5話 · 小兔子的公司還好嗎？","5화 · 토끼 회사는 괜찮아?","Ep. 5 · ¿Va bien la empresa de mi conejito?","Ép. 5 · La société de mon lapin va bien ?","Ep. 5 · A empresa do coelhinho vai bem?","Ep. 5 · Perusahaan kelinciku baik-baik saja?","Folge 5 · Geht’s der Hasenfirma gut?","ตอนที่ 5 · บริษัทของน้องกระต่ายโอเคไหม"],
"title6":["Ep. 6 · Just once or every time?","第6话 · 一次还是一直？","第6話 · 一次還是每次？","6화 · 한 번만? 계속?","Ep. 6 · ¿Una vez o siempre?","Ép. 6 · Une fois ou toujours ?","Ep. 6 · Uma vez ou sempre?","Ep. 6 · Sekali atau terus?","Folge 6 · Einmal oder immer?","ตอนที่ 6 · ครั้งเดียวหรือตลอดไป"],
"title7":["Ep. 7 · Let’s walk home together","第7话 · 一起回家吧","第7話 · 一起回家吧","7화 · 같이 집에 가자","Ep. 7 · Volvamos juntas","Ép. 7 · Rentrons ensemble","Ep. 7 · Vamos juntas pra casa","Ep. 7 · Pulang bareng, yuk","Folge 7 · Gehen wir zusammen heim","ตอนที่ 7 · กลับบ้านด้วยกันนะ"],
"title8":["Ep. 8 · The ¥1,000 staircase","第8话 · 一千日元的阶梯","第8話 · 一千日圓的階梯","8화 · 천 엔의 계단","Ep. 8 · La escalera de mil yenes","Ép. 8 · L’escalier de mille yens","Ep. 8 · A escada de mil ienes","Ep. 8 · Tangga seribu yen","Folge 8 · Die 1.000-Yen-Treppe","ตอนที่ 8 · บันไดพันเยน"],
"title9":["Ep. 9 · One slice, please!","第9话 · 请给我那一小块！","第9話 · 請給我那一小塊！","9화 · 한 조각 주세요!","Ep. 9 · ¡Una porción, por favor!","Ép. 9 · Une part, s’il vous plaît !","Ep. 9 · Uma fatia, por favor!","Ep. 9 · Satu potong, ya!","Folge 9 · Ein Stück, bitte!","ตอนที่ 9 · ขอชิ้นนั้นค่ะ"],
"title10":["Ep. 10 · After profits fall","第10话 · 利润下降之后","第10話 · 獲利下滑之後","10화 · 이익이 줄어든 뒤","Ep. 10 · Tras caer las ganancias","Ép. 10 · Après la baisse des bénéfices","Ep. 10 · Depois da queda do lucro","Ep. 10 · Setelah laba turun","Folge 10 · Wenn Gewinne sinken","ตอนที่ 10 · หลังจากกำไรลดลง"],
"title11":["Ep. 11 · Another bunny!","第11话 · 又多了一只兔子。","第11話 · 又多了一隻兔子。","11화 · 토끼가 늘었어","Ep. 11 · ¡Otro conejito!","Ép. 11 · Un lapin de plus !","Ep. 11 · Mais um coelhinho!","Ep. 11 · Kelinci bertambah!","Folge 11 · Noch ein Häschen!","ตอนที่ 11 · กระต่ายเพิ่มอีกตัวแล้ว"],
"title12":["Ep. 12 · Which year do you see?","第12话 · 你看的是哪一年？","第12話 · 你看的是哪一年？","12화 · 어느 때를 보고 있니?","Ep. 12 · ¿Qué año estás mirando?","Ép. 12 · Quelle année regardes-tu ?","Ep. 12 · Você olha para qual ano?","Ep. 12 · Tahun mana yang dilihat?","Folge 12 · Welches Jahr siehst du?","ตอนที่ 12 · มองปีไหนอยู่นะ"],
"title13":["Ep. 13 · Three on the way home","第13话 · 三个人的放学路","第13話 · 三個人的放學路","13화 · 셋이서 가는 길","Ep. 13 · Las tres de vuelta","Ép. 13 · À trois sur le chemin","Ep. 13 · Nós três voltando","Ep. 13 · Pulang bertiga","Folge 13 · Zu dritt nach Hause","ตอนที่ 13 · ทางกลับบ้านของเราสามคน"],
"title14":["Ep. 14 · Can’t wait for tomorrow","第14话 · 期待未来","第14話 · 期待未來","14화 · 설레는 미래","Ep. 14 · Ilusión por el futuro","Ép. 14 · Hâte de voir demain","Ep. 14 · Animadas com o futuro","Ep. 14 · Tak sabar menanti esok","Folge 14 · Vorfreude auf morgen","ตอนที่ 14 · ตื่นเต้นกับวันพรุ่งนี้"],
"meta0":["Ep. 0 · Welcome to the club! · LUNA Academy · Investment Club","第0话 · 欢迎来到投资社！ · LUNA学园 · 投资社","第0話 · 歡迎來到投資社！ · LUNA學園 · 投資社","0화 · 투자부에 어서 와! · LUNA 학원 · 투자부","Ep. 0 · ¡Bienvenida al club! · Academia LUNA · Club de inversión","Ép. 0 · Bienvenue au club ! · Académie LUNA · Club d’investissement","Ep. 0 · Bem-vinda ao clube! · Academia LUNA · Clube de investimentos","Ep. 0 · Selamat datang di klub! · Akademi LUNA · Klub Investasi","Folge 0 · Willkommen im Club! · LUNA-Akademie · Investmentclub","ตอนที่ 0 · ยินดีต้อนรับเข้าชมรม · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta1":["Ep. 1 · Start with what you love · LUNA Academy · Investment Club","第1话 · 从喜欢开始 · LUNA学园 · 投资社","第1話 · 從喜歡開始 · LUNA學園 · 投資社","1화 · 좋아하는 것부터 · LUNA 학원 · 투자부","Ep. 1 · Empieza por lo que amas · Academia LUNA · Club de inversión","Ép. 1 · Partir de ce qu’on aime · Académie LUNA · Club d’investissement","Ep. 1 · Comece pelo que ama · Academia LUNA · Clube de investimentos","Ep. 1 · Mulai dari yang disuka · Akademi LUNA · Klub Investasi","Folge 1 · Was ich liebe · LUNA-Akademie · Investmentclub","ตอนที่ 1 · เริ่มจากสิ่งที่ชอบ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta2":["Ep. 2 · Behind the shop · LUNA Academy · Investment Club","第2话 · 店铺的背后 · LUNA学园 · 投资社","第2話 · 店家的背後 · LUNA學園 · 投資社","2화 · 가게 너머 · LUNA 학원 · 투자부","Ep. 2 · Detrás de la tienda · Academia LUNA · Club de inversión","Ép. 2 · Derrière la boutique · Académie LUNA · Club d’investissement","Ep. 2 · Por trás da loja · Academia LUNA · Clube de investimentos","Ep. 2 · Di balik toko · Akademi LUNA · Klub Investasi","Folge 2 · Hinter dem Laden · LUNA-Akademie · Investmentclub","ตอนที่ 2 · เบื้องหลังร้านค้า · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta3":["Ep. 3 · Sales aren’t profit? · LUNA Academy · Investment Club","第3话 · 销售额不是利润吗？ · LUNA学园 · 投资社","第3話 · 營收不是利潤嗎？ · LUNA學園 · 投資社","3화 · 매출이 이익 아니야? · LUNA 학원 · 투자부","Ep. 3 · ¿Ventas o ganancias? · Academia LUNA · Club de inversión","Ép. 3 · Ventes ou bénéfice ? · Académie LUNA · Club d’investissement","Ep. 3 · Vendas ou lucro? · Academia LUNA · Clube de investimentos","Ep. 3 · Penjualan bukan laba? · Akademi LUNA · Klub Investasi","Folge 3 · Umsatz ist kein Gewinn? · LUNA-Akademie · Investmentclub","ตอนที่ 3 · ยอดขายไม่ใช่กำไรเหรอ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta4":["Ep. 4 · But sales went up! · LUNA Academy · Investment Club","第4话 · 明明销售额涨了？ · LUNA学园 · 投资社","第4話 · 營收明明增加了？ · LUNA學園 · 投資社","4화 · 매출은 늘었는데? · LUNA 학원 · 투자부","Ep. 4 · ¡Pero vendimos más! · Academia LUNA · Club de inversión","Ép. 4 · Pourtant les ventes montent ! · Académie LUNA · Club d’investissement","Ep. 4 · Mas as vendas subiram! · Academia LUNA · Clube de investimentos","Ep. 4 · Padahal penjualan naik! · Akademi LUNA · Klub Investasi","Folge 4 · Aber der Umsatz steigt! · LUNA-Akademie · Investmentclub","ตอนที่ 4 · แต่ยอดขายเพิ่มนี่นา · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta5":["Ep. 5 · Is my bunny’s company okay? · LUNA Academy · Investment Club","第5话 · 小兔子的公司还好吗？ · LUNA学园 · 投资社","第5話 · 小兔子的公司還好嗎？ · LUNA學園 · 投資社","5화 · 토끼 회사는 괜찮아? · LUNA 학원 · 투자부","Ep. 5 · ¿Va bien la empresa de mi conejito? · Academia LUNA · Club de inversión","Ép. 5 · La société de mon lapin va bien ? · Académie LUNA · Club d’investissement","Ep. 5 · A empresa do coelhinho vai bem? · Academia LUNA · Clube de investimentos","Ep. 5 · Perusahaan kelinciku baik-baik saja? · Akademi LUNA · Klub Investasi","Folge 5 · Geht’s der Hasenfirma gut? · LUNA-Akademie · Investmentclub","ตอนที่ 5 · บริษัทของน้องกระต่ายโอเคไหม · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta6":["Ep. 6 · Just once or every time? · LUNA Academy · Investment Club","第6话 · 一次还是一直？ · LUNA学园 · 投资社","第6話 · 一次還是每次？ · LUNA學園 · 投資社","6화 · 한 번만? 계속? · LUNA 학원 · 투자부","Ep. 6 · ¿Una vez o siempre? · Academia LUNA · Club de inversión","Ép. 6 · Une fois ou toujours ? · Académie LUNA · Club d’investissement","Ep. 6 · Uma vez ou sempre? · Academia LUNA · Clube de investimentos","Ep. 6 · Sekali atau terus? · Akademi LUNA · Klub Investasi","Folge 6 · Einmal oder immer? · LUNA-Akademie · Investmentclub","ตอนที่ 6 · ครั้งเดียวหรือตลอดไป · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta7":["Ep. 7 · Let’s walk home together · LUNA Academy · Investment Club","第7话 · 一起回家吧 · LUNA学园 · 投资社","第7話 · 一起回家吧 · LUNA學園 · 投資社","7화 · 같이 집에 가자 · LUNA 학원 · 투자부","Ep. 7 · Volvamos juntas · Academia LUNA · Club de inversión","Ép. 7 · Rentrons ensemble · Académie LUNA · Club d’investissement","Ep. 7 · Vamos juntas pra casa · Academia LUNA · Clube de investimentos","Ep. 7 · Pulang bareng, yuk · Akademi LUNA · Klub Investasi","Folge 7 · Gehen wir zusammen heim · LUNA-Akademie · Investmentclub","ตอนที่ 7 · กลับบ้านด้วยกันนะ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta8":["Ep. 8 · The ¥1,000 staircase · LUNA Academy · Investment Club","第8话 · 一千日元的阶梯 · LUNA学园 · 投资社","第8話 · 一千日圓的階梯 · LUNA學園 · 投資社","8화 · 천 엔의 계단 · LUNA 학원 · 투자부","Ep. 8 · La escalera de mil yenes · Academia LUNA · Club de inversión","Ép. 8 · L’escalier de mille yens · Académie LUNA · Club d’investissement","Ep. 8 · A escada de mil ienes · Academia LUNA · Clube de investimentos","Ep. 8 · Tangga seribu yen · Akademi LUNA · Klub Investasi","Folge 8 · Die 1.000-Yen-Treppe · LUNA-Akademie · Investmentclub","ตอนที่ 8 · บันไดพันเยน · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta9":["Ep. 9 · One slice, please! · LUNA Academy · Investment Club","第9话 · 请给我那一小块！ · LUNA学园 · 投资社","第9話 · 請給我那一小塊！ · LUNA學園 · 投資社","9화 · 한 조각 주세요! · LUNA 학원 · 투자부","Ep. 9 · ¡Una porción, por favor! · Academia LUNA · Club de inversión","Ép. 9 · Une part, s’il vous plaît ! · Académie LUNA · Club d’investissement","Ep. 9 · Uma fatia, por favor! · Academia LUNA · Clube de investimentos","Ep. 9 · Satu potong, ya! · Akademi LUNA · Klub Investasi","Folge 9 · Ein Stück, bitte! · LUNA-Akademie · Investmentclub","ตอนที่ 9 · ขอชิ้นนั้นค่ะ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta10":["Ep. 10 · After profits fall · LUNA Academy · Investment Club","第10话 · 利润下降之后 · LUNA学园 · 投资社","第10話 · 獲利下滑之後 · LUNA學園 · 投資社","10화 · 이익이 줄어든 뒤 · LUNA 학원 · 투자부","Ep. 10 · Tras caer las ganancias · Academia LUNA · Club de inversión","Ép. 10 · Après la baisse des bénéfices · Académie LUNA · Club d’investissement","Ep. 10 · Depois da queda do lucro · Academia LUNA · Clube de investimentos","Ep. 10 · Setelah laba turun · Akademi LUNA · Klub Investasi","Folge 10 · Wenn Gewinne sinken · LUNA-Akademie · Investmentclub","ตอนที่ 10 · หลังจากกำไรลดลง · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta11":["Ep. 11 · Another bunny! · LUNA Academy · Investment Club","第11话 · 又多了一只兔子。 · LUNA学园 · 投资社","第11話 · 又多了一隻兔子。 · LUNA學園 · 投資社","11화 · 토끼가 늘었어 · LUNA 학원 · 투자부","Ep. 11 · ¡Otro conejito! · Academia LUNA · Club de inversión","Ép. 11 · Un lapin de plus ! · Académie LUNA · Club d’investissement","Ep. 11 · Mais um coelhinho! · Academia LUNA · Clube de investimentos","Ep. 11 · Kelinci bertambah! · Akademi LUNA · Klub Investasi","Folge 11 · Noch ein Häschen! · LUNA-Akademie · Investmentclub","ตอนที่ 11 · กระต่ายเพิ่มอีกตัวแล้ว · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta12":["Ep. 12 · Which year do you see? · LUNA Academy · Investment Club","第12话 · 你看的是哪一年？ · LUNA学园 · 投资社","第12話 · 你看的是哪一年？ · LUNA學園 · 投資社","12화 · 어느 때를 보고 있니? · LUNA 학원 · 투자부","Ep. 12 · ¿Qué año estás mirando? · Academia LUNA · Club de inversión","Ép. 12 · Quelle année regardes-tu ? · Académie LUNA · Club d’investissement","Ep. 12 · Você olha para qual ano? · Academia LUNA · Clube de investimentos","Ep. 12 · Tahun mana yang dilihat? · Akademi LUNA · Klub Investasi","Folge 12 · Welches Jahr siehst du? · LUNA-Akademie · Investmentclub","ตอนที่ 12 · มองปีไหนอยู่นะ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta13":["Ep. 13 · Three on the way home · LUNA Academy · Investment Club","第13话 · 三个人的放学路 · LUNA学园 · 投资社","第13話 · 三個人的放學路 · LUNA學園 · 投資社","13화 · 셋이서 가는 길 · LUNA 학원 · 투자부","Ep. 13 · Las tres de vuelta · Academia LUNA · Club de inversión","Ép. 13 · À trois sur le chemin · Académie LUNA · Club d’investissement","Ep. 13 · Nós três voltando · Academia LUNA · Clube de investimentos","Ep. 13 · Pulang bertiga · Akademi LUNA · Klub Investasi","Folge 13 · Zu dritt nach Hause · LUNA-Akademie · Investmentclub","ตอนที่ 13 · ทางกลับบ้านของเราสามคน · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta14":["Ep. 14 · Can’t wait for tomorrow · LUNA Academy · Investment Club","第14话 · 期待未来 · LUNA学园 · 投资社","第14話 · 期待未來 · LUNA學園 · 投資社","14화 · 설레는 미래 · LUNA 학원 · 투자부","Ep. 14 · Ilusión por el futuro · Academia LUNA · Club de inversión","Ép. 14 · Hâte de voir demain · Académie LUNA · Club d’investissement","Ep. 14 · Animadas com o futuro · Academia LUNA · Clube de investimentos","Ep. 14 · Tak sabar menanti esok · Akademi LUNA · Klub Investasi","Folge 14 · Vorfreude auf morgen · LUNA-Akademie · Investmentclub","ตอนที่ 14 · ตื่นเต้นกับวันพรุ่งนี้ · โรงเรียน LUNA · ชมรมการลงทุน"],
"meta15":["Secret gift exchange · LUNA Academy · Investment Club","秘密交换礼物 · LUNA学园 · 投资社","祕密交換禮物 · LUNA學園 · 投資社","비밀 선물 교환 · LUNA 학원 · 투자부","Amigo secreto · Academia LUNA · Club de inversión","Cadeaux mystères · Académie LUNA · Club d’investissement","Amigo secreto · Academia LUNA · Clube de investimentos","Tukar kado rahasia · Akademi LUNA · Klub Investasi","Heimliches Wichteln · LUNA-Akademie · Investmentclub","แลกของขวัญลับ · โรงเรียน LUNA · ชมรมการลงทุน"]
};
const $ = s => document.querySelector(s), $$ = s => Array.from(document.querySelectorAll(s));
const allowed = code => locales.some(l=>l[0]===code);
const current = new URL(location.href);
const storageKey = 'luna.academy.language';
const requested = current.searchParams.get('lang');
let saved;
try {saved=localStorage.getItem(storageKey)}catch{}
const lang = allowed(requested) ? requested : allowed(saved) ? saved : 'ja';
const index = locales.findIndex(l=>l[0]===lang);
const tr = k => COPY[k]?.[index-1] ?? '';
const root = document.documentElement;
root.lang=lang;
root.dataset.campus=site;
if (allowed(requested)) try {localStorage.setItem(storageKey,lang)}catch{}
function switchLanguage(code) {
  if (!allowed(code) || code===lang) return;
  const dest=new URL(location.href);
  dest.searchParams.set('lang',code);
  if(site==='radio'){
    const active=$('.tabset [aria-pressed=true]')?.dataset.show;
    if(active==='club')dest.searchParams.set('script','club');else dest.searchParams.delete('script');
  }
  try {
    localStorage.setItem(storageKey,code);
    const items=$$('main section[id], .pages>li, #cast, #manga, #notebook, #about, #list .group');
    const first=items.findIndex(el=>el.getBoundingClientRect().bottom>innerHeight*.23 && el.getBoundingClientRect().top<innerHeight*.23);
    if(first>=0 && scrollY>100)sessionStorage.setItem('luna.scroll',JSON.stringify([dest.href,first,items[first].getBoundingClientRect().top/items[first].offsetHeight]));
  }catch{}
  location.assign(dest.href);
}
function switcher() {
  const label=document.createElement('label');
  label.className='luna-lang';
  label.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.25" ry="9.5"/><path d="M2.5 12h19"/></svg><span aria-hidden="true"></span><select translate="no" dir="ltr"></select>';
  label.querySelector('span').textContent=locales[index][2];
  const menu=label.querySelector('select');
  menu.setAttribute('aria-label',index?tr('lang'):'言語を選ぶ / Language');
  locales.forEach(([code,name])=>{const option=new Option(name,code,code===lang,code===lang); option.lang=code;menu.add(option)});
  menu.addEventListener('change',()=>switchLanguage(menu.value));
  addEventListener('pageshow',()=>{menu.value=lang});
  return label;
}
const bar=$('.header .menu-button, header .bar .toggle, .navbar .wrap ul');
if(bar)bar.before(switcher());else ($('nav.bar')||document.body).append(switcher());
if(site==='note')$('#sheet')?.prepend(switcher());
if(site==='radio' && current.searchParams.get('script')==='club')$('.tabset [data-show=club]')?.click();
function links(){
  for(const el of $$('a[href]')){
    const href=el.getAttribute('href');
    if(!href||href.startsWith('#'))continue;
    const url=new URL(href,document.baseURI);
    if(!['investclub.lunaaiagents.com','studio.lunaaiagents.com'].includes(url.hostname)&&url.origin!==location.origin)continue;
    if(!/\/(?:index\.html|school\.html|ep\d{3}\.html|sp01\.html|note\.html)?$/.test(url.pathname))continue;
    if(index || requested || saved || url.origin!==location.origin) {
      url.searchParams.set('lang',lang);
      el.href=url.href;
    }
  }
}
links();
function restore(){
  try {
    const s=JSON.parse(sessionStorage.getItem('luna.scroll'));
    if(!s || s[0]!==location.href)return;
    sessionStorage.removeItem('luna.scroll');
    const el=$$('main section[id], .pages>li, #cast, #manga, #notebook, #about, #list .group')[s[1]];
    if(el)scrollBy({top:el.getBoundingClientRect().top-el.offsetHeight*s[2],behavior:'instant'});
  }catch{}
}
addEventListener('load',()=>requestAnimationFrame(restore),{once:true});
if(!index)return;
let canonical=$('link[rel=canonical]');
if(!canonical){canonical=document.createElement('link');canonical.rel='canonical';document.head.append(canonical)}
canonical.href=$('link[hreflang="'+lang+'"]')?.href || location.href;
const normalize=s=>s.trim().replace(/\s+/g,' ');
function trans(s) {
  const key=normalize(s);
  if(!key)return s;
  if(Object.prototype.hasOwnProperty.call(BASE,key))return s.match(/^\s*/)[0]+tr(BASE[key])+s.match(/\s*$/)[0];
  if (/^\d+\/\d+（.）の終値$/.test(key))return tr(222)+' · '+key.split('（')[0];
  if (/^[\d,.]+円$/.test(key))return '¥'+key.slice(0,-1);
  if (key.endsWith(' / 7 点灯'))return key.replace(' 点灯','');
  if(key.startsWith('今日の日経平均は'))return tr(229);
  if(key.startsWith('日経平均')&&key.includes('下げ'))return tr('down');
  if(key.startsWith('日経平均')&&key.includes('上げ'))return tr('up');
  if(key.endsWith('サインは「重なり」で見るものだよ。'))return key.replace('騰落レシオ','ADR').replace('日経VI','Nikkei VI').replace('予想PER',tr(352)).replace('倍','×').replaceAll('、',' · ').replace('。',' · ').replace('サインは「重なり」で見るものだよ。',tr(231));
  return s;
}
function textNode(n){
  if(n.parentElement?.closest('style,script,noscript,select,textarea,[translate=no],#secret,.brand-text'))return;
  const x=trans(n.data);
  if(x!==n.data)n.data=x;
}
const attributes=['aria-label','title','placeholder','alt','content'];
function attrs(e) {
  if(e.closest('[translate=no],#secret'))return;
  for(const a of attributes)if(e.hasAttribute(a)){
    const v=e.getAttribute(a),t=trans(v);
    if(v!==t)e.setAttribute(a,t);
  }
}
function translate(e){
  if(e.nodeType===3){textNode(e);return}
  if(e.nodeType!==1||e.matches('script,style,noscript,select,#secret,[translate=no]'))return;
  attrs(e);
  e.querySelectorAll('[aria-label],[title],[placeholder],[alt],meta[content]').forEach(attrs);
  const w=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);
  while(w.nextNode())textNode(w.currentNode);
}
for(const stamp of $$('.hanko')){
  stamp.setAttribute('translate','no');stamp.lang='ja';stamp.setAttribute('role','img');stamp.setAttribute('aria-label',tr(34));
}
translate(root);
if(site==='reader'){
  const title=$('h1').textContent;
  const ep=$('.head .no')?.textContent||'';
  document.title=ep+' · '+title+' | '+tr(171);
  const seq=Number((document.querySelector('.pages img')?.alt.match(/^第(\d+)話/)||[])[1]??15);
  const guide=[
    [tr(142),tr('page0'),tr('page1'),'LUNA FUND · ¥1,000,000 !?'],
    [tr(412),tr(247),tr(425),tr(417)],
    [tr('page2'),tr(425),tr('shop'),tr(432)],
    [tr(437),tr(251),tr('costs'),tr(443)],
    [tr('sales')+' · ¥8,000,000,000 → ¥10,000,000,000',tr('oper')+' · ¥600,000,000 → ¥500,000,000',tr(230)+' · '+tr('page3'),tr(306)+' '+tr(455)],
    [tr(460),tr(304)+' …?',tr(466),tr(465)],
    [tr(471),tr(478),tr(569)+' …?',tr(259)],
    [tr(259),tr('tummy'),tr(230)+' · '+tr('page4'),tr(502),tr('page5'),tr('share'),tr('gone'),tr(230)+' · '+tr('page6')],
    [tr(261)+' ①',tr(228)+' & '+tr(230)+' → Hoshino',tr(293),tr(505),tr(261)+' ②',tr('gross')+' − '+tr('cost')+' → '+tr('oper'),tr(478),tr(466),tr(261)+' ③',tr(535),tr('room'),tr('gift')],
    [tr(350)+'?',tr(540),tr(546),'100 × ¥500 = ¥50,000'],
    [tr(551),tr(557),'PER · 12× → 16×',tr(265)],
    [tr(562),tr(267)+' × 3',tr(569),tr(314)+' '+tr(315)],
    [tr(575),tr(352)+' · ¥5,000,000,000 ÷ ¥400,000,000 = 12.5×','PER · 12× → 16× → 12.5×',tr(581)],
    [tr(586),tr(305),tr(259),tr(271)],
    [tr(238),tr(352),tr(273),tr(601)],
    [tr(605),tr(606),tr(293)+' · 🎁',tr(276),tr(230)+' · 🎁',tr('pen'),tr('star'),tr(616)]
  ][seq];

  $$('ol.pages img').forEach((img,i)=>{
    const desc=img.alt;
    if(/[ぁ-んァ-ン]/.test(desc)){
      const help=guide?.[i]||title;
      img.alt=title+' · '+tr('original')+' · '+(i+1)+' · '+help;
      const lead=document.createElement('div');lead.className='luna-guide';lead.setAttribute('aria-hidden','true');
      lead.textContent=help;img.parentElement.append(lead);
      const details=document.createElement('details');
      details.className='luna-caption';details.setAttribute('translate','no');
      const label=document.createElement('summary');label.textContent=tr('original')+' · '+(i+1);
      const p=document.createElement('p');p.lang='ja';p.textContent=desc;details.append(label,p);
      img.parentElement.append(details);
    }
  });
}
if(site==='school'){
  $$('.brand-text').forEach(el=>{const small=el.querySelector('small');el.replaceChildren(document.createTextNode(tr(2)));if(small){small.textContent='LUNA ACADEMY';el.append(small)}});
}
const terms=['market-cap','eps','per','forward-per','pbr','mix','peg','dividend-yield','profit','gross-margin','revenue-up-profit-down','roe','net-assets','equity-ratio','cash-flow','hidden-assets','margin-of-safety','diversify','moat'];
const names=[tr(350),'EPS','PER',tr(352),'PBR',tr(354),'PEG',tr(356),tr(358),tr(359),tr(360),'ROE',tr(363),tr(364),tr(365),tr(366),tr(368),tr(369),tr(370)];
const short=['Market cap','Earnings per share','P/E','Forward P/E','P/B','PER × PBR','PEG','Dividend yield','P&L','Gross margin','Sales ↑ · Profit ↓','Return on equity','Net assets','Equity ratio','CF','Hidden assets','Margin of safety','Diversification','Moat'];
if(site==='index'){
  const i=terms.indexOf($('#wotd')?.hash.slice(1));
  if(i!==-1){$('#wotdTerm').textContent=names[i];$('#wotdYomi').textContent=short[i];$('#wotdOne').textContent=tr('d'+i)}
  const currentRow=$('.toc .chip.latest')?.closest('a.row');
  const n=Number(currentRow?.querySelector('.n')?.textContent);
  if(currentRow && Number.isInteger(n)){
    const title=currentRow.querySelector('.t').textContent.trim();
    const ep=tr('e'+n)||('Ep. '+n);
    $('[data-latest="hero"]').lastChild.textContent=tr(274)+' · '+ep;
    $('[data-latest-text]').textContent=ep+' · '+title+' — '+tr(214);
    $('[data-latest="feature"] h3').textContent=ep+' · '+title;
    $('[data-latest="feature"] img').alt=ep+' · '+title;
  }
}
const observer=new MutationObserver(records=>{
  for(const r of records){
    if(r.type==='attributes')attrs(r.target);
    else if(r.type==='characterData')textNode(r.target);
    else for(const n of r.addedNodes)if(n.isConnected)translate(n);
  }
});
for(const el of $$('#passmsg,.menu-button,.toggle,#music,.mkt,#list,#tabs,#sheetIn'))observer.observe(el,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:['aria-label','alt']});
if(site!=='note')return;
window.LunaNoteLocale=(N,CATS,WHO)=>{
  const formula=[
    tr('price')+' × '+tr('shares'),tr('net')+' ÷ '+tr('shares'),tr('price')+' ÷ EPS',tr('price')+' ÷ EPS (F)',tr(350)+' ÷ '+tr(363),'PER × PBR',tr('d6'),tr('d7'),tr('d8'),tr('d9'),tr('d10'),tr('net')+' ÷ '+tr('equity')+' × 100',tr('d12'),tr('d13'),'FCF = CFO + CFI',tr('d15'),tr('d16'),tr('d17'),tr('d18')
  ];
  const examples=[
    '¥500 × 10,000,000 = ¥5,000,000,000','¥315,000,000 ÷ 10,000,000 = ¥31.5','¥500 ÷ ¥31.5 ≈ 15.9×','¥400,000,000 ÷ 10,000,000 = ¥40\n¥500 ÷ ¥40 = 12.5×','¥3,500,000,000 ÷ ¥7,000,000,000 = 0.5×','7 × 0.5 = 3.5','A · 20 ÷ 20 = 1\nB · 20 ÷ 10 = 2','¥30 ÷ ¥1,000 × 100 = 3%',
    ['sales','gross','oper','ordinary','before','net'].map((k,i)=>tr(k)+' · ¥'+['10,000,000,000','5,000,000,000','500,000,000','480,000,000','450,000,000','315,000,000'][i]).join('\n')+'\nEPS · ¥31.5',
    '¥5,000,000,000 ÷ ¥10,000,000,000 × 100 = 50%',tr(455),'A · 8 ÷ 100 × 100 = 8%\nB · 12 ÷ 100 × 100 = 12%','¥10,000,000,000 − ¥3,000,000,000 = ¥7,000,000,000','¥7,000,000,000 ÷ ¥10,000,000,000 × 100 = 70%',tr('sales')+' ¥10,000 · CF ¥0 → ¥10,000','¥3,000,000,000 − ¥1,000,000,000 = ¥2,000,000,000','¥1,000 − ¥700 = ¥300','¥1,000,000 × 80% = ¥800,000\n¥800,000 + ¥200,000 × 80% = ¥960,000','¥300 vs ¥110 · '+tr(359)+' 50% → 50%'
  ];
  WHO.luna.name=tr(228);WHO.shiori.name=tr(230);
  CATS.forEach((c,i)=>{c.label=trans(c.label);c.desc=[tr('d0'),tr(342),tr('d14'),tr('d16')][i]});
  N.forEach(n=>{
    const i=terms.indexOf(n.id);if(i<0)return;
    n.localEpisode=n.soon?tr('soon'):(n.ep.match(/\d+/g)||[]).map(x=>tr('e'+x)||('Ep. '+x)).join(' · ');
    n.term=names[i];n.yomi=short[i];n.one=tr('d'+i);n.f=[formula[i]];n.pl=false;
    const lines=examples[i].split('\n');
    n.calc={t:tr(623),a:lines.pop(),l:lines};
    n.talk=[['luna',n.term+'… '+tr('ask')],['shiori',n.one]];
    n.tip=tr('note'+i)||tr('d'+i);
    n.src=n.src.filter(s=>s[1]).map(s=>[new URL(s[1],document.baseURI).hostname+' · '+tr('original'),s[1]]);
    const u=new URL(location.href);u.hash=n.id;u.searchParams.set('lang','ja');
    n.src.push([tr('original')+' · '+n.term,u.href]);
  });
  return true;
};
})();
