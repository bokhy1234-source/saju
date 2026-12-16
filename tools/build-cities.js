// 출생지 데이터 생성: npm run build:cities → data/kr.json, data/world.json
// 국내: korea-sigungu-geocoding 경계(GeoJSON)의 중심점, 해외: GeoNames(all-the-cities, CC BY 4.0) 인구 1.5만 이상 + tz-lookup
const fs = require('fs');
const path = require('path');
const out = f => path.join(__dirname, '..', 'data', f);
fs.mkdirSync(path.dirname(out('x')), { recursive: true });

// geoData.js는 GeoJSON 리터럴뿐이라 실행하지 않고 JSON으로 파싱
const src = fs.readFileSync(require.resolve('korea-sigungu-geocoding/dist/geoData.js'), 'utf8');
const gj = JSON.parse(src.slice(src.indexOf('{', src.indexOf('exports.geoData = {')), src.lastIndexOf('};') + 1));
const SIDO = { 11: '서울', 26: '부산', 27: '대구', 28: '인천', 29: '광주', 30: '대전', 31: '울산', 36: '세종', 41: '경기', 42: '강원', 51: '강원', 43: '충북', 44: '충남', 45: '전북', 52: '전북', 46: '전남', 47: '경북', 48: '경남', 50: '제주' };
const kr = gj.features.map(f => {
  const g = f.geometry, rings = g.type === 'Polygon' ? [g.coordinates[0]] : g.coordinates.map(p => p[0]);
  const ring = rings.sort((a, b) => b.length - a.length)[0]; // 가장 큰 땅덩이(본토)의 중심
  const avg = i => +(ring.reduce((s, p) => s + p[i], 0) / ring.length).toFixed(3);
  const sido = SIDO[f.properties.sig_cd.slice(0, 2)];
  if (!sido) throw new Error('알 수 없는 시도 코드 ' + f.properties.sig_cd);
  const name = f.properties.sig_kor_nm.replace(/시(?=\S+구$)/, '시 '); // 전주시완산구 → 전주시 완산구
  return [`${sido} ${name.startsWith(sido) ? name.replace(/^\S+ /, '') : name}`, avg(0)]; // 서울 서울시 노원구 → 서울 노원구
}).sort((a, b) => a[0].localeCompare(b[0], 'ko'));
fs.writeFileSync(out('kr.json'), JSON.stringify(kr));

const tz = require('tz-lookup');
const world = require('all-the-cities').filter(c => c.population >= 15000 && c.country !== 'KR')
  .sort((a, b) => b.population - a.population)
  .map(c => { const [lon, lat] = c.loc.coordinates; return [c.name, c.country, +lon.toFixed(3), tz(lat, lon)]; });
fs.writeFileSync(out('world.json'), JSON.stringify(world));
console.log('kr', kr.length, 'world', world.length);
