/* 자동 문서였던 모드들을 채운 문서 모음 (2026-12-21).
   수치는 이 서버에 설치된 모드 파일(jar)과 설정 파일에서 직접 확인한 값입니다. */

Roru.page({
  title: "Aquaculture 2",
  updated: "2026-12-21",
  aliases: ["아쿠아컬처", "아쿠아컬쳐", "Aquaculture", "낚시", "넵투늄", "미끼", "낚싯바늘"],
  categories: ["낚시"],
  links: [{ label: "공식 페이지", url: "https://minecraft.curseforge.com/projects/aquaculture" }],
  body: `
<p class="lead">낚시를 크게 넓히는 모드입니다. 바이옴마다 다른 물고기, 바늘·미끼·줄을 다는 낚싯대, 바다 보물로만 얻는 <b>넵투늄</b> 장비가 추가됩니다. 이 서버 버전은 2.5.7입니다.</p>

<h2>낚싯대와 태클 박스</h2>
<p>철·금·다이아몬드·<b>넵투늄</b> 낚싯대에는 <b>태클 박스</b>에서 바늘, 미끼, 낚싯줄, 찌를 달 수 있습니다. 바닐라 낚싯대에는 달 수 없습니다.</p>
<table>
<tr><th>낚싯대</th><th>특징</th></tr>
<tr><td><b>넵투늄</b></td><td>미끼 수치 <b>+1</b>이 기본으로 붙는 최고급 낚싯대. 넵투늄 주괴 2 + 실 2 + 막대기 1로 제작</td></tr>
<tr><td>다이아몬드 · 금 · 철</td><td>내구도 차이. 바늘·미끼·줄·찌 장착 가능</td></tr>
</table>

<h2>빨리 낚는 법: 미끼 수치</h2>
<p>물고기가 무는 속도는 <b>미끼 수치</b>로 정해집니다. 이 모드는 수치를 <b>최대 5</b>에서 잘라 냅니다.</p>
<pre><code>미끼 수치 = 미끼 인챈트 레벨 + (넵투늄 낚싯대면 +1) + (미끼 아이템을 끼우면 +1)   최대 5</code></pre>
<table>
<tr><th>조합</th><th>수치</th></tr>
<tr><td><b>넵투늄 낚싯대 + 미끼 III + 미끼 아이템</b></td><td><b>5 (최대)</b></td></tr>
<tr><td>다이아·금·철 낚싯대 + 미끼 III + 미끼 아이템</td><td>4</td></tr>
<tr><td>바닐라 낚싯대 + 미끼 III</td><td>3</td></tr>
</table>
<p>수치 5면 대부분 던지자마자 물고기가 다가오기 시작해서 한 마리당 3~4초면 낚입니다.</p>

<h3>미끼</h3>
<p>세 가지 모두 효과는 <b>미끼 수치 +1</b>로 같고, 사용 횟수만 다릅니다. 특정 물고기나 보물을 늘리는 효과는 없습니다.</p>
<table>
<tr><th>미끼</th><th>사용 횟수</th><th>얻는 곳</th></tr>
<tr><td>지렁이</td><td>20회</td><td><b>지렁이 농장</b> 블록. 퇴비가 되는 재료(물고기 포함)를 넣으면 지렁이가 나옵니다</td></tr>
<tr><td>거머리</td><td>35회</td><td>늪 바이옴에서 낚시</td></tr>
<tr><td>피라미</td><td><b>50회</b></td><td>민물(바다·해변·사막·정글 제외) 낚시, 강의 피라미</td></tr>
</table>

<h3>바늘</h3>
<table>
<tr><th>바늘</th><th>효과</th><th>추천 용도</th></tr>
<tr><td><b>이중 바늘</b></td><td>10% 확률로 두 개를 낚음</td><td>물고기 대량 수급</td></tr>
<tr><td>금 · 발광석 바늘</td><td>행운 +1 (보물 확률 증가)</td><td>넵투늄 모으기</td></tr>
<tr><td>레드스톤 · 영혼 모래 바늘</td><td>건져 올릴 수 있는 시간이 길어짐</td><td>반응이 느려도 놓치지 않음</td></tr>
<tr><td>소리 바늘</td><td>물고기가 올 때 알림음</td><td>화면을 안 보고 낚시</td></tr>
<tr><td>다이아 · 석영 · 철 바늘</td><td>내구도 소모를 각각 50% · 30% · 20% 확률로 막음</td><td>오래 쓰기</td></tr>
</table>

<h2>넵투늄</h2>
<p>넵투늄은 <b>트인 물</b>에서 낚시할 때만 나오는 보물입니다. 바이옴 제한은 없어서 넓은 호수나 강에서도 나옵니다.</p>
<table>
<tr><th>넵투늄 항목이 뽑히면</th><th>확률</th></tr>
<tr><td><b>넵튠의 하사품</b>(상자 아이템)</td><td>1/3</td></tr>
<tr><td>넵투늄 조각 1개</td><td>1/3</td></tr>
<tr><td>바닐라 보물(인챈트 책 등)</td><td>1/3</td></tr>
</table>
<p>넵튠의 하사품을 열면 넵투늄 주괴 1~4개가 나오거나, 넵투늄 장비(검·곡괭이·도끼·삽·괭이·투구·흉갑·레깅스·부츠·활·손질칼·낚싯대) 하나가 나옵니다. 조각 9개는 주괴 1개가 됩니다.</p>

<h3>트인 물 조건</h3>
<p>찌를 중심으로 가로 5×5, 높이 4칸(찌 아래 1칸 ~ 위 2칸)을 층별로 검사합니다. 물속 층은 전부 <b>물 원천 블록</b>, 물 위 층은 전부 <b>공기</b>(또는 수련잎)여야 합니다. 흐르는 물, 돌, 해초, <b>산호</b>가 하나라도 끼면 보물과 넵투늄이 나오지 않습니다(물고기와 쓰레기는 그대로 낚임).</p>
<p>실전에서는 <b>찌 주변 5×5가 넓게 트이고, 깊이 2칸 이상이고, 위로 2칸 안에 아무것도 없으면</b> 됩니다. 낚는 동안 이름표·안장·인챈트 책 같은 바닐라 보물이 섞여 나오면 조건이 충족된 것입니다.</p>

<h2>낚시 결과 확률 <span class="badge adj">조정</span></h2>
<p>Aquaculture는 바닐라 물고기·쓰레기 위에 자기 물고기·쓰레기를 <b>덧붙이는</b> 방식이라, 그대로 두면 보물 확률이 절반으로 줄어듭니다. 이 서버는 데이터팩으로 <b>보물과 넵투늄도 두 배로 맞춰</b>, 모드 제작자가 의도한 확률과 같게 했습니다. 행운은 바다의 행운 레벨 + 금 바늘 + 행운 물약을 더한 값입니다.</p>
<table>
<tr><th>행운</th><th>물고기</th><th>쓰레기</th><th>보물</th><th>넵투늄 항목</th></tr>
<tr><td>0</td><td>84.2%</td><td>9.9%</td><td>5.0%</td><td>1.0%</td></tr>
<tr><td>3 (바다의 행운 III)</td><td>78.8%</td><td>3.8%</td><td>10.6%</td><td>6.7%</td></tr>
<tr><td>4 (+ 금 바늘)</td><td>77.1%</td><td>1.9%</td><td>12.4%</td><td>8.6%</td></tr>
<tr><td>5 (+ 행운 물약)</td><td>75.5%</td><td>0%</td><td>14.2%</td><td>10.4%</td></tr>
</table>
<p>행운 4면 넵튠의 하사품이 약 35번에 1개 나옵니다. 트인 물이 아니면 보물과 넵투늄은 0%입니다. 엔드에서는 [[Better End]]의 별도 낚시 표가 쓰입니다.</p>

<h2>물고기</h2>
<p>바이옴마다 낚이는 물고기가 다릅니다. 같은 물고기가 물속에 직접 스폰되기도 합니다.</p>
<ul>
<li><b>피라냐</b>: <b>정글 계열 바이옴</b>(Terralith 정글 포함)의 물에서만 나옵니다. 정글을 지나는 강은 "강" 바이옴이라 나오지 않습니다. 정글의 물에서는 Aquaculture 물고기의 약 2/3가 피라냐입니다. 물에 들어온 플레이어를 공격하니 조심하세요.</li>
<li>낚은 물고기는 모두 <code>forge:raw_fishes</code> 태그에 들어가서, 이 서버의 [[서버 전용 조합법|복어 증식 조합법]] 재료로 쓸 수 있습니다.</li>
</ul>

<h2>쓰레기 상자</h2>
<p>Aquaculture 쓰레기로 상자가 낚이기도 합니다. <b>상자</b>(돌·나무·잡동사니), <b>자물쇠 상자</b>(철·금 주괴, 황금 사과, 나침반 등), 드물게 <b>보물 상자</b>(철 40%, 금 30%, 다이아몬드 15%, 에메랄드 15%)가 나옵니다.</p>

<h2>추천 세팅</h2>
<ol>
<li><b>넵투늄 모으기</b>: 다이아 낚싯대 + 바다의 행운 III + 미끼 III + <b>금 바늘</b> + 미끼 아이템. 넓은 바다에서 낚습니다.</li>
<li><b>물고기 대량 수급</b>: 넵투늄 낚싯대 + 미끼 III + 피라미 + <b>이중 바늘</b>(미끼 수치 5).</li>
</ol>
`
});

