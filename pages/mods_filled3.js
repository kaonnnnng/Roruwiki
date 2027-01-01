/* 2순위 모드 문서와 애드온 묶음 문서 (2026-12-31 작성)
   내용은 서버 모드 파일(jar)의 조합법·전리품·구조물 데이터와 config에서 확인했습니다. */

Roru.page({
  title: "Dungeon Now Loading",
  updated: "2026-12-31",
  aliases: ["DNL", "던전 나우 로딩", "미궁", "이중성의 신전", "혼돈의 스포너"],
  categories: ["던전"],
  body: `
<p class="lead">보스가 있는 대형 던전 <b>두 곳</b>을 추가합니다. 둘 다 지하에 있고, 던전 지도로 찾을 수 있습니다.</p>

<table>
<tr><th>던전</th><th>위치</th><th>보스</th></tr>
<tr><td><b>미궁</b> (Labyrinth)</td><td>물 없는 대부분의 지상 바이옴 아래 <b>깊은 지하(Y -60 부근)</b>. 지상에 작은 입구가 있습니다</td><td>혼돈의 스포너 (Chaos Spawner)</td></tr>
<tr><td><b>이중성의 신전</b> (Temple of Duality)</td><td><b>정글</b> 바이옴 지하(Y 20 부근)</td><td>수호 뱀 보로스·우로스 (Fairkeeper Boros / Ouros)</td></tr>
</table>
<p>바닐라 <b>던전 상자</b>와 <b>정글 사원 상자</b>에서 각각 미궁 지도·신전 지도가 나옵니다.</p>

<h2>미궁</h2>
<p>거미 등 몹이 계속 나오는 미로형 던전입니다. 안쪽 깊은 곳에 봉인된 <b>혼돈의 스포너</b>가 있습니다.</p>
<table>
<tr><th>소환</th><td>봉인된 혼돈의 스포너 근처에서 <b>혼돈의 해골</b>을 우클릭합니다</td></tr>
<tr><th>혼돈의 해골</th><td>스포너 칼날 + 스포너 틀 + 사슬로 제작</td></tr>
<tr><th>보스 드롭</th><td><b>혼돈의 육면체</b>, 스포너 조각·틀·칼날, 다이아몬드, 듀라이트, 수선석, 음반</td></tr>
</table>

<h3>미궁 소재로 만드는 것</h3>
<table>
<tr><th>소재</th><th>만드는 법</th><th>결과물</th></tr>
<tr><td>스포너 조각</td><td>미궁 보상 상자, 보스</td><td>모아서 <b>스포너 틀</b></td></tr>
<tr><td>스포너 틀</td><td>스포너 조각으로 제작</td><td><b>스포너 갑옷</b> 4부위(투구는 영혼 비단 추가). 세트 효과: 주변 8칸에 적이 있으면 10초마다 아군 「훌쩍이」 소환, 웅크리면 빨라짐</td></tr>
<tr><td>스포너 칼날</td><td>스포너 틀 + 자수정 조각</td><td><b>스포너 검</b>(자신이 1 피해를 입고 3 추가 피해), 혼돈의 해골</td></tr>
<tr><td>영혼 천 → 영혼 비단</td><td>「텅 빈 자」(Hollow)가 영혼 천을 떨굼, 실과 합쳐 비단</td><td><b>생명 강탈자</b>(영혼 비단 + 스포너 칼날, 준 피해의 20% 회복)</td></tr>
<tr><td>혼돈의 육면체</td><td>혼돈의 스포너 보스</td><td><b>봉인된 혼돈의 홀</b>(같이 싸우는 「봉인된 혼돈」 소환)</td></tr>
</table>

<h2>이중성의 신전</h2>
<p>신전은 <b>전투 구역</b>과 <b>퍼즐 구역</b>으로 나뉩니다. 각 구역 끝의 수호자 상자에서 보상이 나오고, 두 보상을 합쳐 보스를 깨웁니다.</p>
<table>
<tr><th>전투 구역</th><td>사나운 수호자 상자 → <b>레드스톤 억제기</b>(어려움이면 레드스톤 코어도)</td></tr>
<tr><th>퍼즐 구역</th><td>현명한 수호자 상자 → <b>레드스톤 칩</b>(어려움이면 레드스톤 회로도)</td></tr>
<tr><th>재료 만들기</th><td>레드스톤 억제기 + 레드스톤 블록 → <b>레드스톤 코어</b><br>레드스톤 칩 + 레드스톤 블록·중량 압력판·비교기 등 → <b>레드스톤 회로</b></td></tr>
<tr><th>소환</th><td>레드스톤 회로 + 레드스톤 코어 + 레드스톤 블록 → <b>레드스톤 우상</b>. 수호자 근처에서 우클릭하면 깨어납니다</td></tr>
<tr><th>보스 드롭</th><td>보로스: <b>연소 전지</b>, 레드스톤 억제기, 음반<br>우로스: <b>촉매 레드스톤</b>, 레드스톤 칩, 음반<br>공통: 다이아몬드, 듀라이트, 수선석</td></tr>
</table>

<h3>신전 소재로 만드는 것</h3>
<table>
<tr><th>결과물</th><th>재료</th><th>효과</th></tr>
<tr><td><b>스코처</b> / 영혼 스코처</td><td>연소 전지 + 레드스톤 억제기 + 용광로 등</td><td>우클릭으로 화염 방사. 석탄(1.5초당 1개)·목탄(1초당 1개)을 소모</td></tr>
<tr><td><b>꼭짓점 활</b></td><td>촉매 레드스톤 + 레드스톤 칩 + 실</td><td>끝까지 당기면 화살이 꼭짓점 화살로 바뀜</td></tr>
<tr><td><b>구리 기폭기</b></td><td>레드스톤 회로 + 구리 주괴 + 피뢰침</td><td>구리 블록을 소모해 명령으로 터지는 「구리 크리프」 소환</td></tr>
<tr><td><b>반발기</b></td><td>레드스톤 회로·코어 + 구리 블록</td><td>설치하면 날아오는 투사체를 파괴·반사. 레드스톤 가루로 내구도 5 회복</td></tr>
<tr><td>과충전 레드스톤 블록</td><td>레드스톤 코어 + 블레이즈 가루 + 레드스톤 블록</td><td>—</td></tr>
<tr><td>음반 「Pythonic Overdrive」</td><td>보로스 음반 + 우로스 음반</td><td>—</td></tr>
</table>

<h2>수선석과 듀라이트</h2>
<ul>
<li><b>수선석</b> = 듀라이트 + 청금석. <b>수선대</b>(수선석 + 철 블록·주괴 + 흑요석)를 만들 수 있습니다.</li>
<li><b>아이템 조각</b>(Item Scraps)은 수선대에서 수선석·듀라이트를 써서 원래 장비로 되살립니다.</li>
<li><b>수선석 곡괭이</b>(듀라이트 + 수선석): 다이아몬드 광석을 캐면 다이아몬드 대신 <b>듀라이트</b>가 나옵니다(행운 적용). 수리·인챈트 불가.</li>
</ul>
`
});

