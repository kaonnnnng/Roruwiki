Roru.page({
  title: "지형 변경 모드",
  updated: "2026-12-14",
  aliases: ["지형 모드", "월드 생성", "바이옴 모드", "지형"],
  categories: ["지형·바이옴"],
  body: `
<p class="lead">이 모드팩은 오버월드, 지하, 네더, 엔드의 지형을 모두 바꿔 놓았습니다. 어디에 무엇이 생기는지 한눈에 보는 안내 문서입니다.</p>

<box type="warn"><p><b>지형 모드는 새로 만들어지는 땅에만 적용됩니다.</b> 이미 한 번 불러온 지역은 모드를 바꿔도 그대로입니다. 새 바이옴이나 구조물을 보려면 아직 안 가 본 곳으로 가세요.</p></box>

<h2>차원별 정리</h2>
<table class="full">
<tr><th>차원</th><th>모드</th><th>무엇이 바뀌나</th></tr>
<tr><td rowspan="2">오버월드 지상</td><td>[[Terralith]]</td><td>바이옴 약 100종 추가, 산·협곡·섬 같은 지형이 훨씬 웅장해짐</td></tr>
<tr><td>[[Quark]]</td><td>지하 바이옴 <b>은빛 숲</b>(발광 버섯, 청금석이 많음) 등 작은 추가</td></tr>
<tr><td rowspan="3">오버월드 지하</td><td>[[YUNG's Better Caves]]</td><td>바닐라 동굴 대신 더 크고 길게 이어지는 동굴과 넓은 공동</td></tr>
<tr><td>[[Deeper Caves]]</td><td>지하에 점판암·백악암·이암 같은 새 암석층과 장식, 로즈골드 장비</td></tr>
<tr><td>[[Alex's Caves]]</td><td>지하 깊은 곳의 대형 동굴 세계 6종 (자기, 원시, 독성, 심연, 버림받은, 사탕 동굴)</td></tr>
<tr><td>네더</td><td>[[Incendium]]</td><td>새 바이옴 8종과 대형 구조물</td></tr>
<tr><td rowspan="2">엔드</td><td>[[Better End]]</td><td>엔드 바깥 섬에 바이옴 30종, 새 광석과 장비</td></tr>
<tr><td>[[Nullscape]]</td><td>엔드 섬의 모양 자체를 바꿈. 갈라진 협곡, 떠 있는 거대한 섬, 뼈 숲</td></tr>
<tr><td>새 차원</td><td>[[The Twilight Forest|황혼의 숲]], [[The Aether|에테르]]</td><td>포털로 가는 별도 차원</td></tr>
</table>

<h2>바이옴과 구조물 찾기</h2>
<ul>
<li>원하는 바이옴은 [[Nature's Compass|자연의 나침반]], 구조물은 [[Explorer's Compass|탐험가 나침반]]으로 찾습니다.</li>
<li>보스 던전이 특정 바이옴에만 생기는 경우가 많습니다. 어떤 보스가 어디에 있는지는 [[보스 진행표]]를 보세요.</li>
<li>구조물 모드는 따로 있습니다. 대형 던전은 [[When Dungeons Arise]], 바닐라 구조물 개편은 YUNG's 모드들이 맡습니다.</li>
</ul>

<h2>알아두면 좋은 점</h2>
<ul>
<li><b>바닐라 네더 요새와 폐광은 생기지 않습니다.</b> YUNG's Better Nether Fortresses와 YUNG's Better Mineshafts가 더 큰 새 버전으로 바꿔 놓았습니다. 탐험가 나침반에서는 <code>betterfortresses:fortress</code>, <code>bettermineshafts:...</code>로 찾으세요.</li>
<li>엔드는 Better End와 Nullscape가 함께 바꿉니다. Nullscape는 땅 모양을, Better End는 바이옴과 식물·광석을 맡습니다. 그래서 엔드 바이옴에만 생기는 던전(Legendary Monsters 우주 정거장 등)은 찾는 데 오래 걸릴 수 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Better End",
  updated: "2026-12-14",
  aliases: ["베터 엔드", "더 나은 엔드"],
  categories: ["지형·바이옴"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/betterend" }],
  body: `
<p class="lead">텅 빈 엔드 바깥 섬을 <b>바이옴 30종</b>과 새 식물, 광석, 장비로 채웁니다.</p>

<h2>개요</h2>
<p>엔드 드래곤을 잡은 뒤 관문으로 나가는 <b>바깥 섬</b>이 완전히 달라집니다. 숲, 호수, 동굴, 산맥이 생기고 엔드 전용 나무와 광석이 나옵니다. 땅 모양은 [[Nullscape]]가 함께 바꿉니다.</p>

<h2>주요 바이옴</h2>
<table>
<tr><th>종류</th><th>바이옴</th></tr>
<tr><td>숲</td><td>후렴 숲, 그림자 숲, 랜턴 숲, 우산 정글, 밤그림자 삼나무 숲, 에테리얼 숲, 오래된 구근 정원, 만발한 첨탑</td></tr>
<tr><td>평지·물가</td><td>빛나는 초원, 호박 지대, 마른 관목, 칙칙한 불모지, 거대한 호수, 네온 오아시스, 유황천</td></tr>
<tr><td>산·특수</td><td>수정 산맥, 채색 산맥, 얼음 별, 드래곤 묘지, 안개 낀 버섯 지대, 그림자 계곡</td></tr>
<tr><td>동굴</td><td>오로라 동굴, 스마라그댄트 동굴, 옥 동굴, 엔드 동굴</td></tr>
</table>

<h2>새 금속과 장비</h2>
<table>
<tr><th>재료</th><th>얻는 법</th><th>쓰임</th></tr>
<tr><td><b>탈라슘 주괴</b></td><td>엔드의 <b>탈라슘 광석</b>을 녹임</td><td>엔드 돌 용광로, 탈라슘 도구</td></tr>
<tr><td><b>터미나이트 주괴</b></td><td><b>엔드 돌 용광로</b>에 탈라슘 주괴 + 엔더 가루 (엔더 광석)</td><td>터미나이트 도구·갑옷</td></tr>
<tr><td><b>에테르늄 주괴</b></td><td>엔드 돌 용광로에 터미나이트 주괴 + <b>네더라이트 주괴</b></td><td>최상급 에테르늄 장비</td></tr>
<tr><td>오로라 수정 조각</td><td>오로라 동굴</td><td>크리스탈라이트 갑옷, 크리스탈라이트 겉날개</td></tr>
<tr><td>호박</td><td>호박 광석 (호박 지대)</td><td>장식, 재료</td></tr>
</table>
<p><b>엔드 돌 용광로</b>는 탈라슘 주괴 4 + 엔드 석재 벽돌 2 + 화로 2로 만들고, 금속 두 개를 합금하는 기계입니다.</p>

<h2>그 밖에</h2>
<ul>
<li><b>주입 받침대</b>: 여러 받침대에 재료를 올려 아이템을 강화하는 의식을 합니다. 조합은 JEI에서 확인하세요.</li>
<li><b>영원한 받침대와 영원한 수정</b>: 엔드의 오래된 포털 구조물을 다시 켜는 데 씁니다.</li>
<li><b>리스폰 오벨리스크</b>: 엔드에서 침대 대신 쓰는 리스폰 지점입니다.</li>
<li>엔드 나무로 만드는 가구, 사다리, 울타리 등 건축 블록이 많습니다.</li>
</ul>
`
});

Roru.page({
  title: "Nullscape",
  updated: "2026-12-14",
  aliases: ["널스케이프"],
  categories: ["지형·바이옴"],
  links: [{ label: "공식 페이지", url: "https://www.stardustlabs.net/" }],
  body: `
<p class="lead">엔드 섬의 <b>땅 모양</b>을 바꿉니다. [[Terralith]], [[Incendium]]과 같은 제작자의 엔드 버전입니다.</p>

<h2>개요</h2>
<p>평평한 엔드 돌 섬 대신 <b>갈라진 협곡, 깊은 균열, 구멍 뚫린 거대한 섬</b>이 생깁니다. 섬 사이 공허가 넓고 깊어서 <b>떨어지면 바로 죽습니다</b>. 겉날개를 얻기 전에는 블록을 넉넉히 챙겨 다리를 놓으며 이동하세요.</p>

<h2>볼거리</h2>
<ul>
<li><b>뼈 숲</b>: 영혼 모래와 현무암 기둥, 뼈 나무가 있는 지역</li>
<li><b>타르 균열</b>: 검은 틈과 유리 기둥이 솟은 지역</li>
<li><b>드래곤 해골</b>: 섬에 박힌 거대한 용 뼈 구조물</li>
</ul>
<p>바이옴과 식물은 [[Better End]]가 맡습니다. 두 모드가 함께 엔드를 바꾸니 [[지형 변경 모드]] 문서도 참고하세요.</p>
`
});

Roru.page({
  title: "Deeper Caves",
  updated: "2026-12-14",
  aliases: ["디퍼 케이브", "Caves and Depths", "로즈골드", "점판암"],
  categories: ["지형·바이옴"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/deeper-caves" }],
  body: `
<p class="lead">지하에 새 암석층과 장식 식물, <b>로즈골드</b> 장비를 추가합니다.</p>

<h2>새 암석</h2>
<table>
<tr><th>암석</th><th>나오는 높이</th><th>특징</th></tr>
<tr><td><b>점판암</b></td><td>Y 0 ~ 13</td><td>점판암 버전의 석탄·철·구리·금·청금석·레드스톤·다이아몬드·에메랄드 광석이 있습니다</td></tr>
<tr><td>백악암</td><td>Y 12 ~ 60</td><td>밝은 건축용 돌. 분필(Chalk)을 얻습니다</td></tr>
<tr><td>이암</td><td>Y −64 ~ 60</td><td>건축용 돌</td></tr>
<tr><td>처트</td><td>Y −64 ~ 64</td><td>건축용 돌</td></tr>
</table>
<p>동굴 바닥에는 이끼 덤불, 마른 풀, 반짝이는 균류, 지의류 같은 장식 식물이 생깁니다. <b>무성한 열매</b>는 심어서 기를 수 있는 동굴 작물입니다.</p>

<h2>로즈골드</h2>
<table>
<tr><th>단계</th><th>방법</th></tr>
<tr><td>가공하지 않은 로즈골드</td><td>가공하지 않은 금 3 + 가공하지 않은 구리 4를 조합</td></tr>
<tr><td>로즈골드 주괴</td><td>화로나 용광로에서 녹이기</td></tr>
<tr><td>로즈골드 장비</td><td>금 도구·갑옷 + 로즈골드 주괴 + <b>로즈골드 강화 형판</b>을 대장장이 작업대에서</td></tr>
<tr><td>로즈골드 강화 형판</td><td>로즈골드 조각 7 + 금 주괴 1 + 로즈골드 주괴 1로 제작</td></tr>
</table>
<p>금 장비를 버리지 않고 올려 쓸 수 있는 방법입니다. 구리 블록 계열 장식(구리 램프, 구리 문, 구리 랜턴 등)도 함께 추가됩니다.</p>
`
});

Roru.page({
  title: "YUNG's Better Caves",
  updated: "2026-12-14",
  aliases: ["베터 케이브", "Better Caves", "동굴"],
  categories: ["지형·바이옴"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/yungs-better-caves" }],
  body: `
<p class="lead">오버월드의 바닐라 동굴을 <b>더 크고 길게 이어지는 동굴</b>로 바꿉니다.</p>

<h2>개요</h2>
<p>바닐라의 동굴 생성 방식을 빼고, 노이즈 기반의 새 동굴 생성기로 바꿉니다. Y −63부터 80 사이에 <b>구불구불 이어지는 동굴</b>과 <b>넓은 공동</b>이 생기고, 지표 근처에도 입구가 되는 동굴이 생깁니다.</p>
<ul>
<li>동굴이 길게 이어져서 <b>길을 잃기 쉽습니다</b>. [[Journeymap]]의 동굴 지도와 웨이포인트를 쓰세요.</li>
<li>큰 공동에는 몹이 많이 스폰됩니다. 횃불이나 [[Magnum Torch]]로 밝히면서 다니세요.</li>
<li>지하 바이옴과 암석은 [[Deeper Caves]], 깊은 곳의 대형 동굴 세계는 [[Alex's Caves]]가 따로 추가합니다.</li>
</ul>
`
});