Roru.page({
  title: "YUNG's Better Nether Fortresses",
  updated: "2026-12-21",
  aliases: ["네더 요새", "요새", "Better Nether Fortresses", "더 나은 네더 요새"],
  categories: ["바닐라 구조물 개편"],
  links: [{ label: "공식 페이지", url: "https://www.curseforge.com/minecraft/mc-mods/yungs-better-nether-fortresses" }],
  body: `
<p class="lead">네더 요새를 훨씬 크고 복잡한 구조물로 바꿉니다.</p>

<h2>개요</h2>
<p>이 서버 설정에서는 <b>바닐라 네더 요새가 생성되지 않고</b>(<code>Disable Vanilla Nether Fortresses = true</code>), 이 모드의 요새(<code>betterfortresses:fortress</code>)만 생성됩니다. 블레이즈, 위더 스켈레톤 같은 요새 몹은 이 요새 안에서 스폰됩니다.</p>
<p>찾을 때는 [[Explorer's Compass|탐험가 나침반]]에서 요새를 고르거나, 관리자가 <code>/locate structure betterfortresses:fortress</code>를 씁니다.</p>

<h2>불타는 광전사 스폰 <span class="badge adj">조정</span></h2>
<p>[[L_Ender's Cataclysm|Cataclysm]]의 <b>불타는 광전사(Ignited Berserker)</b>는 원래 바닐라 네더 요새 안에서만 스폰됩니다. 이 서버는 바닐라 요새가 없어서 광전사가 나오지 않았고, 그 때문에 이그니스 소환 재료를 구할 수 없었습니다.</p>
<p>그래서 데이터팩으로 <b>이 모드의 요새에서도 광전사가 스폰</b>되게 했습니다. 이미 생성된 요새에도 적용됩니다.</p>
<ol>
<li>요새 <b>안쪽</b>에서 불타는 광전사를 잡아 <b>꺼져 가는 불씨</b>를 모읍니다(한 마리당 0~2개, 약탈로 +1).</li>
<li>불씨 4개를 제작대에 2×2로 놓으면 <b>불타는 재</b>가 됩니다.</li>
<li>불타는 경기장의 <b>불의 제단</b>에 불타는 재를 바치면 이그니스가 소환됩니다.</li>
</ol>
<p>광전사는 요새 범위 안에서만 스폰되니, 요새 바깥 네더 평지에서는 기다려도 나오지 않습니다.</p>
`
});