Roru.page({
  title: "Vanilla Animated Guns",
  updated: "2026-12-31",
  aliases: ["VAG", "총", "총기", "바닐라 총기", "바닐라 애니메이션 총기", "머스킷", "핸드 캐넌"],
  categories: ["무기·도구"],
  body: `
<p class="lead">바닐라 재료로 만드는 <b>총기 7종</b>과 탄약, 총기 전용 인챈트를 추가합니다.</p>

<h2>총기</h2>
<p>피해는 마인크래프트 피해 단위(2 = 하트 1칸)입니다. 발사 간격은 틱(20틱 = 1초)입니다.</p>
<table class="full">
<tr><th>총기</th><th>탄약</th><th>피해</th><th>장탄</th><th>발사 간격</th><th>특징</th><th>주요 재료</th></tr>
<tr><td><b>핸드 캐넌</b></td><td>화약 탄환</td><td>4</td><td>6</td><td>4틱</td><td>한 손. 첫 총</td><td>철 주괴 2, 막대기, 철사 덫 갈고리</td></tr>
<tr><td><b>머스킷</b></td><td>화약 탄환</td><td><b>18</b></td><td>1</td><td>400틱</td><td>한 발이 강한 저격형. 탄도가 떨어짐</td><td>철 블록, 철 주괴, 원목, 철 조각</td></tr>
<tr><td><b>사이드해머</b></td><td>화약 탄환</td><td>7</td><td>8</td><td>12틱</td><td>머스킷의 연발 강화형</td><td>머스킷 + 다이아몬드 + 철 블록</td></tr>
<tr><td><b>미니맥</b></td><td>볼트</td><td>3.5</td><td>20</td><td>2틱</td><td>한 손 <b>자동</b></td><td>다이아몬드, 철 블록, 비교기</td></tr>
<tr><td><b>더블 배럴</b></td><td>산탄셸</td><td>9.5 × 6발</td><td>2</td><td>8틱</td><td>산탄총. 근거리 전용</td><td>다이아몬드 블록, <b>네더라이트 주괴 2</b></td></tr>
<tr><td><b>볼트캐스터</b></td><td>볼트</td><td>6.5</td><td>30</td><td>3틱</td><td>두 손 <b>자동</b></td><td>쇠뇌, <b>네더라이트 블록</b>, 셜커 껍데기</td></tr>
<tr><td><b>다이너마이트 런처</b></td><td>다이너마이트</td><td>15</td><td>1</td><td>40틱</td><td>폭발물 발사</td><td>볼트캐스터 + <b>네더의 별</b> + 네더라이트 주괴</td></tr>
</table>

<h2>탄약</h2>
<table>
<tr><th>탄약</th><th>조합</th></tr>
<tr><td>화약 탄환 ×3</td><td>철 조각 3 + 화약 + 종이</td></tr>
<tr><td>볼트 ×8</td><td>부싯돌 + 구리 주괴 + 화약</td></tr>
<tr><td>산탄셸 ×4</td><td>구리 주괴 + 현무암 + 화약</td></tr>
<tr><td>다이너마이트 ×5</td><td>TNT 1개</td></tr>
<tr><td>화약 ×3</td><td>사탕수수 2 + 부싯돌 + 목탄 3 (이 모드가 추가한 화약 조합법)</td></tr>
</table>

<h2>사용법</h2>
<ul>
<li>탄약을 인벤토리에 넣고 <b>재장전</b> 키로 장전합니다. 키는 [[키 설정]]의 「바닐라 애니메이션 총기 모드」 항목에서 바꿉니다.</li>
<li><b>스코프</b>(단거리·중거리·장거리)와 개머리판 같은 <b>부착물</b>은 부착물 수정 화면에서 답니다.</li>
<li>총 전용 인챈트: 재빠른 손(재장전), 트리거 핑거(연사), 경량화(조준 속도), 관통탄, 확장 탄창, 재사용 탄환, 탄속 증가, 치명타, 화염탄.</li>
<li>유리·얼음·랜턴·대나무 같은 <b>깨지기 쉬운 블록</b>은 총알에 맞으면 깨질 수 있습니다. 남의 건물 근처에서 쏠 때 조심하세요.</li>
</ul>
`
});

