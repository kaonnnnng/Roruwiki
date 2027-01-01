Roru.page({
  title: "대문",
  updated: "2027-01-01",
  aliases: ["메인", "홈"],
  body: `
<box>
<p><b>RoruWiki</b>에 오신 것을 환영합니다. 로루월드 서버 모드팩(Minecraft 1.20.1 Forge)을 정리하는 위키입니다. 서버 주소는 <code>mc.roruworld.kro.kr</code>입니다.</p>
</box>

<h2>처음 오셨다면</h2>
<div class="hub">

<div class="hub-card step">
<div class="hub-title"><span class="hub-num">1</span> 들어오기 전에</div>
<ul>
<li>Forge <b>1.20.1-47.4.29</b> 설치</li>
<li>모드팩 zip의 <code>mods</code>·<code>config</code>를 <code>.minecraft</code>에 넣기</li>
<li>런처에서 램 <b>6~8GB</b> (<code>-Xmx8G</code>)</li>
<li>추천 키를 <code>options.txt</code>에 붙여 넣기</li>
<li>Cataclysm 소리 수정 리소스팩 켜기</li>
</ul>
<p class="hub-more">→ [[서버 안내]] · [[키 설정]]</p>
</div>

<div class="hub-card step">
<div class="hub-title"><span class="hub-num">2</span> 처음 들어오면</div>
<ul>
<li><b>종족(오리진)</b>을 고릅니다. 고르기 전에 [[Origins]] 문서를 꼭 읽으세요</li>
<li>처음 받는 <b>종족 구슬</b> 1개는 다시 고를 때 쓰니 버리지 마세요</li>
<li>기지를 정하면 <code>/openpac-claims claim</code>으로 땅 보호</li>
<li>같이 다닐 친구와 <code>/parties invite 닉네임</code>, 파티장이 <code>/parties friendlyfire off</code></li>
<li>보이는 <b>전송석</b>은 우클릭해서 켜 두기</li>
<li>닉네임을 바꾸고 싶으면 <code>/nick 이름</code> ([[Server Nick]])</li>
</ul>
<p class="hub-more">→ [[초보자 가이드]] · [[Open Parties and Claims]] · [[Parties]]</p>
</div>

<div class="hub-card step">
<div class="hub-title"><span class="hub-num">3</span> 꼭 알아 둘 것</div>
<ul>
<li>죽으면 아이템이 <b>시체</b>에 남습니다. 위치는 <kbd>U</kbd>로 확인 ([[Corpse]])</li>
<li>구조물 상자는 <b>사람마다 따로</b> 채워집니다. 먼저 털렸어도 괜찮아요 ([[Lootr]])</li>
<li>모르는 아이템은 인벤토리에서 <kbd>R</kbd> 제작법, <kbd>U</kbd> 쓰임새 ([[Just Enough Items|JEI]])</li>
<li>남의 영역 안에서는 블록을 부수거나 상자를 열 수 없습니다</li>
<li>이 서버에만 있는 조합법·설정은 [[서버 전용 조합법]]</li>
</ul>
</div>

</div>

<h2>자주 쓰는 키</h2>
<p>[[키 설정]]의 <b>추천 키</b>를 적용한 기준입니다. 적용하지 않았다면 일부 키가 다릅니다.</p>
<div class="hub keys">

<div class="hub-card">
<div class="hub-title">전투</div>
<table>
<tr><td><kbd>마우스 4</kbd></td><td>오리진 기본 능력</td></tr>
<tr><td><kbd>마우스 5</kbd></td><td>오리진 보조 능력</td></tr>
<tr><td><kbd>\\</kbd></td><td>내 종족 능력 보기</td></tr>
<tr><td><kbd>G</kbd></td><td>주문 시전</td></tr>
<tr><td><kbd>R</kbd></td><td>주문 고르기(휠)</td></tr>
<tr><td><kbd>V</kbd></td><td>구르기</td></tr>
</table>
</div>

<div class="hub-card">
<div class="hub-title">생활</div>
<table>
<tr><td><kbd>Tab</kbd></td><td>배낭 열기</td></tr>
<tr><td><kbd>J</kbd></td><td>큰 지도</td></tr>
<tr><td><kbd>Shift</kbd> + 우클릭</td><td>상자·동물 들기</td></tr>
<tr><td><kbd>U</kbd></td><td>사망 기록</td></tr>
<tr><td><kbd>W</kbd> 길게</td><td>Create 아이템 사용법 보기</td></tr>
</table>
</div>

<div class="hub-card">
<div class="hub-title">서버·소통</div>
<table>
<tr><td><kbd>[</kbd></td><td>음성 채팅 설정</td></tr>
<tr><td><kbd>]</kbd></td><td>접속자 목록</td></tr>
<tr><td><kbd>;</kbd></td><td>영역 메뉴</td></tr>
<tr><td><kbd>Alt</kbd></td><td>파티 메뉴·커서 꺼내기</td></tr>
</table>
</div>

</div>

<h2>문제가 생겼을 때</h2>
<table class="full">
<tr><th>증상</th><th>해결</th></tr>
<tr><td>모드가 맞지 않는다고 나옴</td><td><code>mods</code> 폴더를 비우고 최신 모드팩을 다시 넣기</td></tr>
<tr><td>튕기거나 꺼짐</td><td>램을 6GB 이상 줬는지 확인. 그래도 안 되면 <code>.minecraft\\crash-reports</code>의 파일을 호스트에게</td></tr>
<tr><td>능력·주문이 안 나감</td><td>키가 겹친 경우가 많습니다. 조작 설정에서 빨간 표시 확인 ([[키 설정]])</td></tr>
<tr><td>음성 채팅 아이콘에 줄이 그어짐</td><td>음성 서버 연결 문제. 호스트에게 알려 주세요</td></tr>
</table>
<p>자세한 내용은 [[서버 안내]]에 있습니다.</p>

<h2>공략</h2>
<p>[[보스 진행표]] · [[보스 공략]] · [[보스 드롭 도감]] · [[보스 무기 도감]] · [[마법 아이템 도감]] · [[무기 종류별 특성]] · [[Tinkers 재료 특성]] · [[지형 변경 모드]] · [[주요 모드]]</p>
<p>문서를 고치거나 새로 쓰는 방법은 [[RoruWiki:문서 작성법]]에 있습니다.</p>

<toc></toc>

<h2>개요</h2>
<p>모드팩에는 모드가 <b>186개</b> 들어 있습니다. 아래에서 <b>대분류 › 중분류 › 소분류</b> 순서로 나눠 정리했습니다.<fn>모드 수는 2026-12-14 기준 모드 폴더의 파일 목록에서 셌습니다. 같은 모드의 중복 파일은 하나로 셌습니다.</fn> 각 모드 이름을 누르면 해당 문서로 이동합니다. 아직 작성되지 않은 모드는 모드 파일에서 뽑은 기본 정보가 먼저 보입니다.</p>
<p>게임 플레이에 직접 영향을 주는 콘텐츠 모드부터 차례로 문서를 채워 나갈 예정입니다. 맨 아래의 <b>라이브러리</b>는 다른 모드가 돌아가는 데 필요한 기반 모드라 직접 다룰 일이 거의 없습니다.</p>

<modsections></modsections>
`
});