Roru.page({
  title: "Apothic Attributes",
  updated: "2026-12-21",
  aliases: ["방어력 공식", "방어력", "보호 공식", "Attributes Lib"],
  categories: ["전투 시스템"],
  body: `
<p class="lead">능력치를 늘리고 <b>방어력·보호 계산 공식</b>을 바꾸는 모드입니다. 이 팩에서 방어구를 고를 때 꼭 알아야 합니다.</p>

<h2>방어 공식 (이 서버 설정값)</h2>
<table>
<tr><th>항목</th><th>공식</th><th>바닐라와 다른 점</th></tr>
<tr><td><b>방어력</b></td><td>받는 피해 × 10 ÷ (10 + 방어력)<br><small>피해가 20 미만일 때 기준</small></td><td><b>상한(30)이 없습니다</b>. 방어력을 올릴수록 계속 이득입니다(효율만 점점 줄어듦)</td></tr>
<tr><td><b>보호</b></td><td>보호 1점당 피해 <b>2.5%</b> 감소, 최대 <b>85%</b></td><td>바닐라는 1점당 4%, 최대 80%</td></tr>
</table>
<table>
<tr><th>방어력</th><th>받는 피해 (방어력만)</th><th>+ 보호 IV 4부위(16점, 40% 감소)</th></tr>
<tr><td>20</td><td>33%</td><td>20%</td></tr>
<tr><td>30</td><td>25%</td><td>15%</td></tr>
<tr><td>40</td><td>20%</td><td>12%</td></tr>
</table>
<p>보호 IV는 같은 부위에 화염·폭발·발사체 보호와 같이 붙지 않으니, 일반 피해에 대한 인챈트 보호는 4부위 16점이 사실상 최대입니다. 그 뒤로는 <b>방어력·체력·주문 저항</b>을 늘리는 게 남은 길입니다.</p>

<h2>마법 피해와의 관계</h2>
<ul>
<li>[[Iron's Spells 'n Spellbooks|Iron's Spells]]의 주문 피해도 <b>방어력과 보호 인챈트에 막힙니다</b>. 방어력을 무시하지 않습니다.</li>
<li>주문만 따로 줄이려면 Iron's의 <b>보호 강화 오브</b>(강화 1회당 주문 저항 +5%)를 씁니다.</li>
<li>[[Tinkers' Construct]] 갑옷의 보호 모디파이어는 Tinkers 자체 규칙(1점당 약 4%, 기본 상한 80%)으로 계산됩니다. 이 서버는 Tinkers의 <b>마법 보호</b>가 Iron's 주문도 줄이도록 조정했습니다(레벨당 약 3%). 자세한 내용은 [[서버 전용 조합법]]에 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Immersive Portals",
  updated: "2026-12-31",
  aliases: ["이머시브 포털", "포털"],
  categories: ["길찾기·이동"],
  links: [{ label: "공식 페이지", url: "https://qouteall.fun/immptl" }],
  body: `
<box type="warn"><p><b>현재 서버에서는 비활성화했습니다.</b> 모드는 들어 있지만 설정에서 포털 기능을 꺼 두었기 때문에, 네더·엔드 포털은 <b>바닐라와 똑같이</b> 동작합니다(보라색 화면 → 이동). 포털 너머가 보이지 않는 것이 정상입니다.</p></box>

<p class="lead">원래는 포털 너머의 풍경이 그대로 보이고, 화면 전환 없이 걸어서 지나갈 수 있게 하는 모드입니다.</p>

<h2>비활성화한 이유</h2>
<p>포털 너머를 보여 주려면 서버가 플레이어 근처 포털의 <b>반대편 차원 청크까지 미리 불러와야</b> 합니다. 인원이 늘어난 전용 서버에서는 메모리와 서버 부하가 커서 꺼 두었습니다.</p>

<h2>설정 (호스트·모드팩용)</h2>
<p><code>config/immersive_portals.json</code>에서 다음처럼 바꿔 두었습니다. 배포 모드팩에도 같은 설정이 들어 있습니다.</p>
<table>
<tr><th>항목</th><th>값</th><th>뜻</th></tr>
<tr><td><code>netherPortalMode</code></td><td><code>vanilla</code></td><td>네더 포털을 바닐라 방식으로</td></tr>
<tr><td><code>endPortalMode</code></td><td><code>vanilla</code></td><td>엔드 포털을 바닐라 방식으로</td></tr>
<tr><td><code>enableCrossPortalView</code></td><td><code>false</code></td><td>포털 너머 보기 끔</td></tr>
<tr><td><code>enableMirrorCreation</code></td><td><code>false</code></td><td>거울 만들기 끔</td></tr>
</table>
<p><code>netherPortalMode</code>에는 <code>disabled</code> 값도 있지만, 이건 네더 포털 자체를 막아 버리니 쓰지 않습니다.</p>
`
});

Roru.page({
  title: "spark",
  updated: "2026-12-21",
  aliases: ["스파크", "렉 측정", "성능 측정", "프로파일러", "TPS"],
  categories: ["성능·서버"],
  body: `
<p class="lead">서버가 왜 느린지 재는 성능 분석 도구입니다. 명령어는 <b>호스트(치트 허용)</b>가 씁니다.</p>

<h2>자주 쓰는 명령어</h2>
<table>
<tr><th>명령어</th><th>하는 일</th></tr>
<tr><td><code>/spark health</code></td><td>TPS, 틱 시간, CPU, 메모리, 디스크를 한 번에 요약</td></tr>
<tr><td><code>/spark tps</code></td><td>최근 5초~15분의 TPS와 틱 시간</td></tr>
<tr><td><code>/spark profiler start --timeout 120</code></td><td>2분 동안 무엇이 시간을 쓰는지 기록. 끝나면 결과 링크가 채팅에 뜹니다</td></tr>
<tr><td><code>/spark profiler start --only-ticks-over 100 --timeout 300</code></td><td>100ms를 넘는 렉 순간만 5분 동안 골라 기록</td></tr>
</table>

<h2>숫자 읽는 법</h2>
<table>
<tr><th>항목</th><th>정상</th><th>뜻</th></tr>
<tr><td>TPS</td><td>20</td><td>초당 처리한 틱 수. 20보다 낮으면 게임이 느려집니다</td></tr>
<tr><td>틱 시간(MSPT)</td><td>50ms 미만</td><td>한 틱에 걸린 시간. 50ms를 넘으면 TPS가 떨어집니다</td></tr>
</table>
<p>결과 링크(<code>spark.lucko.me/...</code>)를 열면 어떤 모드·몹이 시간을 많이 쓰는지 나무 모양으로 볼 수 있습니다. 이 서버에서는 보통 <b>몹 AI와 동물 수</b>가 가장 큰 비중을 차지합니다. 동물을 너무 많이 번식시키지 마세요.</p>
`
});

Roru.page({
  title: "e4mc",
  updated: "2026-12-31",
  aliases: ["LAN 열기"],
  categories: ["성능·서버"],
  links: [{ label: "공식 페이지", url: "https://modrinth.com/mod/e4mc" }],
  body: `
<box type="warn"><p><b>현재 사용하지 않습니다.</b> 로루월드는 이제 전용 서버(<code>mc.roruworld.kro.kr</code>)로 운영합니다. 접속 방법은 [[서버 안내]]를 보세요. 이 모드는 서버와 배포 모드팩에서 모두 뺐습니다.</p></box>

<p class="lead">호스트가 싱글플레이 세계를 <b>LAN으로 열면</b>, 다른 곳에 있는 친구도 접속할 수 있는 주소를 만들어 주는 모드입니다. 포트포워딩이 안 되던 시절 이 서버의 접속 방식이었습니다.</p>

<fold title="예전 사용법 (참고용)">
<ol>
<li>호스트가 세계에 들어가 <kbd>Esc</kbd> → <b>LAN으로 열기</b>를 누르면 채팅에 <code>….e4mc.link</code> 주소가 뜹니다.</li>
<li>친구는 <b>멀티플레이</b> → <b>직접 연결</b>에 그 주소를 넣습니다.</li>
<li>호스트가 게임을 끄면 서버도 꺼지고, 음성 채팅 포트를 넘겨주지 못해 음성 채팅이 연결되지 않았습니다.</li>
</ol>
</fold>
`
});

Roru.page({
  title: "Magnum Torch",
  updated: "2026-12-21",
  aliases: ["매그넘 횃불", "대형 횃불", "스폰 방지 횃불"],
  categories: ["게임플레이 편의"],
  links: [{ label: "공식 페이지", url: "https://github.com/Fuzss/magnumtorch" }],
  body: `
<p class="lead">넓은 범위에서 몹의 <b>자연 스폰</b>을 막는 대형 횃불입니다. 기지 주변을 안전하게 만들 때 씁니다.</p>

<h2>종류 (이 서버 설정값)</h2>
<table>
<tr><th>횃불</th><th>막는 몹</th><th>막는 스폰</th><th>범위 (가로 × 세로)</th></tr>
<tr><td><b>다이아몬드</b></td><td>적대 몹</td><td>자연, 순찰대, 구조물, 기수</td><td>64 × 32 (타원체)</td></tr>
<tr><td><b>에메랄드</b></td><td>동물</td><td>자연, 이벤트</td><td>128 × 64 (직육면체)</td></tr>
<tr><td><b>자수정</b></td><td>박쥐, 아홀로틀, 물고기 등 물 생물</td><td>자연</td><td>64 × 32 (타원체)</td></tr>
</table>
<p>제작: 금 주괴 2 + 화염구 1 + 통나무 2 + 보석 4(다이아몬드·에메랄드·자수정 조각 중 하나). 모양은 <code>금 화염구 금</code> / <code>보석 통나무 보석</code> / <code>보석 통나무 보석</code>입니다.</p>

<h2>주의</h2>
<ul>
<li><b>몬스터 스포너는 막지 않습니다.</b> 스포너를 이용한 몹 농장은 다이아몬드 횃불 근처에서도 작동합니다.</li>
<li><b>자수정 횃불 근처에서는 물고기 농장이 멈춥니다.</b> 복어·열대어 농장 범위 안에 두지 마세요.</li>
<li>에메랄드 횃불은 이벤트 스폰도 막아서, 범위 안에는 <b>떠돌이 상인</b>이 찾아오지 않을 수 있습니다.</li>
</ul>
`
});

Roru.page({
  title: "Easy Magic",
  updated: "2026-12-21",
  aliases: ["이지 매직", "마법부여대", "인챈트 다시 굴리기", "인챈트 리롤"],
  categories: ["인벤토리·조작"],
  links: [{ label: "공식 페이지", url: "https://github.com/Fuzss/easymagic" }],
  body: `
<p class="lead">마법부여대를 편하게 만듭니다. 넣어 둔 아이템이 그대로 남고, 마음에 안 드는 인챈트 선택지를 <b>다시 굴릴</b> 수 있습니다.</p>

<h2>이 서버 설정</h2>
<table>
<tr><th>기능</th><th>내용</th></tr>
<tr><td><b>아이템이 남음</b></td><td>창을 닫아도 마법부여대에 넣은 아이템과 청금석이 사라지지 않고, 마법부여대 위에 떠 있는 모습으로 보입니다</td></tr>
<tr><td><b>다시 굴리기</b></td><td>화면의 버튼으로 선택지를 새로 뽑습니다. 비용: <b>청금석 1개 + 경험치 5포인트</b>(레벨이 아니라 포인트)</td></tr>
<tr><td><b>미리 보기</b></td><td>각 선택지에 붙을 인챈트가 <b>1개</b> 보입니다</td></tr>
<tr><td><b>최대 책장</b></td><td>책장 15개면 최고 레벨(바닐라와 같음)</td></tr>
<tr><td><b>책장 인정 완화</b></td><td>횃불·카펫처럼 꽉 차지 않은 블록이 책장을 가려도 책장으로 인정됩니다</td></tr>
<tr><td><b>조각된 책장</b></td><td>마법부여대를 <b>바라보는</b> 조각된 책장은 책 3권마다 책장 1개로 인정됩니다</td></tr>
</table>
`
});
