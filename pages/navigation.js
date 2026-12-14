Roru.page({
  title: "Explorer's Compass",
  updated: "2026-12-14",
  aliases: ["탐험가 나침반", "탐험가의 나침반", "익스플로러스 컴퍼스", "구조물 나침반"],
  categories: ["길찾기·이동"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/explorers-compass" }],
  body: `
<p class="lead">원하는 구조물을 골라 가장 가까운 위치를 찾아 주는 나침반입니다.</p>

<h2>개요</h2>
<p>바닐라 구조물뿐 아니라 <b>모드 구조물까지 전부</b> 찾습니다. [[L_Ender's Cataclysm]]이나 [[Legendary Monsters]]의 보스 던전, [[When Dungeons Arise]]의 대형 던전, 마을과 신전까지 목록에서 골라 찾을 수 있습니다. 보스 전용 '눈' 아이템이 없을 때 특히 유용합니다.</p>

<h2>만드는 법</h2>
<p>가운데 <b>나침반</b>, 네 모서리에 <b>거미줄</b>, 네 변에 <b>금 간 석재 벽돌</b>을 놓습니다. 배치는 JEI에서 확인하세요.</p>

<h2>쓰는 법</h2>
<table>
<tr><th>조작</th><th>하는 일</th></tr>
<tr><td>우클릭</td><td>구조물 목록 창을 엽니다. 이름으로 검색하고 정렬할 수 있습니다</td></tr>
<tr><td>목록에서 고르기</td><td>가장 가까운 구조물을 찾아 바늘이 그쪽을 가리킵니다. 화면 왼쪽에 <b>구조물 이름, 거리, 좌표</b>가 표시됩니다</td></tr>
<tr><td>다음 검색</td><td>이미 가 본 곳 말고 그다음으로 가까운 곳을 찾습니다</td></tr>
<tr><td><kbd>Shift</kbd> + 우클릭</td><td>검색을 초기화합니다</td></tr>
</table>
<p>지금 있는 차원의 구조물을 찾습니다. 네더나 엔드의 던전은 그 차원에 들어가서 쓰세요. 구조물 이름은 <code>cataclysm:acropolis</code>, <code>legendary_monsters:collapsed_kingdom</code>처럼 <b>모드ID:구조물ID</b> 형식으로도 나옵니다.</p>

<h2>이 서버 설정</h2>
<table>
<tr><th>항목</th><th>값</th></tr>
<tr><td>검색 반경</td><td>10,000블록</td></tr>
<tr><td>경험치 소모</td><td>없음</td></tr>
<tr><td>내구도</td><td>무한</td></tr>
<tr><td>순간이동 버튼</td><td>관리자이거나 치트가 허용된 세계에서만 보입니다</td></tr>
</table>
<p>찾은 좌표는 [[Journeymap]]에 웨이포인트로 저장해 두면 나중에 다시 찾기 편합니다. 바이옴을 찾을 때는 [[Nature's Compass|자연의 나침반]]을 쓰세요.</p>
`
});

Roru.page({
  title: "Nature's Compass",
  updated: "2026-12-14",
  aliases: ["자연의 나침반", "바이옴 나침반", "네이처스 컴퍼스"],
  categories: ["길찾기·이동"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/natures-compass" }],
  body: `
<p class="lead">원하는 바이옴을 골라 가장 가까운 위치를 찾아 주는 나침반입니다.</p>

<h2>개요</h2>
<p>[[Terralith]]와 여러 모드가 바이옴을 크게 늘려 놓아서, 특정 바이옴을 찾기가 어렵습니다. 이 나침반은 목록에서 바이옴을 고르면 가장 가까운 곳을 찾아 줍니다. 보스 던전이 특정 바이옴에만 생기는 경우가 많아서 같이 쓰기 좋습니다.</p>

<h2>만드는 법</h2>
<p>가운데 <b>나침반</b>, 네 모서리에 <b>묘목</b>(아무 종류), 네 변에 <b>원목</b>(아무 종류)을 놓습니다.</p>

<h2>쓰는 법</h2>
<table>
<tr><th>조작</th><th>하는 일</th></tr>
<tr><td>우클릭</td><td>바이옴 목록 창을 엽니다. 이름 검색과 정렬이 됩니다</td></tr>
<tr><td>목록에서 고르기</td><td>가장 가까운 바이옴을 찾아 바늘이 그쪽을 가리키고, 화면 왼쪽에 거리와 좌표가 나옵니다</td></tr>
<tr><td>정보 버튼</td><td>그 바이옴의 기온, 강수, 표면 블록 같은 정보를 보여 줍니다</td></tr>
<tr><td><kbd>Shift</kbd> + 우클릭</td><td>검색을 초기화합니다</td></tr>
</table>
<p>경험치 소모가 없고 내구도도 무한입니다. 순간이동 버튼은 관리자나 치트가 허용된 세계에서만 보입니다.</p>

<h2>이럴 때 쓰세요</h2>
<table>
<tr><th>찾는 것</th><th>바이옴</th></tr>
<tr><td>Cataclysm 스킬라 (아크로폴리스)</td><td>따뜻한 바다</td></tr>
<tr><td>Cataclysm 말레딕투스·드라우그르 구조물</td><td>눈 덮인 평원</td></tr>
<tr><td>Legendary Monsters 무성한 거상</td><td>정글</td></tr>
<tr><td>Legendary Monsters 구름 사원</td><td>산 정상, 초원, 벚꽃 숲</td></tr>
<tr><td>[[Mowzie's Mobs]] 움부티</td><td>사바나</td></tr>
<tr><td>네더 보스 둥지</td><td>영혼 모래 골짜기, 뒤틀린 숲 (네더에서 사용)</td></tr>
</table>
<p>구조물 자체를 찾을 때는 [[Explorer's Compass|탐험가 나침반]]이 더 정확합니다.</p>
`
});

Roru.page({
  title: "Journeymap",
  updated: "2026-12-14",
  aliases: ["저니맵", "JourneyMap", "지도", "미니맵", "웨이포인트"],
  categories: ["길찾기·이동"],
  links: [
    { label: "공식 페이지", url: "http://journeymap.info" },
    { label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/journeymap" }
  ],
  body: `
<p class="lead">돌아다닌 곳이 자동으로 그려지는 실시간 지도, 미니맵, 웨이포인트(위치 표시)를 추가합니다.</p>

<h2>개요</h2>
<p>지나간 지형이 자동으로 지도에 기록됩니다. 지하에 들어가면 <b>동굴 지도</b>로 바뀌고, 죽으면 <b>사망 지점</b>이 웨이포인트로 남습니다. 기지, 전송석, 보스 던전 위치를 웨이포인트로 저장해 두면 넓은 세계에서 길을 잃지 않습니다.</p>

<h2>키</h2>
<p>이 서버의 추천 키 설정 기준입니다. 바꾸려면 [[키 설정]]을 보세요.</p>
<table>
<tr><th>키</th><th>하는 일</th></tr>
<tr><td><kbd>J</kbd></td><td>전체 화면 지도 열기</td></tr>
<tr><td><kbd>Ctrl</kbd> + <kbd>J</kbd></td><td>미니맵 켜기/끄기</td></tr>
<tr><td><kbd>=</kbd> / <kbd>-</kbd></td><td>미니맵 확대 / 축소</td></tr>
<tr><td><kbd>'</kbd></td><td>지금 위치에 웨이포인트 만들기</td></tr>
<tr><td><kbd>N</kbd></td><td>웨이포인트 목록</td></tr>
<tr><td><kbd>Z</kbd></td><td>웨이포인트 표시 켜기/끄기</td></tr>
</table>
<p>전체 화면 지도 안에서는 <kbd>B</kbd> 웨이포인트 만들기, <kbd>F</kbd> 내 위치 따라가기, <kbd>O</kbd> 설정, <kbd>H</kbd> 버튼 숨기기, 방향키로 지도 이동을 씁니다. 지도에서 원하는 지점을 우클릭해도 웨이포인트를 만들 수 있습니다.</p>

<h2>이 서버 설정</h2>
<box type="warn"><p><b>다른 플레이어의 위치가 지도에 보입니다.</b> 지도와 미니맵에 모든 플레이어의 위치가 표시되고, 지하에 있는 플레이어도 보입니다. 따로 진행하는 서버라 기지 위치를 숨기고 싶어도 지도로는 숨길 수 없습니다. 땅 보호는 [[Open Parties and Claims]]로 하세요.</p></box>
<table>
<tr><th>항목</th><th>설정</th></tr>
<tr><td>동굴 지도, 지형도, 바이옴 지도</td><td>모두 허용</td></tr>
<tr><td>몹·동물·주민 레이더</td><td>허용</td></tr>
<tr><td>사망 지점 웨이포인트</td><td>허용</td></tr>
<tr><td>웨이포인트 순간이동</td><td>꺼짐</td></tr>
</table>

<h2>함께 쓰면 좋은 것</h2>
<ul>
<li>[[Corpse]]: 죽은 위치는 지도의 사망 지점과 <kbd>U</kbd> 사망 기록으로 함께 확인할 수 있습니다.</li>
<li>[[Explorer's Compass|탐험가 나침반]], [[Nature's Compass|자연의 나침반]]: 찾은 좌표를 웨이포인트로 저장해 두세요.</li>
<li>[[Waystones]]: 활성화한 전송석 위치를 웨이포인트로 남겨 두면 어디로 순간이동할지 고르기 쉽습니다.</li>
</ul>
<p>[[Open Parties and Claims]]의 지도 위 영역 표시 기능은 Xaero 지도 전용이라 JourneyMap에서는 보이지 않습니다.</p>
`
});