Roru.page({
  title: "Friends&Foes",
  updated: "2026-12-31",
  aliases: ["Friends and Foes", "프렌즈 앤 포스", "와일드파이어", "얼음술사", "글레어", "꽃소", "마울러", "라스칼"],
  categories: ["몹"],
  links: [{ label: "GitHub", url: "https://github.com/Faboslav/friends-and-foes" }],
  body: `
<p class="lead">마인크래프트 <b>몹 투표에서 떨어진 몹</b>들을 추가합니다. 이 서버는 모든 몹과 구조물이 켜져 있습니다.</p>

<h2>우호·중립 몹</h2>
<table class="full">
<tr><th>몹</th><th>사는 곳</th><th>특징·드롭</th></tr>
<tr><td><b>구리 골렘</b></td><td>마을 작업장, 고대 도시</td><td>구리 버튼을 누르고 다니는 작은 골렘. 시간이 지나면 녹이 습니다. 구리 주괴</td></tr>
<tr><td><b>응회암 골렘</b></td><td>요새</td><td>아이템을 들고 다니는 작은 골렘. 응회암</td></tr>
<tr><td><b>글레어</b></td><td>무성한 동굴</td><td>어두운 곳을 찾아가 알려 줍니다. 발광 열매</td></tr>
<tr><td><b>꽃소</b></td><td>꽃 숲, 벚꽃 숲, 초원, 해바라기 평원</td><td>미나리아재비를 피우는 소. 소고기·가죽</td></tr>
<tr><td><b>라스칼</b></td><td>폐광</td><td>숨바꼭질을 해서 세 번 찾으면 보상을 꾸러미에 담아 줍니다</td></tr>
<tr><td><b>게</b></td><td>해변, 맹그로브 늪</td><td><b>집게발</b> → 도달의 물약(손이 닿는 거리 증가)</td></tr>
<tr><td><b>펭귄</b></td><td>돌 해안, 눈 덮인 해변</td><td><b>펭귄 깃털</b> → 활빙의 물약</td></tr>
<tr><td><b>양봉가</b>(주민 직업)</td><td>마을</td><td>꿀·벌집 관련 거래</td></tr>
</table>

<h2>적대 몹</h2>
<table class="full">
<tr><th>몹</th><th>사는 곳</th><th>드롭</th></tr>
<tr><td><b>와일드파이어</b></td><td>네더의 <b>성채</b>(Citadel)</td><td><b>와일드파이어 왕관 조각</b> → 모아서 <b>와일드파이어 왕관</b>(투구)</td></tr>
<tr><td><b>얼음술사</b></td><td>눈 덮인 바이옴의 오두막, 습격</td><td><b>동결의 토템</b>, 청빙, 에메랄드</td></tr>
<tr><td><b>환술사</b></td><td>타이가의 판잣집·훈련장, 습격</td><td><b>환술의 토템</b>, 화살, 에메랄드</td></tr>
<tr><td><b>마울러</b></td><td>사막·악지·사바나</td><td>—</td></tr>
<tr><td><b>따개비</b></td><td>바다</td><td><b>따개비 이빨</b> → 막대기와 조합해 <b>삼지창</b></td></tr>
</table>

<h2>그 밖의 추가</h2>
<ul>
<li>나무 종류별 <b>벌통</b>, 구리 버튼, 녹스는 피뢰침</li>
<li>번개가 칠 때 <b>좀비 말 함정</b>이 생길 수 있습니다</li>
</ul>
`
});

