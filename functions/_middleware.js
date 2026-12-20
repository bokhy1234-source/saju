// 옛 주소(saju-eqf.pages.dev)와 www는 fatetok.com으로 영구 이동(경로·?뒤 값 그대로). 미리보기 배포(xxx.saju-eqf.pages.dev)는 그대로 둠
const OLD = new Set(['saju-eqf.pages.dev', 'www.fatetok.com']);

export async function onRequest({ request, next }) {
  const u = new URL(request.url);
  if (!OLD.has(u.hostname)) return next();
  u.hostname = 'fatetok.com';
  return Response.redirect(u.toString(), 301);
}
