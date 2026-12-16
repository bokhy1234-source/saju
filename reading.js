// 해석 엔진: 팔자 → 십신·신강약·용신(억부) → 단정형 해석 문장 (사주풀이, 오늘의 운세, 연애·궁합)
// 학파: 억부용신 단순화 + 조후 보조. shortcut: 격국·합화·지장간 비중은 미반영, 전문가 검수 후 확장
(function (root, factory) {
  if (typeof module !== 'undefined' && module.exports) module.exports = factory();
  else root.Reading = factory();
})(this, function () {
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
  const ELS = '木火土金水'; // 상생 순서: 木→火→土→金→水→木
  const elOfGan = g => ELS[Math.floor(GAN.indexOf(g) / 2)];
  const MAIN = '癸己甲乙戊丙丁己庚辛戊壬'; // 지지 본기(대표 천간)
  const stemOf = ch => (GAN.includes(ch) ? ch : MAIN[ZHI.indexOf(ch)]);
  const el = ch => elOfGan(stemOf(ch));
  const yang = ch => GAN.indexOf(stemOf(ch)) % 2 === 0;
  const clash = (a, b) => Math.abs(ZHI.indexOf(a) - ZHI.indexOf(b)) === 6;
  const LIUHE = { 子: '丑', 丑: '子', 寅: '亥', 亥: '寅', 卯: '戌', 戌: '卯', 辰: '酉', 酉: '辰', 巳: '申', 申: '巳', 午: '未', 未: '午' };
  const GANHE = { 甲: '己', 己: '甲', 乙: '庚', 庚: '乙', 丙: '辛', 辛: '丙', 丁: '壬', 壬: '丁', 戊: '癸', 癸: '戊' };
  const KO = { 木: '목(나무)', 火: '화(불)', 土: '토(흙)', 金: '금(쇠)', 水: '수(물)' };

  // 일간 기준 다른 글자의 십신
  const GROUP = ['비겁', '식상', '재성', '관성', '인성'];
  const NAMES = [['비견', '겁재'], ['식신', '상관'], ['편재', '정재'], ['편관', '정관'], ['편인', '정인']];
  const relIdx = (me, ch) => (ELS.indexOf(el(ch)) - ELS.indexOf(elOfGan(me)) + 5) % 5;
  const tenGod = (me, ch) => NAMES[relIdx(me, ch)][yang(me) === yang(ch) ? 0 : 1];
  const groupEl = (me, gi) => ELS[(ELS.indexOf(elOfGan(me)) + gi) % 5];

  // [상징, 겉과 속(후크), 강점과 약점]
  const DAY_MASTER = {
    甲: ['큰 나무', '듬직하고 리더처럼 보이지만, 속으로는 인정받고 싶은 마음이 누구보다 큽니다. 칭찬 한마디에 밤새 일하는 사람이죠.', '앞장서서 판을 여는 힘이 있습니다. 대신 자존심 때문에 굽혀야 할 때 굽히지 못해, 다 된 일을 놓친 적이 있을 겁니다.'],
    乙: ['풀과 덩굴', '순하고 부드러워 보이지만, 속은 누구보다 질깁니다. 한번 마음먹으면 돌아서 가더라도 결국 해냅니다.', '사람 사이를 엮는 재주가 탁월합니다. 대신 눈치를 너무 봐서, 내 몫을 말 못 하고 넘어간 일이 한두 번이 아닙니다.'],
    丙: ['태양', '늘 밝고 에너지 넘쳐 보이지만, 혼자 있을 때 꺼지듯 지치는 순간이 있습니다. 남들은 당신이 힘든 줄 모릅니다.', '어디서든 분위기를 바꾸는 존재감이 있습니다. 대신 시작은 화끈한데 마무리가 약해, 벌여 놓고 못 거둔 일이 있죠.'],
    丁: ['촛불', '조용해 보이지만 속에 불이 있습니다. 한번 서운하면 겉으론 웃어도 마음속 장부에 다 적어 둡니다.', '한 가지를 깊게 파고드는 집중력은 누구도 못 따라옵니다. 대신 상처를 오래 품어서 스스로를 태웁니다.'],
    戊: ['큰 산', '무덤덤해 보여도 정이 깊습니다. 다만 표현을 안 해서, 가장 가까운 사람이 당신 마음을 가장 모릅니다.', '흔들리지 않는 신뢰감이 최고의 무기입니다. 대신 한번 정하면 안 바꾸는 고집 때문에 기회를 흘려보냅니다.'],
    己: ['기름진 논밭', '남 챙기느라 바쁜데, 정작 내 속은 아무도 안 챙겨 줍니다. "나만 손해 보나" 하는 생각, 자주 하시죠?', '사람과 일을 키워내는 실속형입니다. 대신 걱정을 미리 당겨 하느라 아직 오지도 않은 일에 지칩니다.'],
    庚: ['바위와 쇠', '차가워 보이지만 내 사람에겐 끝까지 의리를 지킵니다. 배신만큼은 절대 용서하지 못합니다.', '결단이 빠르고 밀어붙이는 힘이 셉니다. 대신 말이 직설적이라 모르는 사이 적을 만들어 왔습니다.'],
    辛: ['다듬어진 보석', '세련되고 깔끔해 보이지만, 속으론 남의 평가에 무척 예민합니다. 지나가는 말 한마디를 며칠씩 곱씹습니다.', '감각과 안목이 남다릅니다. 대신 완벽해야 시작하는 성격 때문에 미뤄 둔 일이 쌓여 있습니다.'],
    壬: ['큰 강과 바다', '털털하고 대범해 보이지만, 머릿속은 쉬지 않고 계산 중입니다. 속을 다 보여주는 사람은 거의 없습니다.', '판을 크게 보고 머리 회전이 빠릅니다. 대신 한곳에 오래 못 머물러, 쌓일 만하면 떠나는 패턴이 있습니다.'],
    癸: ['이슬과 비', '조용하고 착해 보이지만, 생각이 끝없이 이어져 잠 못 드는 밤이 많습니다. 남의 감정까지 다 떠안는 타입입니다.', '남의 마음을 꿰뚫는 직관이 있습니다. 대신 혼자 상상하고 혼자 결론 내리다 스스로를 괴롭힙니다.'],
  };
  const MANY = {
    비겁: ['남 밑에서 시키는 일만 하면 숨이 막히는 사람입니다. 내 일을 내 방식대로 해야 살아납니다.', '자영업, 프리랜서, 영업, 스포츠처럼 내 이름으로 뛰는 일', '돈이 들어와도 사람 때문에 나갑니다. 동업과 보증은 평생 피하세요.'],
    식상: ['말과 아이디어가 넘쳐서, 표현할 무대가 없으면 시들어 버리는 사람입니다.', '말·글·콘텐츠, 교육, 요리, 서비스, 기획처럼 재능을 보여주는 일', '재능이 곧 돈입니다. 월급보다 내 재주로 버는 돈이 훨씬 큽니다.'],
    재성: ['돈 냄새를 기가 막히게 맡는 현실주의자입니다. 손해 보는 장사는 절대 안 합니다.', '사업, 금융, 유통, 부동산, 마케팅처럼 돈의 흐름을 다루는 일', '돈 버는 감각은 타고났습니다. 문제는 욕심입니다. 한 번의 무리한 투자가 몇 년을 날립니다.'],
    관성: ['책임감이 몸에 밴 사람입니다. 맡은 일은 아파도 해내고, 그래서 늘 피곤합니다.', '공직, 대기업, 관리직, 법·행정처럼 체계 안에서 올라가는 일', '명예가 먼저 오고 돈은 따라옵니다. 자리가 올라갈수록 재물도 커집니다.'],
    인성: ['생각이 깊고 배움에 욕심이 많은 사람입니다. 다만 생각이 행동보다 늘 한발 앞서갑니다.', '교육, 연구, 상담, 의료, 자격증 기반 전문직', '문서와 자격이 재산입니다. 부동산과 계약에서 큰돈이 들어옵니다.'],
  };
  const NONE = {
    비겁: '그리고 결정적인 순간에 기댈 내 편이 부족합니다. 혼자 다 짊어지는 습관부터 버리세요.',
    식상: '그런데 하고 싶은 말을 삼키는 버릇이 있습니다. 표현하지 않은 마음은 아무도 알아주지 않습니다.',
    재성: '그런데 돈 관리에는 의외로 허술합니다. 통장이 저절로 모이게 만드는 장치가 꼭 필요합니다.',
    관성: '그리고 누가 시키는 걸 본능적으로 싫어합니다. 조직에 오래 있으면 병이 납니다.',
    인성: '그리고 남의 도움을 잘 안 받습니다. 혼자 해결하려다 일을 키우는 경우가 많습니다.',
  };
  const SPOUSE = {
    비견: '친구 같은 대등한 상대', 겁재: '불꽃 튀지만 주도권을 다투는 상대', 식신: '편안하고 다정한, 함께 먹고 노는 상대',
    상관: '말이 잘 통하지만 말로 상처 주기 쉬운 상대', 편재: '활동적이고 매력 있는 자유로운 상대', 정재: '성실하고 현실적인 상대',
    편관: '카리스마가 강해 끌리지만 긴장감 있는 상대', 정관: '반듯하고 책임감 있는 상대', 편인: '독특하고 생각이 깊은 상대', 정인: '나를 챙기고 보살펴 주는 상대',
  };
  const LOVE_STYLE = {
    甲: '좋아하면 직진합니다. 다만 이끌려다 보면 어느새 "내 말대로 해"가 되어 있습니다.',
    乙: '은근히 다가가 오래 붙잡는 연애입니다. 상대에게 맞춰 주다 혼자 지치는 게 문제입니다.',
    丙: '첫눈에 불붙는 연애입니다. 표현은 확실한데, 식는 것도 빨라 보여 상대를 불안하게 합니다.',
    丁: '한 사람만 깊게 사랑합니다. 서운함을 말 안 하고 쌓아 두다 한 번에 터뜨립니다.',
    戊: '느리지만 한번 시작하면 끝까지 갑니다. 표현이 부족해 "나 좋아하긴 해?" 소리를 꼭 듣습니다.',
    己: '살뜰히 챙겨 주는 연애입니다. 그런데 준 만큼 못 받으면 혼자 서운해하고 계산하게 됩니다.',
    庚: '밀당 없이 확실한 연애입니다. 내 사람은 지키지만, 말투가 차가워 오해를 삽니다.',
    辛: '기준이 높고 까다롭습니다. 섬세한 배려를 바라고, 작은 실망 하나에 마음이 확 식습니다.',
    壬: '구속을 싫어하는 자유로운 연애입니다. 상대는 당신 속을 몰라 늘 불안합니다.',
    癸: '상대 마음을 먼저 읽는 다정한 연애입니다. 하지만 혼자 상상하고 혼자 상처받습니다.',
  };
  // 십신별 [미래-상승, 미래-조심, 과거-상승, 과거-조심, 월-상승, 월-조심]
  const P = {
    비견: ['내 힘으로 판을 벌리는 때입니다. 독립, 창업, 내 이름을 건 일에 운이 붙습니다.', '내 몫을 노리는 사람이 늘어납니다. 이때 동업·보증·돈거래를 하면 반드시 후회합니다.', '남 밑에서 벗어나 내 힘으로 서기 시작했습니다. 그때 생긴 고집이 지금의 버팀목입니다.', '믿었던 사람과 경쟁하거나 갈라섰습니다. 사람 때문에 돈과 마음을 함께 잃었습니다.', '내 일 시작', '동업·보증 금지'],
    겁재: ['승부를 걸어 판을 뒤집는 때입니다. 경쟁에서 이깁니다. 단, 이긴 뒤 새는 돈을 막으세요.', '돈이 새는 구멍이 생깁니다. 빌려준 돈은 안 돌아오고, 충동적인 결정이 큰 손해가 됩니다.', '경쟁 속에서 악착같이 버텨 자리를 지켜냈습니다.', '돈이 모이질 않았습니다. 벌어도 나갈 곳이 생겼고, 사람에게 크게 데인 기억이 있습니다.', '승부수', '지출 폭탄 주의'],
    식신: ['먹고사는 걱정이 줄고 여유가 생깁니다. 하고 싶던 일을 시작하면 그게 밥줄이 됩니다.', '편안함에 젖어 기회를 놓칩니다. 늘어지는 순간 남이 내 자리를 가져갑니다.', '비교적 마음 편히 하고 싶은 걸 하며 지냈습니다. 그때 익힌 재주가 지금 당신의 무기입니다.', '몸은 편했지만 이룬 게 없다는 허전함이 컸습니다.', '새 일 시작', '늘어지면 손해'],
    상관: ['틀을 깨고 나가는 때입니다. 이직, 독립, 새로운 도전이 전부 기회로 바뀝니다.', '말 한마디가 화를 부릅니다. 윗사람과 부딪히고, 홧김에 그만두면 반드시 후회합니다.', '남들이 말려도 내 방식대로 밀어붙여 길을 텄습니다.', '윗사람과 부딪히고 조직이 답답했습니다. 그만두고 싶다는 생각을 수없이 했죠.', '이직·도전', '말실수 주의'],
    편재: ['큰돈이 움직입니다. 사업, 투자, 이동, 해외. 판을 크게 벌일수록 크게 들어옵니다.', '크게 들어오는 만큼 크게 나갑니다. 투자 권유, 한탕 제안이 이때 최대의 함정입니다.', '돈의 흐름이 커지고 바깥 활동이 많았습니다. 크게 벌어 본 경험이 그때 생겼습니다.', '돈이 들어오는 듯하다 크게 빠져나갔습니다. 무리한 투자나 이동으로 고생했습니다.', '큰돈 기회', '투자 사기 주의'],
    정재: ['성실하게 쌓은 것이 통장에 찍힙니다. 저축, 내 집, 안정된 수입이 들어옵니다.', '아끼고 아껴도 돈 걱정이 떠나지 않습니다. 작은 돈에 매달리다 큰 기회를 놓칩니다.', '꼬박꼬박 벌고 모으며 기반을 다졌습니다. 지금의 안정은 그때 쌓은 것입니다.', '아무리 일해도 손에 남는 게 적어 답답했습니다.', '수입 상승', '돈 걱정'],
    편관: ['큰 책임을 맡아 한 단계 올라섭니다. 힘든 만큼 보상이 확실하게 옵니다.', '위에서 누르고 옆에서 치는 압박이 옵니다. 몸과 마음이 동시에 지칩니다. 버티는 사람이 이깁니다.', '압박 속에서 버텨 내며 강해졌습니다. 그 시절을 견딘 덕에 지금의 배짱이 생겼습니다.', '숨 막히는 압박과 책임에 짓눌렸습니다. 몸이 먼저 신호를 보냈을 겁니다.', '승진·책임 기회', '압박·과로 주의'],
    정관: ['인정받고 자리가 올라갑니다. 승진, 합격, 좋은 직장. 이름이 서는 때입니다.', '규칙과 체면에 묶여 답답합니다. 남의 시선 때문에 하고 싶은 걸 자꾸 미룹니다.', '반듯하게 인정받으며 자리를 잡았습니다.', '규칙과 눈치 속에서 나를 잃어 갔습니다.', '인정·합격', '체면 구김 주의'],
    편인: ['남들이 못 보는 것이 보이는 때입니다. 공부, 자격, 전문 분야로 방향을 틀면 크게 됩니다.', '생각만 많고 손에 잡히는 게 없습니다. 이유 없이 외롭고, 시작한 일을 자꾸 바꿉니다.', '남다른 관심사를 파고들며 나만의 무기를 만들었습니다.', '방황했습니다. 무엇을 해야 할지 몰라 이것저것 바꿨고, 많이 외로웠습니다.', '공부·아이디어', '잡생각·외로움'],
    정인: ['귀인이 나타나고 문서운이 터집니다. 계약, 합격, 집. 도장 찍는 일이 잘 풀립니다.', '남에게 기대다 기회를 놓칩니다. 누가 해 주길 기다리면 아무것도 안 바뀝니다.', '누군가의 든든한 도움을 받았습니다. 그 은혜가 지금도 마음에 남아 있죠.', '기대고 싶었지만 기댈 곳이 마땅치 않았습니다.', '계약·귀인', '의존 주의'],
  };
  // 오늘의 운세: 십신별 [상승 한마디, 조심 한마디, 돈, 연애, 일]
  const DAY = {
    비견: ['내 뜻대로 밀어붙여도 되는 날', '고집 부리면 사람을 잃는 날', '돈 거래는 반반, 계산은 정확히 하세요', '친구 같은 편한 만남이 좋습니다', '혼자 처리하는 일이 잘 풀립니다'],
    겁재: ['승부를 걸면 이기는 날', '충동 지출이 터지는 날', '지갑을 닫으세요. 오늘 산 건 후회합니다', '경쟁자가 신경 쓰이는 날입니다', '경쟁, 협상, 발표에 강합니다'],
    식신: ['마음 편하고 먹을 복이 있는 날', '늘어지다 할 일을 놓치는 날', '작은 즐거움에 쓰는 돈은 아깝지 않습니다', '같이 맛있는 걸 먹으면 확 가까워집니다', '아이디어를 꺼내 보세요'],
    상관: ['말발이 서는 날, 내 생각을 밝히세요', '말 한마디가 화를 부르는 날', '홧김에 결제하지 마세요', '솔직함이 매력도 되고 상처도 됩니다', '윗사람 앞에서는 한 번만 참으세요'],
    편재: ['뜻밖의 돈이나 기회가 들어오는 날', '큰돈 쓰고 후회하는 날', '오늘 들어온 투자 제안은 내일 결정하세요', '새 인연이 생길 수 있는 날입니다', '밖으로 나가 움직일수록 좋습니다'],
    정재: ['꼼꼼함이 보상받는 날', '돈 계산에 예민해지는 날', '들어올 돈이 들어옵니다. 오늘 가계부를 쓰세요', '안정된 관계에 좋은 날입니다', '마무리와 정산에 좋습니다'],
    편관: ['책임을 맡으면 빛나는 날', '압박에 몸과 마음이 지치는 날', '벌금, 과태료, 수수료를 조심하세요', '강한 사람에게 끌리는 날입니다', '무리한 일정은 하나 빼세요'],
    정관: ['인정받는 날, 단정하게 보이세요', '규칙에 걸리기 쉬운 날', '정직하게 받는 돈이 들어옵니다', '진지한 만남, 소개팅에 좋습니다', '보고, 면접, 서류에 좋습니다'],
    편인: ['직감이 맞아떨어지는 날', '잡생각으로 하루를 날리는 날', '충동구매 대신 배우는 데 쓰세요', '혼자만의 시간이 필요한 날입니다', '기획과 연구에 집중하세요'],
    정인: ['도와주는 사람이 나타나는 날', '남 탓을 하고 싶어지는 날', '문서나 계약 관련 돈이 정리됩니다', '챙겨 주는 사람에게 마음이 갑니다', '서류, 계약, 공부에 좋습니다'],
  };
  const LUCK = { 木: ['초록', '동쪽', '3, 8'], 火: ['빨강', '남쪽', '2, 7'], 土: ['노랑·베이지', '가운데(집 근처)', '5, 10'], 金: ['흰색·은색', '서쪽', '4, 9'], 水: ['검정·남색', '북쪽', '1, 6'] };
  const ORGAN = { 木: '간·담, 눈, 근육', 火: '심장·혈관, 혈압', 土: '위장, 소화기', 金: '폐·대장, 피부, 호흡기', 水: '신장·방광, 허리' };
  const HOURS = ['밤 11시~새벽 1시', '새벽 1~3시', '새벽 3~5시', '새벽 5~7시', '아침 7~9시', '오전 9~11시', '오전 11시~오후 1시', '오후 1~3시', '오후 3~5시', '오후 5~7시', '저녁 7~9시', '밤 9~11시'];

  function analyze(c) {
    const me = c.pillars.day[0], Pl = c.pillars;
    // 글자 목록: [글자, 가중치]. 일간 제외, 월지(월령)는 3배
    const chars = [[Pl.year[0], 1], [Pl.year[1], 1], [Pl.month[0], 1], [Pl.month[1], 3], [Pl.day[1], 1]];
    if (Pl.hour) chars.push([Pl.hour[0], 1], [Pl.hour[1], 1]);
    const groupCount = [0, 0, 0, 0, 0], groupW = [0, 0, 0, 0, 0];
    chars.forEach(([ch, w]) => { const r = relIdx(me, ch); groupCount[r]++; groupW[r] += w; });
    const total = groupW.reduce((a, b) => a + b, 0);
    const support = groupW[0] + groupW[4];
    const strong = support / total >= 0.5;
    // 억부: 강하면 설기·극하는 쪽(식상·재·관), 약하면 돕는 쪽(인성·비겁) 중 가장 부족한 기운
    const yongG = (strong ? [1, 2, 3] : [4, 0]).reduce((a, b) => (groupCount[b] < groupCount[a] ? b : a));
    const giG = (strong ? [0, 4] : [1, 2, 3]).reduce((a, b) => (groupW[b] > groupW[a] ? b : a));
    return { me, groupCount, strong, supportPct: Math.round(support / total * 100), yong: groupEl(me, yongG), yongG, gi: groupEl(me, giG), giG };
  }

  // 상승/조심 두 가지로만 판정: 용신·희신 vs 기신 개수, 동률이면 천간 십신이 나에게 필요한 쪽인지로 가름
  function tone(a, gz) {
    const heui = ELS[(ELS.indexOf(a.yong) + 4) % 5];
    let s = 0;
    [gz[0], gz[1]].map(el).forEach(e => { if (e === a.yong || e === heui) s++; if (e === a.gi) s--; });
    if (s === 0) s = (a.strong ? [1, 2, 3] : [4, 0]).includes(relIdx(a.me, gz[0])) ? 1 : -1;
    return s > 0 ? '상승' : '조심';
  }
  const pick = (tg, t, k) => P[tg][k + (t === '상승' ? 0 : 1)];

  // 받침 유무로 조사 선택: josa('정재', '이가') → '정재가'
  const josa = (w, pair) => { const c = w.charCodeAt(w.length - 1) - 0xac00; return w + (c >= 0 && c < 11172 && c % 28 ? pair[0] : pair[1]); };
  const yearGZ = y => GAN[(y - 4) % 10] + ZHI[(y - 4) % 12];
  // 양력 m월의 대표 월주(그달 절입 이후 기준): 1월=丑월(전년도 간), 2월=寅월 …
  function monthGZ(y, m) {
    const yy = m === 1 ? y - 1 : y, k = m === 1 ? 11 : m - 2;
    const start = ((GAN.indexOf(yearGZ(yy)[0]) % 5) * 2 + 2) % 10;
    return GAN[(start + k) % 10] + ZHI[m % 12];
  }
  const event = (z, dayZ) => (clash(z, dayZ) ? ' 이사, 이직, 이별 같은 큰 변동이 옵니다.' : LIUHE[z] === dayZ ? ' 새 인연이나 중요한 계약이 들어옵니다.' : '');

  // 사주로 본 타고난 성향(Big Five 비교용): 1 높음, 0 보통, -1 낮음
  // shortcut: 십신 개수 기반 단순 점수, 성격검사 데이터가 쌓이면 가중치 보정
  function traits(a, me) {
    const g = a.groupCount, lv = (x, hi, lo) => (x >= hi ? 1 : x <= lo ? -1 : 0);
    return {
      E: lv(g[1] + g[2] - g[4] + (yang(me) ? 1 : -1), 2, 0),
      A: lv(g[4] + g[1] - (a.strong ? g[0] : 0), 3, 1),
      C: lv(g[3] + g[2] - g[1], 2, 0),
      N: lv((a.strong ? -1 : 1) + g[3] - g[2], 2, 0),
      O: lv(g[1] + g[4] - g[3], 3, 1),
    };
  }

  // c: 명식, opts: { now, month, pastChecks:[{year,text}], status:{love:'솔로'|'연애중'|'기혼', job:'직장'|'사업'|'학생'|''} }
  function read(c, opts = {}) {
    const now = opts.now || new Date().getFullYear(), monthNow = opts.month || new Date().getMonth() + 1;
    const status = opts.status || {}, checks = opts.pastChecks || [];
    const a = analyze(c), me = a.me, Pl = c.pillars;
    const [img, hook, edge] = DAY_MASTER[me];
    const top = [0, 1, 2, 3, 4].reduce((x, y) => (a.groupCount[y] > a.groupCount[x] ? y : x));
    const missing = [0, 1, 2, 3, 4].filter(g => a.groupCount[g] === 0);
    const female = c.input.gender === 'F';
    const birth = c.input.year;
    const ages = d => `${d.startYear - birth}~${d.startYear - birth + 9}세 (${d.startYear}~${d.startYear + 9}년)`;

    const persona = `당신은 <b>${img}</b>입니다. ${hook}<br><br>${edge}<br><br>` +
      `${MANY[GROUP[top]][0]} ${missing.length ? NONE[GROUP[missing[0]]] : ''}<br><br>` +
      (a.strong ? '한마디로, 남이 끌어 주길 기다리면 안 되는 사주입니다. 내가 밀고 나갈 때 운이 열립니다.' : '한마디로, 혼자 버티면 안 되는 사주입니다. 사람과 배움의 힘을 빌릴 때 운이 열립니다.');

    // 지나온 길: 지금 이전의 대운별 + 그 안의 특정 연도(과거 신호)
    const past = c.daYun.filter(d => d.startYear + 9 < now && d.startYear - birth >= 5).map(d => {
      const t = tone(a, d.ganZhi), tg = tenGod(me, d.ganZhi[0]);
      const yrs = checks.filter(x => x.year >= d.startYear && x.year <= d.startYear + 9).map(x => x.text);
      return { label: ages(d), tone: t, text: pick(tg, t, 2) + (yrs.length ? `<br>${yrs.join(' ')}` : '') };
    });

    // 앞으로: 지금 대운, 올해·내년, 다음 대운, 12개월
    const dy = c.daYun.filter(d => d.startYear <= now).pop(), next = c.daYun.find(d => d.startYear > now);
    const future = [];
    if (dy) { const t = tone(a, dy.ganZhi); future.push({ label: `지금의 10년 · ${ages(dy)}`, tone: t, text: pick(tenGod(me, dy.ganZhi[0]), t, 0) }); }
    const years = monthNow >= 11 ? [now + 1, now + 2] : [now, now + 1];
    years.forEach(y => { const gz = yearGZ(y), t = tone(a, gz); future.push({ label: `${y}년`, tone: t, text: pick(tenGod(me, gz[0]), t, 0) + event(gz[1], Pl.day[1]) }); });
    if (next) { const t = tone(a, next.ganZhi); future.push({ label: `다음 10년 · ${ages(next)}`, tone: t, text: pick(tenGod(me, next.ganZhi[0]), t, 0) }); }
    const months = [];
    for (let k = 0; k < 12; k++) {
      const m = (monthNow - 1 + k) % 12 + 1, y = now + Math.floor((monthNow - 1 + k) / 12), gz = monthGZ(y, m), t = tone(a, gz), tg = tenGod(me, gz[0]);
      months.push({ y, m, label: `${y}년 ${m}월`, tone: t, tg, text: pick(tg, t, 4) + (clash(gz[1], Pl.day[1]) ? ' · 변동' : LIUHE[gz[1]] === Pl.day[1] ? ' · 인연' : '') });
    }
    const bestM = (gods) => months.find(x => x.tone === '상승' && gods.includes(x.tg));
    const goodM = months.filter(x => x.tone === '상승').map(x => `${x.m}월`), badM = months.filter(x => x.tone === '조심').map(x => `${x.m}월`);

    const g = MANY[GROUP[top]];
    const topics = [];
    topics.push(['재물운', (a.strong ? '돈을 감당할 그릇이 큰 사주입니다. ' : a.groupCount[2] >= 3 ? '돈은 눈앞에 많이 오가는데 손에 쥐는 힘이 약합니다. 큰돈보다 지키는 돈이 먼저입니다. ' : '한 방보다 차곡차곡 쌓는 돈이 맞는 사주입니다. ') + g[2] +
      ((m => (m ? ` 앞으로 1년 중 돈이 들어오는 달은 <b>${m.m}월</b>입니다.` : ''))(bestM(['편재', '정재', '식신'])))]);
    const jobGods = { 직장: [['정관', '편관'], '승진·이직 타이밍'], 사업: [['편재', '정재', '식신'], '매출이 뛰는 달'], 학생: [['정인', '편인', '정관'], '시험·합격운이 좋은 달'] }[status.job];
    const jm = jobGods && bestM(jobGods[0]);
    topics.push(['일과 적성', `잘 맞는 분야는 <b>${g[1]}</b>입니다. ${a.groupCount[3] ? '' : '윗사람 밑에서 오래 버티는 체질이 아닙니다. '}${a.groupCount[1] ? '재능을 드러낼수록 기회가 옵니다.' : '조용히 실력을 쌓아 결과로 증명하는 사람입니다.'}` +
      (jm ? `<br>${jobGods[1]}: <b>${jm.y}년 ${jm.m}월</b>` : '')]);
    const spouseEl = groupEl(me, female ? 3 : 2), spouseGod = tenGod(me, Pl.day[1]), spouseN = a.groupCount[female ? 3 : 2];
    const loveYear = years.find(y => [...yearGZ(y)].some(ch => el(ch) === spouseEl));
    const loveText = status.love === '기혼'
      ? `배우자 자리에 <b>${josa(spouseGod, '이가')}</b> 앉아 있어, ${josa(SPOUSE[spouseGod], '과와')} 사는 사주입니다. ${years.some(y => clash(yearGZ(y)[1], Pl.day[1])) ? '앞으로 2년 안에 부부 사이에 큰 변화가 한 번 옵니다. 대화가 답입니다.' : '서로 맞춰 가면 갈수록 편해지는 관계입니다.'}`
      : `<b>${josa(SPOUSE[spouseGod], '과와')}</b> 인연이 깊은 사주입니다. ` +
        (spouseN === 0 ? '사주에 인연의 기운이 드러나 있지 않아, 기다리면 안 오고 직접 나서야 옵니다. ' : spouseN >= 3 ? '인연은 많은데 고르기가 어렵습니다. 끌림 말고 신뢰로 고르세요. ' : '') +
        (loveYear ? `<b>${loveYear}년</b>에 인연의 기운이 들어옵니다.${status.love === '연애중' ? ' 지금 관계가 한 단계 나아갑니다.' : ' 이때 만나는 사람을 놓치지 마세요.'}` : `앞으로 2년은 인연보다 내 삶을 다지는 때입니다.${status.love === '연애중' ? ' 지금 사람을 지키는 게 먼저입니다.' : ''}`);
    topics.push(['연애와 결혼', loveText]);
    const zero = Object.keys(c.elements).filter(k => c.elements[k] === 0);
    const weak = zero.length ? zero : [Object.keys(c.elements).reduce((x, y) => (c.elements[y] < c.elements[x] ? y : x))];
    topics.push(['건강', `<b>${weak.map(e => ORGAN[e]).join(' / ')}</b> 쪽이 약하게 타고났습니다. 피곤이 쌓이면 여기부터 신호가 옵니다.<br><small>운세로 보는 경향일 뿐, 건강 문제는 꼭 의사와 상의하세요.</small>`]);
    const [color, dir, num] = LUCK[a.yong];
    topics.push(['나를 살리는 기운', `<b>${KO[a.yong]}</b>의 기운이 당신을 살립니다. 행운의 색 <b>${color}</b>, 방향 <b>${dir}</b>, 숫자 <b>${num}</b>.`]);

    const cur = future[0];
    const summary = `당신은 <b>${img}</b>. ${dy ? `지금 <b>${cur.tone === '상승' ? '올라가는' : '버텨야 하는'} 10년</b>에 서 있고, ` : ''}` +
      `${years[0]}년은 <b>${future.find(f => f.label === `${years[0]}년`).tone}운</b>입니다. ` +
      (goodM.length ? `잡아야 할 달은 <b>${goodM.slice(0, 3).join(', ')}</b>` : '') + (badM.length ? `, 몸을 낮출 달은 <b>${badM.slice(0, 2).join(', ')}</b>입니다.` : '입니다.');

    return { analysis: a, summary, persona, past, future, months, topics, traits: traits(a, me), yearTone: future.find(f => f.label === `${years[0]}년`).tone, year: years[0] };
  }

  // 오늘의 운세: 오늘 일진(day 간지)이 내 일간에 무엇인지(십신) + 용신 여부 + 내 일지와 충·합
  function today(c, dayGZ) {
    const a = analyze(c), me = a.me, tg = tenGod(me, dayGZ[0]), t = tone(a, dayGZ), [up, down, money, love, work] = DAY[tg];
    let stars = t === '상승' ? 4 : 2;
    const z = c.pillars.day[1];
    if (LIUHE[dayGZ[1]] === z) stars++;
    if (clash(dayGZ[1], z)) stars--;
    stars = Math.max(1, Math.min(5, stars));
    const luckyHours = [...ZHI].map((zz, i) => [zz, i]).filter(([zz]) => el(zz) === a.yong).map(([, i]) => HOURS[i]);
    return {
      stars, tone: t, head: t === '상승' ? up : down,
      lines: [['돈', money], ['연애', love], ['일', work]],
      note: clash(dayGZ[1], z) ? '오늘은 일정이 틀어지거나 말다툼이 생기기 쉽습니다. 한 템포 쉬어 가세요.' : LIUHE[dayGZ[1]] === z ? '오늘은 반가운 연락이나 좋은 만남이 있습니다.' : '',
      color: LUCK[a.yong][0], hours: luckyHours.slice(0, 2),
    };
  }

  // 궁합: 일간 합, 일지 합·충, 서로의 용신을 채워 주는지
  function match(c1, c2) {
    const a1 = analyze(c1), a2 = analyze(c2), d1 = c1.pillars.day, d2 = c2.pillars.day;
    const dom = c => Object.keys(c.elements).reduce((x, y) => (c.elements[y] > c.elements[x] ? y : x));
    let score = 60;
    const lines = [];
    if (GANHE[d1[0]] === d2[0]) { score += 15; lines.push('두 사람의 일간이 합을 이룹니다. 처음 봤을 때부터 끌리는, 설명이 안 되는 인연입니다.'); }
    if (LIUHE[d1[1]] === d2[1]) { score += 12; lines.push('배우자 자리끼리 합이 듭니다. 같이 살면 살수록 편해지는 사이입니다.'); }
    if (clash(d1[1], d2[1])) { score -= 15; lines.push('배우자 자리끼리 부딪힙니다. 끌림은 강한데 생활 습관에서 자주 싸웁니다.'); }
    if (dom(c2) === a1.yong) { score += 10; lines.push('상대가 당신에게 부족한 기운을 채워 줍니다. 곁에 있으면 일이 풀리는 사람입니다.'); }
    if (dom(c1) === a2.yong) { score += 10; lines.push('당신이 상대에게 필요한 기운을 갖고 있습니다. 상대는 당신에게 기대게 됩니다.'); }
    if (elOfGan(d1[0]) === elOfGan(d2[0])) { score += 3; lines.push('같은 기운을 타고나 친구처럼 말이 잘 통합니다. 다만 둘 다 고집을 꺾지 않습니다.'); }
    if (!lines.length) lines.push('서로 다른 세계의 두 사람입니다. 끌림보다 노력으로 만들어 가는 인연입니다.');
    score = Math.max(35, Math.min(98, score));
    const verdict = score >= 85 ? '놓치면 후회할 인연' : score >= 70 ? '잘 맞는 인연' : score >= 55 ? '노력하면 오래 가는 인연' : '불꽃은 튀지만 쉽지 않은 인연';
    return { score, verdict, lines, style: LOVE_STYLE[d1[0]], partnerStyle: LOVE_STYLE[d2[0]] };
  }

  return { tenGod, analyze, read, today, match, tone, yearGZ, monthGZ, josa, LOVE_STYLE };
});