Roru.page({
  title: "Variants&Ventures",
  updated: "2026-12-31",
  aliases: ["Variants and Ventures", "베리언츠 앤 벤처스", "젤리드", "머크", "시킷", "버던트"],
  categories: ["몹"],
  links: [{ label: "GitHub", url: "https://github.com/Faboslav/variants-and-ventures" }],
  body: `
<p class="lead">바이옴에 맞춘 <b>좀비·스켈레톤 변종</b> 4종을 추가합니다.</p>

<table class="full">
<tr><th>몹</th><th>원래 몹</th><th>사는 곳</th><th>드롭</th></tr>
<tr><td><b>젤리드</b> (Gelid)</td><td>좀비</td><td>눈·얼음 바이옴</td><td>썩은 살점, 철 주괴·당근·감자(희귀)</td></tr>
<tr><td><b>시킷</b> (Thicket)</td><td>좀비</td><td>정글</td><td>썩은 살점, 철 주괴·당근·감자(희귀)</td></tr>
<tr><td><b>버던트</b> (Verdant)</td><td>스켈레톤</td><td>정글</td><td>뼈, 화살, <b>물약 화살</b></td></tr>
<tr><td><b>머크</b> (Murk)</td><td>스켈레톤</td><td>따뜻한 바다</td><td>뼈, 화살. 가위로 깎으면 <b>산호</b></td></tr>
</table>

<ul>
<li>이 서버 설정으로 젤리드·시킷·버던트와 바닐라의 <b>스트레이·허스크</b>도 해당 바이옴이면 <b>지하 끝(Y -64)까지</b> 나옵니다.</li>
<li>해당 바이옴의 <b>몬스터 스포너</b>도 변종 몹으로 바뀔 수 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Iron Chests",
  updated: "2026-12-31",
  aliases: ["아이언 체스트", "철 상자", "금 상자", "다이아몬드 상자", "수정 상자", "흑요석 상자", "상자 업그레이드"],
  categories: ["저장"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/iron-chests" }],
  body: `
<p class="lead">일반 상자보다 칸이 많은 <b>상자 단계</b>와, 놓인 상자를 그대로 올리는 <b>업그레이드</b>를 추가합니다.</p>

<h2>상자 단계</h2>
<table>
<tr><th>상자</th><th>칸</th><th>만드는 법</th></tr>
<tr><td>구리 상자</td><td>45</td><td>나무 상자 + 구리 주괴 8</td></tr>
<tr><td>철 상자</td><td>54</td><td>나무 상자 + 철 주괴 8, 또는 구리 상자 + 철 주괴 4·유리 4</td></tr>
<tr><td>금 상자</td><td>81</td><td>철 상자 + 금 주괴 8</td></tr>
<tr><td>다이아몬드 상자</td><td>108</td><td>금 상자 + 다이아몬드 2 + 유리 6</td></tr>
<tr><td>수정 상자</td><td>108</td><td>다이아몬드 상자 + 유리 8. 뚜껑 위로 안의 아이템이 보입니다</td></tr>
<tr><td>흑요석 상자</td><td>108</td><td>다이아몬드 상자 + 흑요석 8. 폭발에 강합니다</td></tr>
<tr><td>흙 상자 9000!</td><td>1</td><td>장난용 상자</td></tr>
</table>
<p>은 상자는 이 팩에 은 주괴가 없어 만들 수 없습니다. 각 상자마다 <b>함정 상자</b> 버전도 있습니다.</p>

<h2>업그레이드</h2>
<p>업그레이드 아이템을 들고 <b>이미 놓인 상자</b>를 우클릭하면 내용물을 꺼내지 않고 다음 단계로 바뀝니다.</p>
<table>
<tr><th>업그레이드</th><th>재료</th></tr>
<tr><td>나무 → 철</td><td>철 주괴 8 + 판자 1</td></tr>
<tr><td>나무 → 구리, 구리 → 철, 철 → 금, 금 → 다이아몬드, 다이아몬드 → 수정·흑요석</td><td>다음 단계 재료로 같은 모양</td></tr>
</table>

<box><p>이 서버는 데이터팩으로 Iron Chests 상자를 [[Create]]의 움직이는 구조물(수레, 열차, 기계 베어링 등)에서 <b>저장소로 인식</b>하게 했습니다. 자세한 내용은 [[서버 전용 조합법]]에 있습니다. <span class="badge adj">조정</span></p></box>
`
});

Roru.page({
  title: "Stalwart Dungeons",
  updated: "2026-12-31",
  aliases: ["스톨워트 던전", "네더 수호자", "끔찍한 가스트", "보호자"],
  categories: ["던전"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/stalwart-dungeons" }],
  body: `
<p class="lead">네더와 엔드에 보스 던전 <b>세 곳</b>을 추가합니다. 각 던전 제단에 <b>네더의 별</b>을 쓰면 보스가 나옵니다.</p>

<table class="full">
<tr><th>던전</th><th>위치</th><th>보스</th><th>보스 드롭</th></tr>
<tr><td><b>수호의 성</b> (Keeping Castle)</td><td>네더 진홍빛 숲·네더 황무지</td><td><b>네더 수호자</b> (Nether Keeper)</td><td><b>고대의 불</b>, 네더 벽돌</td></tr>
<tr><td><b>끔찍한 던전</b> (Awful Dungeon)</td><td>뒤틀린 숲·영혼 모래 골짜기</td><td><b>끔찍한 가스트</b> (Awful Ghast)</td><td><b>끔찍한 수정</b>, <b>끔찍한 총</b>, 가스트 눈물</td></tr>
<tr><td><b>엔드 던전</b> (Ender Globe)</td><td>엔드 바깥 섬</td><td><b>보호자</b> (Shelterer)</td><td><b>공허 수정</b></td></tr>
</table>

<h2>소환</h2>
<p>던전 안 보스 제단(네더 수호자 제단, 끔찍한 가스트 제단, 보호자 제단)을 <b>네더의 별</b>을 들고 우클릭합니다. 네더의 별은 위더에게서 얻습니다. [[L_Ender's Cataclysm|하빈저]] 소환에도 쓰니 아껴 두세요.</p>

<h2>소재로 만드는 것</h2>
<table>
<tr><th>소재</th><th>얻는 곳</th><th>결과물</th></tr>
<tr><td>텅스텐 주괴</td><td>텅스텐 광석</td><td><b>텅스텐 도구</b> 일체, 텅스텐 망치</td></tr>
<tr><td>블레이즈 갑옷 파편</td><td>강화 블레이즈</td><td>텅스텐 주괴와 함께 <b>텅스텐 갑옷</b> 4부위·텅스텐 방패</td></tr>
<tr><td>포자 병</td><td>—</td><td>텅스텐 갑옷·방패 → <b>사마귀 텅스텐</b> 장비로 강화, 포자 증발기</td></tr>
<tr><td>고대의 불</td><td>네더 수호자</td><td><b>네더 망치</b>(돌 망치 + 고대의 불 + 네더 벽돌), 점화기, 일시 블록</td></tr>
<tr><td>끔찍한 수정</td><td>끔찍한 가스트</td><td><b>끔찍한 단검</b></td></tr>
<tr><td>공허 수정</td><td>보호자</td><td>코런덤과 함께 <b>코런덤 갑옷</b> 4부위·코런덤 방패, <b>순간이동기</b>·순간이동기 핵</td></tr>
<tr><td>코런덤</td><td>코런덤 광석</td><td><b>코런덤 도구</b> 일체</td></tr>
</table>
<p>나무·돌·철·금·다이아몬드·네더라이트 <b>망치</b>도 추가됩니다(매끄러운 돌 + 재료 + 막대기).</p>
`
});

Roru.page({
  title: "Dungeons Enhanced",
  updated: "2026-12-31",
  aliases: ["던전스 인핸스드", "날아다니는 네덜란드인", "언데드의 탑"],
  categories: ["던전"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/dungeonsenhanced" }],
  body: `
<p class="lead">오버월드 곳곳에 크고 작은 구조물 <b>27종</b>을 추가합니다. 보스는 없고, 몹·함정·보물 상자 중심입니다.</p>

<h2>구조물</h2>
<table class="full">
<tr><th>종류</th><th>구조물</th></tr>
<tr><td>대형 던전</td><td>검은 성채, 성, 깊은 지하 묘지, 대형 던전, 몬스터 미로, 언데드의 탑, 정글 기념비, 장로의 신전</td></tr>
<tr><td>사막</td><td>사막 신전, 사막 무덤</td></tr>
<tr><td>물·바다</td><td>해적선, <b>날아다니는 네덜란드인</b>(유령선), 낚싯배, 가라앉은 성소</td></tr>
<tr><td>작은 건물</td><td>드루이드 원, 건초 창고, 얼음 구덩이, 광부의 집, 버섯 집, 약탈자 야영지, 폐허, 마구간, 큰 마녀 오두막, 마녀 탑, 나무 위 집, 감시탑</td></tr>
<tr><td>지하</td><td>던전 변형(바닐라 던전의 다른 모양)</td></tr>
</table>

<h2>찾는 법</h2>
<ul>
<li><b>성·사막 구조물·장로의 신전·몬스터 미로</b>는 전용 탐험 지도가 있습니다.</li>
<li>[[Explorer's Compass|탐험가 나침반]]에서 <code>dungeons_enhanced:</code>로 시작하는 구조물을 고를 수 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Shippy Ships",
  updated: "2026-12-31",
  aliases: ["시피 쉽스", "배", "범선", "갤리온", "카라벨", "배 건조대"],
  categories: ["탈것"],
  links: [{ label: "Modrinth", url: "https://modrinth.com/mod/shippy-ships" }],
  body: `
<p class="lead"><b>건조대</b>에 재료를 단계별로 넣어 큰 배를 만듭니다. 갑판 위를 걸어다닐 수 있고, 배에서 잠도 잘 수 있습니다.</p>

<h2>배 종류와 필요한 재료 (이 서버 설정값)</h2>
<p>건조대마다 <b>원목 → 판자 → 철 조각 → 양털 → 밀랍(벌집)</b> 순서로 넣습니다. 처음 넣은 원목의 나무 종류로 배 전체를 만들어야 합니다.</p>
<table class="full">
<tr><th>배</th><th>원목</th><th>판자</th><th>철 조각</th><th>양털</th><th>밀랍</th><th>충돌 피해</th></tr>
<tr><td>범선 (Sailboat)</td><td>10</td><td>64</td><td>64</td><td>20</td><td>25</td><td>8</td></tr>
<tr><td>바지선 (Barge)</td><td>50</td><td>240</td><td>160</td><td>48</td><td>56</td><td>10</td></tr>
<tr><td>코그선 (Cog)</td><td>64</td><td>300</td><td>200</td><td>60</td><td>70</td><td>30</td></tr>
<tr><td>카라벨 (Caravel)</td><td>160</td><td>900</td><td>450</td><td>150</td><td>140</td><td>60</td></tr>
<tr><td>갤리온 (Galleon)</td><td>500</td><td>3000</td><td>150</td><td>500</td><td>450</td><td>120</td></tr>
</table>

<h2>건조대 만들기</h2>
<ol>
<li>원목으로 <b>범선 건조대</b>를 만듭니다.</li>
<li>건조대를 제작대에 다시 넣으면 <b>범선 → 바지선 → 코그선 → 카라벨 → 갤리온 → 장식용 → 범선</b> 순서로 바뀝니다.</li>
<li>건조대를 놓고 재료를 들고 우클릭합니다. 「빠른 건조」 키(Ctrl)를 누르고 넣으면 한 묶음씩 들어갑니다.</li>
</ol>

<h2>그 밖에</h2>
<ul>
<li><b>돛 무늬</b>: 기본 돛 무늬(막대기 + 양털)에 깃발 무늬·염료 재료를 더해 여러 무늬를 만듭니다.</li>
<li><b>계선주</b>(철 블록 + 철 주괴): 배를 묶어 둡니다.</li>
<li>좌현·우현 포격, 장비 재장전, 탑승자 내리기 키가 있습니다. [[키 설정]]의 「Shippy Ships」 항목에서 확인하세요.</li>
<li>밤에만, 주변에 몹이 없을 때 배에서 잘 수 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Exposure",
  updated: "2026-12-31",
  aliases: ["익스포저", "카메라", "사진", "필름", "라이트룸", "사진 앨범"],
  categories: ["생활"],
  body: `
<p class="lead"><b>카메라</b>로 게임 화면을 찍고, 필름을 현상해서 <b>사진</b>으로 인화합니다. 사진은 액자에 걸거나 앨범에 모을 수 있습니다.</p>

<h2>순서</h2>
<ol>
<li><b>카메라</b>(철 주괴 + 유리판 + 레버 + 버튼)를 만들고 필름을 넣습니다.</li>
<li>사진을 찍습니다. 필름 한 롤에 여러 장이 들어갑니다.</li>
<li>다 찍은 필름을 <b>현상</b>합니다(조합대에서 물약과 함께).</li>
<li><b>라이트룸</b>(판자 + 철 다락문 + 레드스톤 횃불)에 현상된 필름과 인화지·염료를 넣고 <b>인화</b>합니다. 라이트룸은 주변이 밝아야 작동합니다.</li>
</ol>

<h2>필름</h2>
<table>
<tr><th>필름</th><th>재료</th><th>현상</th></tr>
<tr><td>흑백 필름</td><td>철 주괴·철 조각 + 말린 켈프 + 화약 + 뼛가루</td><td><b>물병</b></td></tr>
<tr><td>컬러 필름</td><td>금 주괴·금 조각 + 청금석 + 말린 켈프 + 화약</td><td><b>어색한 물약 + 진한 물약 + 평범한 물약</b></td></tr>
<tr><td>고감도 흑백·컬러</td><td>화약 대신 <b>프리즈머린 수정</b></td><td>같음. 어두운 곳에서 잘 찍힙니다</td></tr>
</table>

<h2>인화와 활용</h2>
<ul>
<li>컬러 사진은 인화지 + 청록·자홍·노랑·검정 염료, 흑백 사진은 인화지 + 검정 염료가 듭니다. 같은 필름으로 여러 장 복사할 수 있습니다.</li>
<li><b>사진 액자</b>(아이템 액자 + 판자 + 막대기), 유리 사진 액자(+ 유리판)로 크게 걸 수 있습니다.</li>
<li><b>사진 앨범</b>(책과 깃펜 + 팬텀 막)에 사진을 모으고, 서명하면 서명된 앨범이 됩니다.</li>
<li>사진을 솔로 문지르면 <b>오래된 사진</b>이 됩니다.</li>
<li>이 서버는 보물 상자에서도 사진과 필름이 나옵니다.</li>
</ul>
`
});

Roru.page({
  title: "Dwarf's Tyranny",
  updated: "2026-12-31",
  aliases: ["드워프", "드워프 마을", "드워프 왕", "미스릴", "드워프 평판"],
  categories: ["던전"],
  links: [{ label: "Discord", url: "https://discord.gg/STtXPXJAjy" }],
  body: `
<p class="lead">지하(Y -32 ~ -20)에 <b>드워프 마을</b>을 추가합니다. 드워프 왕의 <b>의뢰</b>를 해서 평판을 올리고, 미스릴과 가스 기계로 장비를 만듭니다.</p>

<h2>마을</h2>
<table>
<tr><th>드워프 마을</th><td>드워프 주민·경비병·대장장이·여관 주인·보석상과 <b>드워프 왕</b>이 삽니다. 오버월드 지하 곳곳에 꽤 자주 생성됩니다</td></tr>
<tr><th>버려진 드워프 마을</th><td><b>해골 드워프</b>들이 지키는 폐허. 해골 드워프 왕이 있습니다</td></tr>
</table>
<p>드워프 마을 지도·버려진 마을 지도가 있습니다. 지상에는 드워프 <b>순찰대</b>가 나타나기도 합니다.</p>

<h2>평판과 의뢰</h2>
<ul>
<li>평판은 <b>-5 ~ 5</b> 사이입니다. 드워프 왕에게 의뢰를 받아 끝내면 평판이 오릅니다. 한 번에 의뢰 하나만 진행할 수 있습니다.</li>
<li>의뢰 예: 석탄·철·다이아몬드 캐기, 좀비·크리퍼 사냥, 금·에메랄드 납품, 무성한 동굴·딥 다크 탐험, 위더·엔더 드래곤 처치.</li>
<li>특별 의뢰로 <b>드워프 알</b>(주민·여관 주인·대장장이·경비병·보석상·왕)을 받아 나만의 드워프 마을을 꾸릴 수 있습니다. <b>군락 북</b>을 치면 근처 드워프가 그곳을 중심으로 삼습니다.</li>
<li>드워프가 하루에 한 번 <b>보석</b>을 요청할 때가 있습니다.</li>
</ul>

<h2>미스릴과 기계</h2>
<table>
<tr><th>미스릴</th><td>미스릴 광석 → 미스릴 주괴. <b>미스릴 도구·갑옷</b>, 드워프 갑옷</td></tr>
<tr><th>두더지 골렘</th><td>미스릴 블록 위에 조각한 호박을 올리면 소환. 우클릭해 주인이 됩니다. 룬으로 전투·채광·아이템 줍기를 시킵니다</td></tr>
<tr><th>가스 기계</th><td>공기 추출기 → 미스릴 파이프 → 미스릴 탱크·미스릴 용광로(가스로 용광로 조합법 처리). 가스 탱크를 채워 <b>화염 방사기·번개 방사기</b>에 끼웁니다</td></tr>
<tr><th>고대 상자</th><td>룬을 끼우면 근처 아이템 줍기(자석), 정리, 장비 수리를 해 줍니다</td></tr>
<tr><th>기타</th><td>원격 조종 드릴, 다리 생성기(최대 16칸), 자석 레일(수레 올리기), 분리기(제작한 아이템을 재료로 되돌림), 정동 탐지기, 숙성 가마솥(재료를 넣고 하루 숙성하면 효과 있는 「딥브루」 3병)</td></tr>
</table>
`
});

/* ---------------- 애드온 묶음 문서 ---------------- */

Roru.page({
  title: "요리 애드온",
  updated: "2026-12-31",
  aliases: ["Chefs Delight", "Chef's Delight", "More Delight", "Aether Delight", "Aquaculture Delight", "Twilight's Flavor & Delight", "Twilight's Flavor", "Iron's Spell's Delight", "Iron's Spells Delight", "Delightful Creators", "Delight 애드온", "요리사 주민"],
  categories: ["요리"],
  body: `
<p class="lead">[[Farmer's Delight]]에 붙는 애드온을 한 문서에 모았습니다. 대부분 Farmer's Delight의 <b>조리 냄비·도마·프라이팬</b>으로 만듭니다.</p>

<table class="full">
<tr><th>애드온</th><th>추가하는 것</th></tr>
<tr><td><b>Chefs Delight</b></td><td>주민 직업 2종. <b>요리사</b>(직업 블록: 조리 냄비)와 <b>조리사</b>(직업 블록: 프라이팬). 마을에 두 직업의 집이 생성됩니다</td></tr>
<tr><td><b>More Delight</b></td><td>바닐라 재료 요리 약 40종. 토스트, 오믈렛, 볶음밥, 크림 파스타, 햄버거, 샌드위치, 감자 요리, 나무·돌 칼</td></tr>
<tr><td><b>Aether Delight</b></td><td>[[The Aether|에테르]] 재료 요리. 에테르 재료 칼(스카이제이드·자나이트·그라비타이트·홀리스톤 등), 에어필렛, 메추라기 스튜, 앰브로시아 사과, 에테르 작물 상자</td></tr>
<tr><td><b>Aquaculture Delight</b></td><td>[[Aquaculture 2]] 물고기 요리 약 30종. 피시 앤 칩스, 송어 스테이크, 참치 스파게티, 거북 고기, 해파리 젤리, 넵투늄 칼</td></tr>
<tr><td><b>Twilight's Flavor & Delight</b></td><td>[[The Twilight Forest|황혼의 숲]] 재료 요리. 미노타우로스 웰링턴, 히드라 버거, 가스트 버거, 토치베리 파이, 황혼 나무 식료품 선반, 아이언우드·기사금속·강철잎·파이어리 식칼</td></tr>
<tr><td><b>Iron's Spell's Delight</b></td><td>[[Iron's Spells 'n Spellbooks|Iron's Spells]] 연동. 학파별 <b>에일</b>(해당 학파 주문력 <b>+10%</b>, 주문 저항 <b>+5%</b>, 레벨당), 비전 열매·비전 수박·잿불 수박 작물, 죽은 왕의 뼈 육수, 워든 진저브레드</td></tr>
<tr><td><b>Delightful Creators</b></td><td>[[Create]]로 요리 자동화. 수프·스튜를 <b>액체</b>로 만들어 파이프로 옮기고, 기계 칼날로 재료 썰기, 조립 공정으로 샌드위치·파이 등 완성</td></tr>
</table>
<p>[[Tinkers' Construct|Tinkers]] 재료 칼과 슬라임 케이크를 추가하는 <b>Tinkers' Delight</b>는 [[Tinkers 애드온]]에 있습니다.</p>
`
});

Roru.page({
  title: "구조물 추가 모드",
  updated: "2026-12-31",
  aliases: [
    "YUNG's Better Desert Temples", "YUNG's Better Dungeons", "YUNG's Better End Island", "YUNG's Better Jungle Temples", "YUNG's Better Mineshafts", "YUNG's Better Ocean Monuments", "YUNG's Better Strongholds", "YUNG's Better Witch Huts", "YUNG's Bridges",
    "Moog's End Structures", "Moog's Nether Structures", "Moog's Soaring Structures",
    "Towns and Towers", "Dungeons and Taverns", "Structory", "Explorify", "When Dungeons Arise: Seven Seas", "Seven Seas", "Farmer's Structures",
    "YUNG 모드", "Moog 모드", "구조물 모드"
  ],
  categories: ["구조물 추가"],
  body: `
<p class="lead">월드에 구조물을 더하거나 바닐라 구조물을 바꾸는 모드를 한 문서에 모았습니다. 보스 던전은 [[When Dungeons Arise]], [[Dungeon Now Loading]], [[Stalwart Dungeons]], [[Dungeons Enhanced]] 문서를 보세요.</p>
<p>구조물을 찾을 때는 [[Explorer's Compass|탐험가 나침반]]을 씁니다.</p>

<h2>YUNG's 바닐라 구조물 개편</h2>
<p>바닐라 구조물을 더 크고 복잡하게 바꿉니다. 네더 요새는 [[YUNG's Better Nether Fortresses]] 문서가 따로 있습니다.</p>
<table class="full">
<tr><th>모드</th><th>바뀌는 곳</th></tr>
<tr><td><b>Better Desert Temples</b></td><td>사막 사원. 함정과 퍼즐이 있는 지하 신전</td></tr>
<tr><td><b>Better Dungeons</b></td><td>지하 던전. 해골 지하 묘지·거미굴·좀비 지하실 등 여러 종류</td></tr>
<tr><td><b>Better End Island</b></td><td>엔더 드래곤의 중앙 섬과 기둥</td></tr>
<tr><td><b>Better Jungle Temples</b></td><td>정글 사원. 함정과 퍼즐</td></tr>
<tr><td><b>Better Mineshafts</b></td><td>폐광. 바이옴별 모양, 작은 광부 마을</td></tr>
<tr><td><b>Better Ocean Monuments</b></td><td>바다 유적. 더 넓은 내부와 보물</td></tr>
<tr><td><b>Better Strongholds</b></td><td>요새. 더 크고 다양한 방</td></tr>
<tr><td><b>Better Witch Huts</b></td><td>마녀 오두막</td></tr>
<tr><td><b>Bridges</b></td><td>강을 건너는 자연 생성 다리</td></tr>
</table>

<h2>Moog's 구조물</h2>
<table class="full">
<tr><th>모드</th><th>추가 구조물</th></tr>
<tr><td><b>Moog's Nether Structures</b></td><td>네더에 다리, 진홍빛 저택·도서관·대장간, 거대 해골·갈비뼈, 투기장, 드래곤 투기장, 거대 요새, 기차 등 50종 이상</td></tr>
<tr><td><b>Moog's End Structures</b></td><td>엔드에 거대 우주선(추락선 포함), 팬텀 성채, 별빛 항해선, 신비한 정원, 엔더 감시탑 등</td></tr>
<tr><td><b>Moog's Soaring Structures</b></td><td>오버월드 <b>하늘 위</b> 떠 있는 섬·성탑·피라미드·화산·야자섬 등</td></tr>
</table>

<h2>마을·소형 구조물</h2>
<table class="full">
<tr><th>모드</th><th>추가 구조물</th></tr>
<tr><td><b>Towns and Towers</b></td><td>바이옴별 새 마을과 <b>약탈자 전초기지</b> 30종 이상(지중해풍·튜더풍·동양풍 등)</td></tr>
<tr><td><b>Dungeons and Taverns</b></td><td>나무 종류별 <b>여관</b>, 망루, 약탈자 저택·은신처, 네더 성채·항구·피글린 야영지, 스트레이 요새, 폐허 마을 등. 바닐라 고대 도시·전초기지도 바꿉니다</td></tr>
<tr><td><b>Structory</b></td><td>버려진 야영지·예배당, 묘지, 옛 저택, 숲·늪·타이가 폐허, 쫓겨난 주민의 집 등 15종</td></tr>
<tr><td><b>Explorify</b></td><td>바닐라풍 소형 구조물 20여 종. 농가, 영묘, 야영지, 이정표, 여관, 엔드 난파선, 악지 피라미드</td></tr>
<tr><td><b>Farmer's Structures</b></td><td>요리·농사 테마 건물(초밥집, 요리사 집, 네더 요리 공방 등). [[Aquaculture 2]]·[[Quark]]·[[The Aether]] 연동 건물 포함</td></tr>
<tr><td><b>When Dungeons Arise: Seven Seas</b></td><td>바다를 떠다니는 배 5종: 해적 정크선, 코르세어 코르벳, 승리의 프리깃, 유니콘 갤리온, 소형 요트. [[When Dungeons Arise]]의 바다 확장판</td></tr>
</table>
`
});

Roru.page({
  title: "Tinkers 애드온",
  updated: "2026-12-31",
  aliases: ["Tinkers' Levelling Addon", "Tinkers Levelling Addon", "Tinker in Caves", "Tinkers' Delight", "Tinkers Delight", "Tinkers' Better Combat", "Tinker Better Combat", "팅커스 애드온", "도구 레벨"],
  categories: ["무기·도구"],
  body: `
<p class="lead">[[Tinkers' Construct]]에 붙는 애드온 4개를 모았습니다.</p>

<h2>Tinkers' Levelling Addon</h2>
<p>Tinkers 도구·무기·갑옷이 <b>쓸수록 경험치를 얻어 레벨이 오릅니다</b>. 레벨이 오르면 <b>모디파이어 칸</b>(업그레이드·능력·방어·영혼)이나 능력치(공격력, 채굴 속도, 내구도, 방어력 등)가 붙습니다.</p>
<ul>
<li>도구 설명에서 <kbd>Alt</kbd>를 누르면 현재 레벨, 경험치, 다음 레벨 보상이 보입니다.</li>
<li>레벨 이름은 새것 → 서툰 → 편안한 → … → 전문가 → 장인 순입니다.</li>
<li>오래 쓴 도구일수록 강해지니, 좋은 재료로 만든 도구는 계속 수리해서 쓰는 게 이득입니다.</li>
</ul>

<h2>Tinker in Caves</h2>
<p>[[Alex's Caves]] 재료 <b>13종</b>을 Tinkers 재료로 씁니다.</p>
<table>
<tr><th>동굴</th><th>재료</th></tr>
<tr><td>원시 동굴</td><td>질긴 가죽, 무거운 뼈, 소철, 고대 덩굴, 지각 파편</td></tr>
<tr><td>자석 동굴</td><td><b>적색·청색 네오디뮴</b>(제련소에서 녹여 주조)</td></tr>
<tr><td>독성 동굴</td><td>폴리머 판</td></tr>
<tr><td>버림받은 구덩이</td><td>어둠의 넝마, 그림자 비단</td></tr>
<tr><td>사탕 동굴</td><td>가시나무, 감초 뿌리 덩굴, 지팡이 사탕</td></tr>
</table>
<p>재료마다 전용 특성이 있습니다(예: 원시의 힘 레벨당 피해 +2, 원시 곤봉 확률적 기절, 바다 지팡이 유도 물화살). 자세한 수치는 JEI에서 재료를 확인하세요.</p>

<h2>Tinkers' Delight</h2>
<p>[[Farmer's Delight]] 연동. Tinkers 금속으로 만든 <b>칼</b>과 슬라임 요리를 추가합니다.</p>
<ul>
<li>칼: 슬라임강(둔화), 코발트(독), 헤파티존(위더), 마뉴린(약화), 여왕 슬라임(화염), 로즈골드, 자수정 청동, 선철 등. 금속마다 맞은 적에게 확률 효과</li>
<li>요리: 슬라임 케이크(하늘·대지·엔더·피·이코르), 치즈케이크, 꿀 파이, 보석 과일 샐러드(성급함·저항), 팅커스 스튜</li>
</ul>

<h2>Tinkers' Better Combat</h2>
<p>Tinkers 무기에 [[Better Combat]]의 <b>무기별 공격 동작</b>(휘두르기 범위, 콤보)을 적용합니다. 따로 설정할 것은 없습니다.</p>
`
});

Roru.page({
  title: "Server Nick",
  updated: "2027-01-01",
  aliases: ["서버 닉", "닉네임", "닉네임 변경", "/nick", "nick", "닉네임 이름표", "servernick"],
  categories: ["소통"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/server-nick" }],
  body: `
<p class="lead">서버 안에서 보이는 <b>이름(닉네임)</b>을 자유롭게 바꿉니다. 마인크래프트 계정 이름은 그대로이고, 보이는 이름만 바뀝니다.</p>

<h2>바꾸는 법</h2>
<h3>명령어</h3>
<table class="full">
<tr><th>명령어</th><th>하는 일</th><th>누가</th></tr>
<tr><td><code>/nick 이름</code></td><td>내 닉네임 바꾸기</td><td>모두</td></tr>
<tr><td><code>/nick clear</code></td><td>원래 이름으로 되돌리기</td><td>모두</td></tr>
<tr><td><code>/realname 닉네임</code></td><td>그 닉네임의 원래 계정 이름 찾기</td><td>모두</td></tr>
<tr><td><code>/nick set 플레이어 이름</code></td><td>다른 사람 닉네임 바꾸기</td><td>관리자</td></tr>
<tr><td><code>/nick clearfor 플레이어</code></td><td>다른 사람 닉네임 지우기</td><td>관리자</td></tr>
</table>

<h3>닉네임 이름표</h3>
<ul>
<li><b>이름표 + 종이</b>로 만듭니다. 크리에이티브 도구 탭에도 있습니다.</li>
<li>들고 우클릭하면 입력창이 열립니다. <b>확인</b>은 바꾸기, <b>초기화</b>는 원래 이름으로, <b>취소</b>는 닫기입니다.</li>
<li>써도 사라지지 않아서 계속 다시 쓸 수 있습니다.</li>
</ul>

<h2>색과 글꼴</h2>
<p><code>&amp;</code> 뒤에 글자를 붙이면 그 뒤부터 색이나 모양이 바뀝니다.</p>
<table>
<tr><th>코드</th><th>효과</th><th>코드</th><th>효과</th></tr>
<tr><td><code>&amp;0</code></td><td>검정</td><td><code>&amp;8</code></td><td>진회색</td></tr>
<tr><td><code>&amp;1</code></td><td>진파랑</td><td><code>&amp;9</code></td><td>파랑</td></tr>
<tr><td><code>&amp;2</code></td><td>진초록</td><td><code>&amp;a</code></td><td>연두</td></tr>
<tr><td><code>&amp;3</code></td><td>청록</td><td><code>&amp;b</code></td><td>하늘</td></tr>
<tr><td><code>&amp;4</code></td><td>진빨강</td><td><code>&amp;c</code></td><td>빨강</td></tr>
<tr><td><code>&amp;5</code></td><td>보라</td><td><code>&amp;d</code></td><td>분홍</td></tr>
<tr><td><code>&amp;6</code></td><td>주황(금색)</td><td><code>&amp;e</code></td><td>노랑</td></tr>
<tr><td><code>&amp;7</code></td><td>회색</td><td><code>&amp;f</code></td><td>흰색</td></tr>
<tr><td><code>&amp;l</code></td><td><b>굵게</b></td><td><code>&amp;o</code></td><td><i>기울임</i></td></tr>
<tr><td><code>&amp;n</code></td><td>밑줄</td><td><code>&amp;m</code></td><td>취소선</td></tr>
<tr><td><code>&amp;k</code></td><td>글자가 계속 바뀜</td><td><code>&amp;r</code></td><td>서식 초기화</td></tr>
</table>
<p>예: <code>/nick &amp;c&amp;lRoru</code> → 빨간 굵은 글씨로 「Roru」</p>

<h2>알아 둘 것</h2>
<ul>
<li>닉네임은 저장돼서 서버를 다시 켜도 남습니다.</li>
<li>한글 닉네임이 되는지는 아직 확인하지 않았습니다. 안 되면 알려 주세요.</li>
<li><b>채팅</b> 이름은 모두에게 바뀌어 보입니다. <b>머리 위 이름</b>과 <b>탭 접속자 목록</b>은 이 모드를 넣은 사람에게만 바뀌어 보입니다. 모드팩에 들어 있으니 최신 팩을 받으세요.</li>
<li>귓속말(<code>/msg</code>), 파티 초대(<code>/parties invite</code>), 관리자 명령어처럼 <b>플레이어를 지정하는 곳</b>에는 원래 계정 이름을 씁니다. 누군지 모르겠으면 <code>/realname 닉네임</code>으로 찾으세요.</li>
<li>[[Parties]], [[Open Parties and Claims]], [[Simple Voice Chat]] 같은 모드 화면에는 원래 이름이 나올 수 있습니다.</li>
</ul>
`
});
