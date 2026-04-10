// 발표용 자랑 포인트 1:
// 실제 AI API 없이도 'AI처럼 보이는 결과'를 만들기 위해 입력값을 조합하는 규칙형 생성 로직을 넣었습니다.
// 인터넷이 없어도 실행되도록 프론트엔드만으로 완성했습니다.

const form = document.getElementById('profileForm');
const resetButton = document.getElementById('resetButton');
const resultSection = document.getElementById('resultSection');
const cardStage = document.getElementById('cardStage');
const cardName = document.getElementById('cardName');
const oneLine = document.getElementById('oneLine');
const personalityText = document.getElementById('personalityText');
const abilityList = document.getElementById('abilityList');
const levelBadge = document.getElementById('levelBadge');
const rarityBadge = document.getElementById('rarityBadge');
const symbolColor = document.getElementById('symbolColor');
const tagText = document.getElementById('tagText');
const characterCard = document.getElementById('characterCard');

const colorThemeMap = {
  '빨강': ['#ff7a7a', '#ffb36b', '#ffd4d4'],
  '빨간': ['#ff7a7a', '#ffb36b', '#ffd4d4'],
  '파랑': ['#63a7ff', '#8ee7ff', '#d8ecff'],
  '파란': ['#63a7ff', '#8ee7ff', '#d8ecff'],
  '보라': ['#b98cff', '#ff9ce5', '#efe1ff'],
  '보라색': ['#b98cff', '#ff9ce5', '#efe1ff'],
  '분홍': ['#ff7fcf', '#ffc1ec', '#ffe1f4'],
  '핑크': ['#ff7fcf', '#ffc1ec', '#ffe1f4'],
  '노랑': ['#ffd84d', '#fff09d', '#fff7ce'],
  '노란': ['#ffd84d', '#fff09d', '#fff7ce'],
  '초록': ['#4ee6a1', '#9bffd6', '#defcee'],
  '초록색': ['#4ee6a1', '#9bffd6', '#defcee'],
  '민트': ['#61f6df', '#a5fff2', '#e4fffb'],
  '하늘': ['#7ecaff', '#a7e2ff', '#e2f6ff'],
  '검정': ['#8b8bb5', '#c7bde8', '#edeafb'],
  '검은': ['#8b8bb5', '#c7bde8', '#edeafb'],
  '흰색': ['#f6f6ff', '#ffd9f0', '#f4eeff'],
  '하양': ['#f6f6ff', '#ffd9f0', '#f4eeff']
};

const keywordAbilityMap = {
  '활발': '에너지 폭발',
  '밝': '분위기 메이커',
  '친절': '따뜻한 공감',
  '상상': '무한 상상력',
  '창의': '아이디어 스파크',
  '용감': '도전 본능',
  '차분': '집중 컨트롤',
  '책임': '믿음직한 리더십',
  '성실': '꾸준한 성장력',
  '유쾌': '웃음 소환',
  '호기심': '탐험 레이더',
  '배려': '케어 힐링',
  '끈기': '끝까지 모드',
  '긍정': '희망 충전',
  '재치': '센스 만점',
  '열정': '불꽃 추진력',
  '조용': '은근한 카리스마',
  '리더': '팀 조율 능력'
};

const dreamTitleMap = [
  { key: '개발', title: '코드 위자드' },
  { key: '게임', title: '게임 월드 메이커' },
  { key: '의사', title: '하트 힐러' },
  { key: '선생', title: '지식 가이드' },
  { key: '가수', title: '사운드 스타' },
  { key: '아이돌', title: '스테이지 샤이너' },
  { key: '운동', title: '파워 챌린저' },
  { key: '요리', title: '플레이버 마스터' },
  { key: '디자이너', title: '비주얼 크리에이터' },
  { key: '화가', title: '컬러 아티스트' },
  { key: '유튜버', title: '콘텐츠 히어로' },
  { key: '과학', title: '미래 탐험가' }
];

function getInputValue(id) {
  return document.getElementById(id).value.trim();
}

function pickThemeColor(colorName) {
  const lower = colorName.replace(/\s/g, '');
  const foundKey = Object.keys(colorThemeMap).find((key) => lower.includes(key));
  return colorThemeMap[foundKey] || ['#b98cff', '#ff89ce', '#f2e7ff'];
}

function makeCharacterTitle(nickname, dream) {
  const matched = dreamTitleMap.find((item) => dream.includes(item.key));
  const suffix = matched ? matched.title : '드림 플레이어';
  return `${nickname} ${suffix}`;
}

