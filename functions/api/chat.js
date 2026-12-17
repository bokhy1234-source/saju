// Cloudflare Pages Function: POST /api/chat — 사주 정보표를 근거로 Claude가 답함
// 필요한 Cloudflare 비밀값: ANTHROPIC_API_KEY, TEST_PASS(테스트 기간 동안 아무나 못 쓰게)
import Anthropic from '@anthropic-ai/sdk';
import Chat from '../../chat.js';

const MODELS = ['claude-haiku-5-5', 'claude-sonnet-5-5', 'claude-opus-5-5'];
const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥';
const isGZ = s => typeof s === 'string' && s.length === 2 && GAN.includes(s[0]) && ZHI.includes(s[1]);
const int = (v, lo, hi) => (Number.isInteger(v) && v >= lo && v <= hi ? v : null);
const json = (body, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });

// 브라우저가 계산해 보낸 명식은 형식만 맞는 값으로 다시 만들어 씀(프롬프트에 엉뚱한 글이 섞이지 않게)
function cleanChart(c) {
  const p = c && c.pillars, i = c && c.input;
  if (!p || !i || ![p.year, p.month, p.day].every(isGZ) || (p.hour != null && !isGZ(p.hour))) return null;
  if (!Array.isArray(c.daYun) || c.daYun.length > 12 || !c.daYun.every(d => isGZ(d.ganZhi))) return null;
  const year = int(i.year, 1900, 2100), month = int(i.month, 1, 12), day = int(i.day, 1, 31);
  if (!year || !month || !day || !['M', 'F'].includes(i.gender) || !'木火土金水'.includes(c.dayMaster && c.dayMaster.element)) return null;
  const elements = {};
  for (const k of '木火土金水') elements[k] = int(c.elements && c.elements[k], 0, 8) ?? 0;
  return {
    input: { year, month, day, hour: int(i.hour, 0, 23), minute: int(i.minute, 0, 59) || 0, gender: i.gender },
    hourKnown: p.hour != null, solarTime: /^\d\d:\d\d$/.test(c.solarTime) ? c.solarTime : '',
    pillars: { year: p.year, month: p.month, day: p.day, hour: p.hour || null }, elements,
    dayMaster: { gan: p.day[0], element: c.dayMaster.element },
    daYun: c.daYun.map(d => ({ ganZhi: d.ganZhi, startAge: int(d.startAge, 0, 120) ?? 0, startYear: int(d.startYear, 1900, 2200) ?? 0 })),
  };
}

export async function onRequestPost({ request, env }) {
  if (!env.ANTHROPIC_API_KEY || !env.TEST_PASS) return json({ error: '서버에 키가 아직 설정되지 않았어요.' }, 503);
  if (request.headers.get('x-test-pass') !== env.TEST_PASS) return json({ error: '테스트 비밀번호가 틀렸어요.' }, 401);
  let b;
  try { b = await request.json(); } catch { return json({ error: '잘못된 요청' }, 400); }
  const chart = cleanChart(b.chart), model = MODELS.includes(b.model) ? b.model : MODELS[0];
  const persona = Chat.PERSONAS[b.persona] ? b.persona : 'hyejin';
  const msgs = Array.isArray(b.messages) ? b.messages.slice(-19) : [];
  if (!chart) return json({ error: '사주 정보가 올바르지 않아요.' }, 400);
  if (msgs.length % 2 !== 1 || !msgs.every((m, k) => m && m.role === (k % 2 === msgs.length % 2 ? 'assistant' : 'user') && typeof m.content === 'string' && m.content.length <= 1000))
    return json({ error: '대화 형식이 올바르지 않아요.' }, 400);

  const client = new Anthropic({ apiKey: env.ANTHROPIC_API_KEY });
  const req = { model, max_tokens: 2000, system: Chat.system(chart, persona), messages: msgs, output_config: { effort: 'low' } };
  try {
    // Haiku는 서버 쪽 대체 모델 기능이 없어 그대로, Sonnet·Opus는 거절 시 자동으로 다른 모델이 이어 답함
    const r = model === 'claude-haiku-5-5' ? await client.messages.create(req)
      : await client.beta.messages.create({ ...req, betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' });
    if (r.stop_reason === 'refusal') return json({ error: '이 질문에는 답하기 어려워요. 다르게 물어봐 주세요.' }, 200);
    const text = r.content.filter(x => x.type === 'text').map(x => x.text).join('');
    return json({ text, model: r.model, usage: { input: r.usage.input_tokens, output: r.usage.output_tokens } });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return json({ error: 'Anthropic 키가 올바르지 않아요.' }, 502);
    if (e instanceof Anthropic.RateLimitError) return json({ error: '지금 대화가 몰렸어요. 잠시 뒤 다시 해 주세요.' }, 429);
    if (e instanceof Anthropic.APIError) return json({ error: `AI 오류(${e.status})` }, 502);
    return json({ error: 'AI에 연결하지 못했어요.' }, 502);
  }
}
