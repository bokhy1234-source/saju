// 다국어 궁합 페이지(en.html) 문장: ko·en·ja·zh·hi. 계산은 reading.js, 여기는 결과 코드를 각 언어 문장으로 바꿈
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.World = factory();
})(this, function () {
  const GANS = '甲乙丙丁戊己庚辛壬癸';
  const CODES = ['ganhe', 'liuhe', 'clash', 'fillMe', 'fillYou', 'same', 'none'];
  // 일간 10개 순서(甲~癸)로 배열을 객체로
  const byGan = arr => Object.fromEntries([...GANS].map((g, i) => [g, arr[i]]));
  const byCode = arr => Object.fromEntries(CODES.map((c, i) => [c, arr[i]]));

  const L = {};
  L.ko = {
    name: '한국어',
    ui: {
      title: '궁합 · 나 × 최애', tagline: '한국 전통 사주(四柱)로 보는 궁합. 생일 두 개면 끝이에요.',
      modeLove: '💕 연애 궁합', modeKpop: '🎤 최애 궁합(K-pop)', you: '내 생일', them: '그 사람 생일', bias: '최애 생일', biasName: '최애 이름 (선택)',
      btn: '궁합 보기', btnK: '최애와 궁합 보기', errDate: '생일 두 개를 모두 넣어 주세요.', errRange: '날짜를 확인해 주세요 (1900~2100년).',
      invite: '💌 누군가 궁합 링크를 보냈어요. 내 생일을 넣으면 둘의 결과가 나와요.', said: '사주가 말하는 두 사람', howYou: '나의 사랑 방식', howThem: '{n}의 사랑 방식',
      pos: '내가 아이돌이라면', posOf: '{n}의 포지션', why: '🔎 왜 이렇게 나왔나요? (근거)', save: '📤 결과 카드 저장·공유', send: '🔗 내 링크 보내기',
      linkNote: '링크에 내 생년월일이 들어가요. 믿는 사람에게만 보내세요.', copied: '링크를 복사했어요. (내 생년월일이 들어가요)',
      note: '태어난 시간은 필요 없어요. 궁합은 태어난 날의 기둥(일주)으로 봐요. 생일은 이 기기 밖으로 보내지 않아요. 재미로 보세요.',
      full: '내 사주 전체 풀이 보기 →', you2: '나', them2: '그 사람', card: '우리 궁합', cardK: '나 × {n} 최애 궁합', foot: '너도 해 봐 · saju-eqf.pages.dev/en',
      share: '우리 궁합 몇 점일까? 생일만 넣으면 돼:', pillars: '나 {a} · 상대 {b} (일주 비교)', useful: '{w}에게 필요한 기운(용신) {u} · {o}에게 가장 많은 기운 {m}', noRel: '두 일주 사이에 합·충 없음',
    },
    EL: { 木: '나무', 火: '불', 土: '흙', 金: '쇠', 水: '물' },
    DM: byGan([['큰 나무', '듬직한 리더처럼 보이지만 속으로는 인정받고 싶은 마음이 큽니다.'], ['꽃과 덩굴', '순해 보여도 속은 질겨서, 돌아가더라도 결국 해냅니다.'],
      ['태양', '어디서든 분위기를 밝히지만, 혼자 있을 땐 꺼지듯 지칩니다.'], ['촛불', '조용해 보여도 속에 불이 있고, 서운함을 다 기억합니다.'],
      ['큰 산', '흔들림 없고 정이 깊은데, 표현을 안 해서 오해를 삽니다.'], ['논밭', '모두를 챙기지만 정작 나는 아무도 안 챙겨 줍니다.'],
      ['무쇠', '차가워 보여도 내 사람에겐 끝까지 의리를 지킵니다.'], ['보석', '세련됐지만 남의 평가 한마디를 며칠씩 곱씹습니다.'],
      ['큰 바다', '털털해 보여도 머릿속은 쉬지 않고 계산 중입니다.'], ['비와 이슬', '다정하고 생각이 많아, 남의 감정까지 떠안습니다.']]),
    LOVE: byGan(['좋아하면 직진. 다만 이끌다 보면 "내 말대로 해"가 됩니다.', '은근히 다가가 오래 붙잡는 연애. 맞춰 주다 혼자 지칩니다.', '첫눈에 불붙는 연애. 식는 것도 티가 나서 상대가 불안해합니다.',
      '한 사람만 깊게. 서운함을 쌓아 두다 한 번에 터뜨립니다.', '느리지만 끝까지 갑니다. "나 좋아하긴 해?" 소리를 꼭 듣습니다.', '살뜰히 챙기는 연애. 받는 게 없으면 계산하게 됩니다.',
      '밀당 없이 확실한 연애. 말투가 차가워 오해를 삽니다.', '기준이 높고 섬세함을 바랍니다. 작은 실망에 확 식습니다.', '구속을 싫어하는 자유로운 연애. 상대는 늘 속을 모릅니다.', '상대 마음을 먼저 읽는 다정한 연애. 혼자 상상하고 혼자 상처받습니다.']),
    LINE: byCode(['두 사람의 일간이 합을 이룹니다. 처음 봤을 때부터 끌리는, 설명이 안 되는 인연입니다.', '배우자 자리끼리 합이 듭니다. 함께할수록 편해지는 사이입니다.', '배우자 자리끼리 부딪힙니다. 끌림은 강한데 생활 습관에서 자주 싸웁니다.',
      '상대가 당신에게 부족한 기운을 채워 줍니다. 곁에 있으면 일이 풀립니다.', '당신이 상대에게 필요한 기운을 갖고 있습니다. 상대가 당신에게 기댑니다.', '같은 기운을 타고나 친구처럼 통합니다. 다만 둘 다 고집을 안 꺾습니다.', '서로 다른 세계의 두 사람. 끌림보다 노력으로 만들어 가는 인연입니다.']),
    WHY: byCode(['일간끼리 천간합(天干合)', '일지끼리 육합(六合)', '일지끼리 충(沖)', '상대에게 가장 많은 기운이 내 용신', '나에게 가장 많은 기운이 상대 용신', '일간 오행이 같음', '']),
    V: ['놓치면 후회할 인연', '잘 맞는 인연', '노력하면 오래 가는 인연', '불꽃은 튀지만 쉽지 않은 인연'],
    KV: ['운명의 최애: 팬싸에서 눈 마주치면 기억해 줄 사이', '찐팬 궁합: 최애가 힘들 때 기운이 되는 팬', '오래 갈 덕질: 볼수록 더 빠지는 사이', '애증의 최애: 끊으려 해도 못 끊는 사이'],
    POS: byGan([['리더', '앞장서서 팀을 끌고 가는 사람'], ['서브보컬', '화음으로 팀을 하나로 묶는 사람'], ['센터', '무대 한가운데서 빛나는 사람'], ['메인보컬', '한 소절로 마음을 울리는 사람'], ['맏형·맏언니', '흔들리지 않는 팀의 버팀목'],
      ['팀 살림꾼', '멤버 한 명 한 명을 챙기는 사람'], ['메인댄서', '칼군무를 만드는 파워'], ['비주얼', '한 장면으로 화제가 되는 사람'], ['메인래퍼·프로듀서', '판을 크게 보고 곡을 설계하는 사람'], ['작사 담당', '감정을 가사로 옮기는 감성 담당']]),
  };
  L.en = {
    name: 'English',
    ui: {
      title: 'K-Saju Compatibility', tagline: 'Korean Four Pillars of Destiny (사주). Two birthdays are all it takes.',
      modeLove: '💕 Love', modeKpop: '🎤 You × your bias', you: 'Your birthday', them: 'Their birthday', bias: "Your bias's birthday", biasName: "Your bias's name (optional)",
      btn: 'Check our compatibility', btnK: 'Check me × my bias', errDate: 'Please enter both birthdays.', errRange: 'Please check the dates (1900–2100).',
      invite: '💌 Someone sent you a compatibility link. Enter your birthday to see your result together.', said: 'What the pillars say', howYou: 'How you love', howThem: 'How {n} loves',
      pos: 'If you were a K-pop idol', posOf: "{n}'s position", why: '🔎 Why this result? (the evidence)', save: '📤 Save / share the result card', send: '🔗 Send my link to someone',
      linkNote: 'The link contains your birthday. Send it only to people you trust.', copied: 'Link copied. (It contains your birthday.)',
      note: 'Birth time is not needed: compatibility is read from the Day Pillar. Birthdays stay on your device and are never sent anywhere. For entertainment.',
      full: 'Full saju reading (Korean) →', you2: 'YOU', them2: 'THEM', card: 'Our K-Saju Compatibility', cardK: 'Me × {n}: K-Saju match', foot: 'Check yours · saju-eqf.pages.dev/en',
      share: 'What is our Korean saju compatibility? Enter your birthday:', pillars: 'You {a} · Them {b} (Day Pillars compared)', useful: "{w}'s Useful God: {u} · {o}'s strongest element: {m}", noRel: 'No combination or clash between the Day Pillars',
    },
    EL: { 木: 'Wood', 火: 'Fire', 土: 'Earth', 金: 'Metal', 水: 'Water' },
    DM: byGan([['Yang Wood · The Great Tree', 'Steady and leader-like, secretly craving recognition. One sincere compliment and you would work all night.'], ['Yin Wood · The Flower Vine', 'Soft on the surface, impossibly resilient underneath. You get there, even the long way around.'],
      ['Yang Fire · The Sun', 'You light up every room, then quietly burn out when alone. Almost nobody notices you are tired.'], ['Yin Fire · The Candle', 'Calm outside, fire inside. You keep smiling, but you remember every slight.'],
      ['Yang Earth · The Mountain', 'Unshakable and deeply loyal, but you rarely say it, so the people closest to you know you least.'], ['Yin Earth · The Garden Field', 'You take care of everyone, and almost nobody takes care of you.'],
      ['Yang Metal · The Sword', 'Cool at first glance, loyal to the very end. Betrayal is the one thing you never forgive.'], ['Yin Metal · The Jewel', 'Polished and refined, yet one passing comment can echo in your head for days.'],
      ['Yang Water · The Ocean', 'Easygoing on the surface, always calculating underneath. Few people ever see all of you.'], ['Yin Water · The Rain', "Gentle and kind, with a mind that won't switch off. You soak up everyone's feelings."]]),
    LOVE: byGan(['Falls hard and goes straight for it, until leading turns into "just do it my way."', 'Approaches softly and holds on for a long time; adapts so much they wear themselves out.', 'Love at first sight, loud and warm, but cools off just as visibly.',
      'Loves one person, deeply. Keeps small hurts inside, then lets them out all at once.', 'Slow to start, impossible to stop. Always hears "do you even like me?"', 'The caring type. If care is not returned, they start keeping score.',
      'No games, no mixed signals. Fiercely protective, but the cool tone gets misread.', 'High standards, wants thoughtful gestures. One small letdown can cool everything.', 'Free-spirited and hates feeling tied down. Partners never quite know what they think.', "Reads their partner's heart first, but imagines the worst alone and gets hurt alone."]),
    LINE: byCode(["Your Day Masters form a Heavenly Combination: the kind of pull you can't explain. You'd click from the first meeting.", 'Your spouse palaces are in harmony. The longer you are together, the more comfortable it gets.', 'Your spouse palaces clash. The spark is strong, but everyday habits lead to fights.',
      'They carry exactly the element you are missing. With them around, life simply flows better.', 'You carry the element they need. They would end up leaning on you.', 'You share the same element. You talk like best friends, but neither of you backs down.', 'Two different worlds. Less instant chemistry, more a bond you build with effort.']),
    WHY: byCode(['Day stems form a Heavenly Combination (天干合)', 'Day branches form a Six Harmony (六合)', 'Day branches clash (沖)', 'Their strongest element is your Useful God (用神)', 'Your strongest element is their Useful God (用神)', 'Same Day Master element', '']),
    V: ["Destined match: don't let this one go", 'A great match', 'Grows stronger with effort', "Sparks fly, but it's not easy"],
    KV: ['Destined bias: they would remember your face at a fansign', 'True-fan match: you are the energy they need on hard days', 'Long-term stan: the more you watch, the deeper you fall', 'Love-hate bias: you try to quit, you never can'],
    POS: byGan([['Leader', 'the one who carries the team forward'], ['Sub-vocal', 'the harmony that holds the group together'], ['Center', 'the one who shines in the middle of the stage'], ['Main vocal', 'one line and every heart in the room moves'], ['The eldest', "the group's unshakable anchor"],
      ['Team caretaker', 'the one who looks after every member'], ['Main dancer', 'the power behind razor-sharp choreography'], ['Visual', 'one frame and it trends'], ['Main rapper & producer', 'sees the big picture and designs the songs'], ['Lyricist', 'turns feelings into lyrics']]),
  };
  L.ja = {
    name: '日本語',
    ui: {
      title: '韓国四柱推命 相性占い', tagline: '韓国の伝統占い「サジュ(四柱)」で見る相性。誕生日2つだけでOK。',
      modeLove: '💕 恋愛相性', modeKpop: '🎤 推しとの相性', you: 'あなたの誕生日', them: '相手の誕生日', bias: '推しの誕生日', biasName: '推しの名前(任意)',
      btn: '相性を見る', btnK: '推しとの相性を見る', errDate: '誕生日を2つとも入力してください。', errRange: '日付を確認してください(1900〜2100年)。',
      invite: '💌 誰かが相性リンクを送ってくれました。あなたの誕生日を入れると2人の結果が出ます。', said: '四柱が語る2人', howYou: 'あなたの愛し方', howThem: '{n}の愛し方',
      pos: 'もしあなたがアイドルなら', posOf: '{n}のポジション', why: '🔎 なぜこの結果?(根拠)', save: '📤 結果カードを保存・シェア', send: '🔗 自分のリンクを送る',
      linkNote: 'リンクにはあなたの生年月日が含まれます。信頼できる人にだけ送ってください。', copied: 'リンクをコピーしました。(生年月日が含まれます)',
      note: '生まれた時間は不要です。相性は生まれた日の柱(日柱)で見ます。誕生日は端末の外に送信されません。お楽しみとしてどうぞ。',
      full: '韓国語の詳しい鑑定へ →', you2: 'あなた', them2: '相手', card: '2人の相性', cardK: '私 × {n} 推し相性', foot: 'あなたも占ってみて · saju-eqf.pages.dev/en',
      share: '私たちの相性は何点?誕生日を入れるだけ:', pillars: 'あなた {a} · 相手 {b}(日柱を比較)', useful: '{w}に必要な気(用神) {u} · {o}に最も多い気 {m}', noRel: '2つの日柱の間に合・冲なし',
    },
    EL: { 木: '木', 火: '火', 土: '土', 金: '金', 水: '水' },
    DM: byGan([['陽の木・大樹', '頼れるリーダーに見えて、心の中では認められたい気持ちが人一倍強い人。'], ['陰の木・草花とツル', '柔らかく見えて芯はしぶとく、遠回りしても最後にはやり遂げます。'],
      ['陽の火・太陽', 'どこでも場を明るくしますが、ひとりになると電池が切れたように疲れます。'], ['陰の火・ろうそく', '静かに見えて内に炎があり、傷ついたことは全部覚えています。'],
      ['陽の土・大きな山', '揺るがず情に厚いのに、表に出さないので誤解されがち。'], ['陰の土・田畑', 'みんなの世話をするのに、自分のことは誰も気にかけてくれません。'],
      ['陽の金・鋼', '冷たく見えて、身内には最後まで義理を通します。'], ['陰の金・宝石', '洗練されていますが、他人の一言を何日も気にしてしまいます。'],
      ['陽の水・大海', 'おおらかに見えて、頭の中は休みなく計算しています。'], ['陰の水・雨と露', '優しく考え込みやすく、人の感情まで背負い込みます。']]),
    LOVE: byGan(['好きになったら一直線。ただ、リードするうちに「私の言う通りにして」に。', 'そっと近づき長く続く恋。合わせすぎて一人で疲れます。', '一目で燃え上がる恋。冷めるのも分かりやすく、相手を不安にさせます。',
      '一人を深く愛します。寂しさをため込んで、一気に爆発させます。', 'ゆっくりでも最後まで。「本当に好き?」と必ず聞かれます。', '尽くす恋。返ってこないと損得を数え始めます。',
      '駆け引きなしの真っすぐな恋。口調が冷たく誤解されます。', '理想が高く繊細な気配りを求めます。小さな失望で一気に冷めます。', '束縛が苦手な自由な恋。相手はいつも本心が分かりません。', '相手の心を先に読む優しい恋。一人で想像して一人で傷つきます。']),
    LINE: byCode(['2人の日干が「干合」になります。初対面から惹かれ合う、説明できないご縁です。', '配偶者の座同士が「合」。一緒にいるほど楽になる関係です。', '配偶者の座同士が「冲」でぶつかります。惹かれ合うのに生活習慣でよく揉めます。',
      '相手があなたに足りない気を満たしてくれます。そばにいると物事がうまく回ります。', 'あなたは相手に必要な気を持っています。相手はあなたを頼るようになります。', '同じ気を持つので友達のように話が合います。ただ2人とも譲りません。', '違う世界の2人。惹かれ合うより、努力で育てるご縁です。']),
    WHY: byCode(['日干同士が干合(天干合)', '日支同士が六合', '日支同士が冲', '相手に最も多い気があなたの用神', 'あなたに最も多い気が相手の用神', '日干の五行が同じ', '']),
    V: ['逃したら後悔するご縁', '相性の良いご縁', '努力で長続きするご縁', '火花は散るけれど簡単ではないご縁'],
    KV: ['運命の推し:サイン会で目が合えば覚えてくれる仲', 'ガチ勢相性:推しがつらい時の元気の源', '長く続く推し活:見るほどハマる仲', '愛憎の推し:やめようとしてもやめられない仲'],
    POS: byGan([['リーダー', 'チームを先頭で引っ張る人'], ['サブボーカル', 'ハモりでグループをひとつにする人'], ['センター', 'ステージの真ん中で輝く人'], ['メインボーカル', 'ワンフレーズで心を揺さぶる人'], ['最年長', 'ぶれないチームの支え'],
      ['チームのお世話係', 'メンバー一人ひとりを気遣う人'], ['メインダンサー', 'キレキレのダンスを生むパワー'], ['ビジュアル', 'ワンカットで話題になる人'], ['メインラッパー兼プロデューサー', '全体を見渡し曲を設計する人'], ['作詞担当', '気持ちを歌詞にする感性担当']]),
  };
  L.zh = {
    name: '中文',
    ui: {
      title: '韩国四柱八字 合盘', tagline: '用韩国传统「四柱八字」看缘分。只需要两个生日。',
      modeLove: '💕 爱情合盘', modeKpop: '🎤 我和本命爱豆', you: '你的生日', them: '对方的生日', bias: '本命的生日', biasName: '本命的名字(选填)',
      btn: '查看合盘', btnK: '看我和本命的缘分', errDate: '请输入两个生日。', errRange: '请检查日期(1900–2100年)。',
      invite: '💌 有人给你发来了合盘链接。输入你的生日,就能看到你们俩的结果。', said: '八字怎么说你们俩', howYou: '你的恋爱方式', howThem: '{n}的恋爱方式',
      pos: '如果你是爱豆', posOf: '{n}的定位', why: '🔎 为什么是这个结果?(依据)', save: '📤 保存·分享结果卡', send: '🔗 发送我的链接',
      linkNote: '链接里包含你的出生日期,请只发给信任的人。', copied: '链接已复制。(包含你的出生日期)',
      note: '不需要出生时间,合盘看的是出生那天的日柱。生日只保存在你的设备上,不会发送出去。仅供娱乐。',
      full: '查看完整韩语八字解读 →', you2: '你', them2: '对方', card: '我们的合盘', cardK: '我 × {n} 本命合盘', foot: '你也来测测 · saju-eqf.pages.dev/en',
      share: '我们的八字合盘几分?输入生日就行:', pillars: '你 {a} · 对方 {b}(日柱对比)', useful: '{w}的用神 {u} · {o}最旺的五行 {m}', noRel: '两个日柱之间没有合也没有冲',
    },
    EL: { 木: '木', 火: '火', 土: '土', 金: '金', 水: '水' },
    DM: byGan([['甲木 · 参天大树', '看起来像靠得住的领导,心里却比谁都渴望被认可。'], ['乙木 · 花草藤蔓', '外表柔软,内心坚韧,绕远路也终会做到。'],
      ['丙火 · 太阳', '走到哪里都能照亮气氛,独处时却会像断电一样疲惫。'], ['丁火 · 烛火', '看起来安静,心里却有火,受过的委屈都记得。'],
      ['戊土 · 高山', '稳重又重情,只是不爱表达,常被误会。'], ['己土 · 田园', '总在照顾所有人,却没人照顾你。'],
      ['庚金 · 钢铁', '看起来冷,对自己人却讲义气到底。'], ['辛金 · 珠宝', '精致讲究,别人一句话能让你琢磨好几天。'],
      ['壬水 · 大海', '看似大大咧咧,脑子里却一刻不停地在盘算。'], ['癸水 · 雨露', '温柔又心思重,连别人的情绪也一起扛。']]),
    LOVE: byGan(['喜欢就直球出击,只是带着带着就变成了"听我的"。', '慢慢靠近、长久守候的恋爱,迁就太多会自己累垮。', '一见钟情、热烈奔放,冷下来也很明显,让对方不安。',
      '只深爱一个人,委屈攒着不说,最后一次性爆发。', '慢热但会走到最后,总会被问"你到底喜不喜欢我?"', '体贴入微的恋爱,得不到回应就开始算计。',
      '不玩暧昧,干脆利落,只是语气冷容易被误解。', '标准高,希望被细心对待,一点小失望就会冷掉。', '讨厌被束缚的自由恋爱,对方总猜不透你的心。', '先读懂对方的心,却常常自己想象、自己受伤。']),
    LINE: byCode(['你们的日干相合(天干合),第一次见面就被吸引,是说不清的缘分。', '你们的配偶宫相合,越相处越舒服。', '你们的配偶宫相冲,吸引力很强,但生活习惯上常吵架。',
      '对方正好补上你缺的五行,有对方在身边,事情就顺。', '你身上有对方需要的五行,对方会依赖你。', '五行相同,像朋友一样聊得来,只是两个人都不肯让步。', '来自不同世界的两个人,与其说是吸引,不如说是靠努力经营的缘分。']),
    WHY: byCode(['日干天干合', '日支六合', '日支相冲', '对方最旺的五行是你的用神', '你最旺的五行是对方的用神', '日干五行相同', '']),
    V: ['错过会后悔的缘分', '很合拍的缘分', '用心经营能长久的缘分', '火花四溅但不容易的缘分'],
    KV: ['命中注定的本命:签售会对视一眼就会记住你', '真爱粉缘分:本命低落时你就是能量', '长久追星:越看越上头', '又爱又恨的本命:想脱粉也脱不掉'],
    POS: byGan([['队长', '冲在前面带领团队的人'], ['副唱', '用和声把团队凝聚在一起'], ['C位', '在舞台中央闪耀的人'], ['主唱', '一句就打动人心'], ['老大', '团队里最稳的支柱'],
      ['团队管家', '照顾每一位成员的人'], ['主舞', '刀群舞的力量担当'], ['门面', '一张图就能上热搜'], ['主Rapper兼制作人', '纵观全局、设计歌曲的人'], ['作词担当', '把情感写成歌词的感性担当']]),
  };
  L.hi = {
    name: 'हिन्दी',
    ui: {
      title: 'कोरियाई साजू अनुकूलता', tagline: 'कोरिया की पारंपरिक "साजू" (चार स्तंभ) से रिश्ते की अनुकूलता। बस दो जन्मतिथियाँ चाहिए।',
      modeLove: '💕 प्रेम अनुकूलता', modeKpop: '🎤 आप × आपका K-pop बायस', you: 'आपकी जन्मतिथि', them: 'उनकी जन्मतिथि', bias: 'बायस की जन्मतिथि', biasName: 'बायस का नाम (वैकल्पिक)',
      btn: 'अनुकूलता देखें', btnK: 'मेरी और बायस की अनुकूलता देखें', errDate: 'कृपया दोनों जन्मतिथियाँ डालें।', errRange: 'कृपया तारीख जाँचें (1900–2100)।',
      invite: '💌 किसी ने आपको अनुकूलता लिंक भेजा है। अपनी जन्मतिथि डालें और दोनों का नतीजा देखें।', said: 'स्तंभ क्या कहते हैं', howYou: 'आप कैसे प्यार करते हैं', howThem: '{n} कैसे प्यार करते हैं',
      pos: 'अगर आप K-pop आइडल होते', posOf: '{n} की पोज़िशन', why: '🔎 यह नतीजा क्यों? (आधार)', save: '📤 नतीजा कार्ड सेव/शेयर करें', send: '🔗 अपना लिंक भेजें',
      linkNote: 'लिंक में आपकी जन्मतिथि होती है। सिर्फ़ भरोसेमंद लोगों को भेजें।', copied: 'लिंक कॉपी हो गया। (इसमें आपकी जन्मतिथि है)',
      note: 'जन्म का समय ज़रूरी नहीं: अनुकूलता जन्मदिन के स्तंभ (दिन स्तंभ) से देखी जाती है। जन्मतिथि आपके डिवाइस से बाहर नहीं भेजी जाती। सिर्फ़ मनोरंजन के लिए।',
      full: 'पूरा साजू विश्लेषण (कोरियाई) →', you2: 'आप', them2: 'वे', card: 'हमारी साजू अनुकूलता', cardK: 'मैं × {n}: बायस अनुकूलता', foot: 'आप भी देखें · saju-eqf.pages.dev/en',
      share: 'हमारी कोरियाई साजू अनुकूलता कितनी है? बस अपनी जन्मतिथि डालें:', pillars: 'आप {a} · वे {b} (दिन स्तंभों की तुलना)', useful: '{w} का उपयोगी तत्व {u} · {o} का सबसे प्रबल तत्व {m}', noRel: 'दोनों दिन स्तंभों में न मेल है, न टकराव',
    },
    EL: { 木: 'लकड़ी', 火: 'अग्नि', 土: 'पृथ्वी', 金: 'धातु', 水: 'जल' },
    DM: byGan([['यांग लकड़ी · विशाल वृक्ष', 'भरोसेमंद नेता जैसे दिखते हैं, पर भीतर सराहना की चाह सबसे ज़्यादा है।'], ['यिन लकड़ी · फूल और बेल', 'नरम दिखते हैं, पर भीतर से बेहद मज़बूत; लंबा रास्ता लेकर भी मंज़िल पाते हैं।'],
      ['यांग अग्नि · सूर्य', 'हर जगह माहौल रोशन कर देते हैं, पर अकेले में बुझ-से जाते हैं।'], ['यिन अग्नि · दीपक', 'शांत दिखते हैं, भीतर आग है; हर ठेस याद रखते हैं।'],
      ['यांग पृथ्वी · पर्वत', 'अडिग और वफ़ादार, पर जताते नहीं, इसलिए ग़लत समझे जाते हैं।'], ['यिन पृथ्वी · खेत', 'सबका ख़याल रखते हैं, पर आपका ख़याल कोई नहीं रखता।'],
      ['यांग धातु · तलवार', 'ठंडे दिखते हैं, पर अपनों के लिए आख़िर तक वफ़ादार।'], ['यिन धातु · रत्न', 'सलीकेदार, पर किसी की एक बात कई दिन तक मन में घूमती है।'],
      ['यांग जल · सागर', 'बेफ़िक्र दिखते हैं, पर दिमाग़ लगातार हिसाब लगाता रहता है।'], ['यिन जल · वर्षा', 'कोमल और विचारशील; दूसरों की भावनाएँ भी अपने ऊपर ले लेते हैं।']]),
    LOVE: byGan(['पसंद आए तो सीधे आगे बढ़ते हैं, बस धीरे-धीरे "मेरी मानो" हो जाता है।', 'धीरे से पास आते हैं और लंबे समय तक थामे रहते हैं; बहुत ढलकर ख़ुद थक जाते हैं।', 'पहली नज़र का प्यार, गर्मजोशी भरा; ठंडे पड़ें तो भी साफ़ दिखता है।',
      'एक ही इंसान को गहराई से चाहते हैं; छोटी शिकायतें जमा कर एक साथ फूट पड़ते हैं।', 'धीमी शुरुआत, पर अंत तक साथ। हमेशा सुनते हैं "क्या तुम मुझे पसंद भी करते हो?"', 'ख़याल रखने वाला प्यार; बदले में न मिले तो हिसाब रखने लगते हैं।',
      'कोई खेल नहीं, साफ़ और पक्का प्यार; बस लहजा ठंडा लगता है।', 'ऊँचे मानक, बारीक परवाह चाहते हैं; छोटी निराशा से ठंडे पड़ जाते हैं।', 'बंधन से नफ़रत, आज़ाद प्यार; साथी कभी नहीं जान पाता कि मन में क्या है।', 'साथी का मन पहले पढ़ते हैं, पर अकेले सोचकर अकेले दुखी होते हैं।']),
    LINE: byCode(['आप दोनों के दिन-स्वामी एक "स्वर्गीय मेल" बनाते हैं: ऐसा खिंचाव जिसे समझाया न जा सके।', 'आप दोनों के जीवनसाथी-स्थान में मेल है; साथ जितना लंबा, उतना सहज।', 'आप दोनों के जीवनसाथी-स्थान टकराते हैं; आकर्षण तेज़ है, पर रोज़ की आदतों पर झगड़े होंगे।',
      'वे ठीक वही तत्व लाते हैं जिसकी आपको कमी है; उनके साथ ज़िंदगी आसान चलती है।', 'आपके पास वह तत्व है जिसकी उन्हें ज़रूरत है; वे आप पर निर्भर होने लगेंगे।', 'एक ही तत्व, इसलिए दोस्तों जैसी बातें; पर दोनों में से कोई नहीं झुकता।', 'दो अलग दुनियाएँ। तुरंत खिंचाव कम, मेहनत से बनने वाला रिश्ता।']),
    WHY: byCode(['दिन-स्वामियों का स्वर्गीय मेल (天干合)', 'दिन-शाखाओं का छह-मेल (六合)', 'दिन-शाखाओं का टकराव (沖)', 'उनका सबसे प्रबल तत्व आपका उपयोगी तत्व है', 'आपका सबसे प्रबल तत्व उनका उपयोगी तत्व है', 'दिन-स्वामी का तत्व एक जैसा', '']),
    V: ['किस्मत का रिश्ता: इसे हाथ से न जाने दें', 'बहुत अच्छी जोड़ी', 'मेहनत से और मज़बूत होने वाला रिश्ता', 'चिंगारी है, पर आसान नहीं'],
    KV: ['किस्मत वाला बायस: फ़ैनसाइन में नज़र मिले तो आपको याद रखेंगे', 'सच्चे फ़ैन की जोड़ी: मुश्किल दिनों में आप उनकी ऊर्जा हैं', 'लंबा फ़ैनडम: जितना देखें, उतना डूबें', 'प्यार-नफ़रत वाला बायस: छोड़ना चाहें, छोड़ न पाएँ'],
    POS: byGan([['लीडर', 'जो आगे चलकर टीम को संभाले'], ['सब-वोकल', 'जो हार्मनी से ग्रुप को जोड़े'], ['सेंटर', 'जो स्टेज के बीच में चमके'], ['मेन वोकल', 'एक पंक्ति में सबका दिल छू ले'], ['सबसे बड़े सदस्य', 'टीम का अडिग सहारा'],
      ['टीम के देखभाल करने वाले', 'जो हर सदस्य का ख़याल रखे'], ['मेन डांसर', 'तेज़ कोरियोग्राफ़ी की ताक़त'], ['विज़ुअल', 'एक फ़्रेम में ट्रेंड हो जाए'], ['मेन रैपर और प्रोड्यूसर', 'बड़ी तस्वीर देखकर गाने रचे'], ['गीतकार', 'भावनाओं को बोलों में बदले']]),
  };
  // 점수 → 0~3 칸(85·70·55 기준)
  const band = s => (s >= 85 ? 0 : s >= 70 ? 1 : s >= 55 ? 2 : 3);
  const fill = (t, o) => t.replace(/\{(\w)\}/g, (_, k) => o[k] ?? '');
  const pickLang = (q, nav) => (L[q] ? q : Object.keys(L).find(k => (nav || '').toLowerCase().startsWith(k)) || 'en');
  return { L, CODES, band, fill, pickLang };
});