function makeOneLine(name, nickname, hobby, dream) {
  const openers = [
    `${name}의 숨은 매력을 업그레이드한`,
    `${nickname}의 반짝이는 개성을 담은`,
    `${hobby}를 즐기며 성장하는`,
    `${dream}을 향해 한 걸음씩 나아가는`
  ];

  const closers = [
    '오늘도 자신만의 스토리를 만드는 캐릭터!',
    '밝은 에너지로 주변을 물들이는 주인공!',
    '상상력과 도전심을 동시에 가진 특별한 존재!',
    '미래를 준비하는 멋진 성장형 캐릭터!'
  ];

  return `${openers[(name.length + hobby.length) % openers.length]} ${closers[(nickname.length + dream.length) % closers.length]}`;
}

function makePersonalityText(name, hobby, dream, keywords) {
  return `${name} 캐릭터는 ${keywords[0]}, ${keywords[1]}, ${keywords[2]}의 분위기를 가진 성장형 타입입니다. ` +
    `${hobby}를 좋아해서 몰입하는 힘이 좋고, 앞으로 ${dream}의 꿈을 향해 스스로 실력을 쌓아가는 멋진 매력이 있습니다. ` +
    `조용할 때는 집중력이 빛나고, 필요할 때는 존재감을 확실히 보여주는 스타일입니다.`;
}

function makeAbilities(hobby, dream, keywords) {
  const result = [];

  keywords.forEach((keyword) => {
    const matched = Object.entries(keywordAbilityMap).find(([key]) => keyword.includes(key));
    if (matched) result.push(matched[1]);
  });

  if (hobby.length > 0) {
    result.push(`${hobby} 마스터리`);
  }

  if (dream.length > 0) {
    result.push(`${dream} 목표 집중`);
  }

  // 발표용 자랑 포인트 2:
  // 중복 능력은 자동으로 제거해서 결과 카드가 더 깔끔하게 보이도록 했습니다.
  return [...new Set(result)].slice(0, 3);
}

function makeLevel(name, hobby, keywords) {
  const score = name.length + hobby.length + keywords.join('').length;
  return 10 + (score % 90);
}

function makeGrade(level, keywords) {
  const hasStrongKeyword = keywords.some((item) => /열정|책임|용감|창의|리더|끈기/.test(item));
  if (level >= 80 && hasStrongKeyword) return 'GRADE S';
  if (level >= 60) return 'GRADE A';
  if (level >= 40) return 'GRADE B';
  return 'GRADE C';
}

function makeTag(nickname, favoriteColor) {
  const cleanName = nickname.replace(/\s+/g, '');
  const cleanColor = favoriteColor.replace(/\s+/g, '');
  return `#${cleanName} #${cleanColor}무드`;
}

function applyCardTheme(colors) {
  characterCard.style.background = `
    radial-gradient(circle at top left, rgba(255,255,255,0.26), transparent 22%),
    linear-gradient(160deg, ${colors[0]}66, ${colors[1]}66, ${colors[2]}55)
  `;
  characterCard.style.boxShadow = `0 18px 50px ${colors[0]}33`;
}

function renderCard(data) {
  const title = makeCharacterTitle(data.nickname, data.dream);
  const intro = makeOneLine(data.name, data.nickname, data.hobby, data.dream);
  const personality = makePersonalityText(data.name, data.hobby, data.dream, data.keywords);
  const abilities = makeAbilities(data.hobby, data.dream, data.keywords);
  const level = makeLevel(data.name, data.hobby, data.keywords);
  const grade = makeGrade(level, data.keywords);
  const theme = pickThemeColor(data.favoriteColor);

  cardName.textContent = title;
  oneLine.textContent = intro;
  personalityText.textContent = personality;
  abilityList.innerHTML = abilities.map((ability) => `<li>${ability}</li>`).join('');
  levelBadge.textContent = `LV. ${String(level).padStart(2, '0')}`;
  rarityBadge.textContent = grade;
  symbolColor.textContent = `${data.favoriteColor} 오라`;
  tagText.textContent = makeTag(data.nickname, data.favoriteColor);

  applyCardTheme(theme);
  resultSection.classList.add('show');
  cardStage.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = {
    name: getInputValue('name'),
    nickname: getInputValue('nickname'),
    hobby: getInputValue('hobby'),
    favoriteColor: getInputValue('favoriteColor'),
    dream: getInputValue('dream'),
    keywords: [getInputValue('keyword1'), getInputValue('keyword2'), getInputValue('keyword3')]
  };

  renderCard(data);
});

resetButton.addEventListener('click', () => {
  form.reset();
  cardName.textContent = '나만의 캐릭터';
  oneLine.textContent = '입력한 정보를 바탕으로 멋진 소개가 여기에 나타나요.';
  personalityText.textContent = '이름, 취미, 장래희망, 성격 키워드를 입력하면 자동으로 캐릭터 소개가 생성됩니다.';
  abilityList.innerHTML = '<li>아이디어 파워</li><li>친화력 업</li><li>도전 에너지</li>';
  levelBadge.textContent = 'LV. 00';
  rarityBadge.textContent = 'GRADE S';
  symbolColor.textContent = '반짝 보라';
  tagText.textContent = '#나만의스타';
  applyCardTheme(['#b98cff', '#ff89ce', '#f2e7ff']);
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

applyCardTheme(['#b98cff', '#ff89ce', '#f2e7ff']);



const saveButton = document.getElementById('saveButton');

function svgEscape(text) {
  return String(text || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function wrapSvgText(text, maxChars) {
  const src = String(text || '').trim();
  if (!src) return [''];
  const words = src.split(/\s+/);
  const lines = [];
  let current = '';

  for (const word of words) {
    const test = current ? current + ' ' + word : word;
    if (test.length <= maxChars) {
      current = test;
    } else {
      if (current) lines.push(current);
      if (word.length > maxChars) {
        for (let i = 0; i < word.length; i += maxChars) {
          lines.push(word.slice(i, i + maxChars));
        }
        current = '';
      } else {
        current = word;
      }
    }
  }
  if (current) lines.push(current);
  return lines;
}

function downloadBlob(filename, blob, mimeType) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function currentThemeFromCard() {
  const style = getComputedStyle(characterCard);
  const bg = style.backgroundImage || '';
  const matches = [...bg.matchAll(/rgba?\(([^)]+)\)|#[0-9a-fA-F]{3,8}/g)].map(m => m[0]);
  // Fallback colors
  return {
    c1: '#b98cff',
    c2: '#ff89ce',
    c3: '#f2e7ff'
  };
}

function exportCardToSvg() {
  try {
    saveButton.disabled = true;
    saveButton.textContent = '저장 중...';

    const theme = currentThemeFromCard();
    const title = cardName.textContent;
    const intro = oneLine.textContent;
    const personality = personalityText.textContent;
    const abilities = Array.from(abilityList.querySelectorAll('li')).map(li => li.textContent.trim()).filter(Boolean);
    const level = levelBadge.textContent;
    const grade = rarityBadge.textContent;
    const colorText = symbolColor.textContent;
    const tag = tagText.textContent;

    const introLines = wrapSvgText(intro, 30);
    const personalityLines = wrapSvgText(personality, 28);
    const abilityLines = abilities.map(a => '• ' + a);
    const width = 900;
    const height = 1400;

    let introSvg = '';
    introLines.forEach((line, idx) => {
      introSvg += `<tspan x="70" dy="${idx === 0 ? 0 : 38}">${svgEscape(line)}</tspan>`;
    });

    let personalitySvg = '';
    personalityLines.slice(0, 6).forEach((line, idx) => {
      personalitySvg += `<tspan x="90" dy="${idx === 0 ? 0 : 34}">${svgEscape(line)}</tspan>`;
    });

    let abilitySvg = '';
    abilityLines.slice(0, 3).forEach((line, idx) => {
      abilitySvg += `<tspan x="100" dy="${idx === 0 ? 0 : 40}">${svgEscape(line)}</tspan>`;
    });

    const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 ${width} ${height}">
  <defs>
    <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#3b1f7a"/>
      <stop offset="100%" stop-color="#1b174a"/>
    </linearGradient>
    <linearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${theme.c1}" stop-opacity="0.65"/>
      <stop offset="55%" stop-color="${theme.c2}" stop-opacity="0.58"/>
      <stop offset="100%" stop-color="${theme.c3}" stop-opacity="0.50"/>
    </linearGradient>
    <linearGradient id="btnGrad" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#79ffe1"/>
      <stop offset="50%" stop-color="#fff2b1"/>
      <stop offset="100%" stop-color="#ff9ce5"/>
    </linearGradient>
    <filter id="shadow" x="-30%" y="-30%" width="160%" height="160%">
      <feDropShadow dx="0" dy="20" stdDeviation="22" flood-color="#12073a" flood-opacity="0.35"/>
    </filter>
  </defs>

  <rect width="${width}" height="${height}" fill="url(#bgGrad)"/>
  <circle cx="120" cy="170" r="4" fill="#ffffff" opacity="0.65"/>
  <circle cx="190" cy="260" r="3" fill="#ffffff" opacity="0.45"/>
  <circle cx="760" cy="180" r="4" fill="#ffffff" opacity="0.55"/>
  <circle cx="700" cy="320" r="3" fill="#ffffff" opacity="0.4"/>
  <circle cx="120" cy="1120" r="4" fill="#ffffff" opacity="0.55"/>
  <circle cx="790" cy="1090" r="3" fill="#ffffff" opacity="0.48"/>

  <rect x="40" y="60" rx="36" ry="36" width="820" height="1220" fill="url(#cardGrad)" stroke="rgba(255,255,255,0.32)" stroke-width="2" filter="url(#shadow)"/>
  <rect x="70" y="95" rx="24" ry="24" width="220" height="52" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)"/>
  <text x="180" y="128" text-anchor="middle" fill="#fff6ff" font-size="26" font-weight="700" font-family="Segoe UI, Malgun Gothic, sans-serif">${svgEscape(grade)}</text>

  <rect x="620" y="95" rx="24" ry="24" width="170" height="52" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.22)"/>
  <text x="705" y="128" text-anchor="middle" fill="#fff6ff" font-size="26" font-weight="700" font-family="Segoe UI, Malgun Gothic, sans-serif">${svgEscape(level)}</text>

  <rect x="90" y="180" rx="32" ry="32" width="720" height="250" fill="rgba(255,255,255,0.12)" stroke="rgba(255,255,255,0.22)"/>
  <circle cx="450" cy="300" r="82" fill="rgba(255,255,255,0.18)"/>
  <circle cx="450" cy="278" r="42" fill="rgba(255,255,255,0.80)"/>
  <rect x="378" y="325" rx="36" ry="36" width="144" height="78" fill="rgba(255,255,255,0.75)"/>
  <text x="450" y="465" text-anchor="middle" fill="#fff6ff" font-size="22" font-weight="700" font-family="Segoe UI, Malgun Gothic, sans-serif">CHARACTER PHOTO</text>

  <text x="450" y="545" text-anchor="middle" fill="#ffffff" font-size="54" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">${svgEscape(title)}</text>
  <text x="70" y="610" fill="#fffafc" font-size="30" font-weight="600" font-family="Segoe UI, Malgun Gothic, sans-serif">${introSvg}</text>

  <rect x="70" y="670" rx="28" ry="28" width="760" height="230" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
  <text x="90" y="725" fill="#fff0b5" font-size="28" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">성격 설명</text>
  <text x="90" y="775" fill="#fffaf7" font-size="26" font-weight="500" font-family="Segoe UI, Malgun Gothic, sans-serif">${personalitySvg}</text>

  <rect x="70" y="930" rx="28" ry="28" width="760" height="175" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
  <text x="90" y="985" fill="#fff0b5" font-size="28" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">대표 능력 3가지</text>
  <text x="100" y="1040" fill="#fffaf7" font-size="28" font-weight="600" font-family="Segoe UI, Malgun Gothic, sans-serif">${abilitySvg}</text>

  <rect x="70" y="1135" rx="28" ry="28" width="350" height="105" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
  <text x="95" y="1175" fill="#fff0b5" font-size="22" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">추천 상징색</text>
  <text x="95" y="1215" fill="#fffaf7" font-size="34" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">${svgEscape(colorText)}</text>

  <rect x="480" y="1135" rx="28" ry="28" width="350" height="105" fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.18)"/>
  <text x="505" y="1175" fill="#fff0b5" font-size="22" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">캐릭터 태그</text>
  <text x="505" y="1215" fill="#fffaf7" font-size="28" font-weight="800" font-family="Segoe UI, Malgun Gothic, sans-serif">${svgEscape(tag)}</text>
</svg>`.trim();

    const blob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
    const safeName = (title || 'my_character_card').replace(/[\\/:*?"<>|]/g, '_');
    downloadBlob(`${safeName}.svg`, blob, 'image/svg+xml;charset=utf-8');

    saveButton.disabled = false;
    saveButton.textContent = '🖼 카드 이미지 저장';
  } catch (error) {
    console.error(error);
    saveButton.disabled = false;
    saveButton.textContent = '🖼 카드 이미지 저장';
    alert('저장 중 오류가 발생했습니다. 다시 시도해 주세요.');
  }
}

if (saveButton) {
  saveButton.addEventListener('click', exportCardToSvg);
}
