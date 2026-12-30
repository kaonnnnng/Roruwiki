Roru.page({
  title: "서버 안내",
  updated: "2026-12-31",
  aliases: ["서버", "규칙", "접속", "접속법", "서버 주소", "멀티", "e4mc"],
  body: `
<box><p>서버 주소: <b><code>mc.roruworld.kro.kr</code></b></p>
<p>로루월드는 <b>전용 서버</b>로 운영합니다. 호스트가 게임을 켜 두지 않아도 서버가 열려 있는 동안 언제든 들어올 수 있습니다.</p></box>

<h2>접속 정보</h2>
<table>
<tr><th>서버 주소</th><td><code>mc.roruworld.kro.kr</code></td></tr>
<tr><th>버전</th><td>Minecraft 1.20.1 · Forge 47.4.29</td></tr>
<tr><th>모드팩</th><td><b>전체</b>(셰이더·미니맵·편의 모드 포함) 또는 <b>컴팩트</b>(접속·플레이에 필요한 모드만) 중 하나</td></tr>
<tr><th>입장</th><td>화이트리스트. 처음 들어오기 전에 마인크래프트 닉네임을 호스트에게 알려 주세요</td></tr>
<tr><th>음성 채팅</th><td>Simple Voice Chat. 게임 안에서 <kbd>V</kbd>로 설정 ([[Simple Voice Chat]])</td></tr>
</table>

<h2>접속법</h2>
<ol>
<li><b>Forge 설치 파일을 받습니다.</b> <a href="https://files.minecraftforge.net/net/minecraftforge/forge/index_1.20.1.html" target="_blank" rel="noopener">Forge 1.20.1 다운로드 페이지</a>에서 <b>47.4.29</b> 버전의 Installer를 받습니다. 받은 파일을 아래에서는 <b>포지 파일</b>이라고 부릅니다.</li>
<li><b>Forge를 설치합니다.</b> 포지 파일이 있는 폴더(보통 <code>다운로드</code>)에서 명령 프롬프트(cmd)나 터미널을 열고 아래를 입력합니다. 창이 뜨면 <b>Install client</b>를 고르고 확인을 누릅니다.
<pre><code>java -jar forge-1.20.1-47.4.29-installer.jar</code></pre>
<fold title="java를 찾을 수 없다고 나올 때">
<p>컴퓨터에 Java가 없어서 그렇습니다. <a href="https://adoptium.net/temurin/releases/?version=17" target="_blank" rel="noopener">Temurin 17</a>(Java 17)을 설치한 뒤 cmd를 새로 열고 다시 입력하세요.</p>
<p>폴더 빈 곳에서 <kbd>Shift</kbd>+우클릭 → <b>여기에 PowerShell 창 열기</b>(또는 <b>터미널에서 열기</b>)를 누르면 그 폴더에서 바로 열립니다.</p>
</fold></li>
<li><b>모드팩을 넣습니다.</b> 호스트가 공유한 모드팩 zip(전체 또는 컴팩트)을 풀어서 아래처럼 넣습니다.
<ul>
<li>zip 안의 <code>mods</code> 폴더 → <code>C:\\Users\\(사용자 이름)\\AppData\\Roaming\\.minecraft\\mods</code></li>
<li>zip 안의 <code>config</code> 폴더 → <code>C:\\Users\\(사용자 이름)\\AppData\\Roaming\\.minecraft\\config</code> (덮어쓰기)</li>
</ul>
<code>mods</code> 폴더 안에 <code>mods</code> 폴더가 또 생기면 안 됩니다. jar 파일들이 <code>.minecraft\\mods</code> 바로 아래에 있어야 합니다. 예전 모드가 남아 있으면 먼저 비우세요.
<fold title=".minecraft 폴더 쉽게 여는 법">
<p><kbd>Win</kbd>+<kbd>R</kbd>을 누르고 <code>%appdata%\\.minecraft</code>를 입력하면 바로 열립니다.</p>
</fold></li>
<li><b>램을 늘립니다.</b> 마인크래프트 런처 → <b>설치 설정</b> → Forge 항목의 <b>…</b> → <b>편집</b> → <b>추가 옵션</b> → <b>JVM 인수</b> 맨 앞의 <code>-Xmx2G</code>를 <code>-Xmx8G</code>로 바꿉니다. <b>6~8GB</b>가 적당합니다. 컴퓨터 전체 메모리가 16GB라면 6GB를 권장합니다.</li>
<li><b>접속합니다.</b> 런처에서 <b>Forge</b>로 게임을 켜고 <b>멀티플레이 → 서버 추가</b>에 <code>mc.roruworld.kro.kr</code>를 넣습니다.</li>
</ol>
<p>추천 키 설정은 [[키 설정]]을 참고하세요.</p>

<fold title="(선택) 소리 수정 리소스팩">
<p><code>RoruWiki_CataclysmSoundFix.zip</code>을 호스트에게 받아 <code>.minecraft\\resourcepacks</code> 폴더에 넣고 게임에서 켭니다. Cataclysm 드라우그르 등의 소리가 거리와 상관없이 귀 옆에서 들리는 문제를 고칩니다. 소리는 각자 컴퓨터에서 재생되므로 사람마다 설치해야 합니다.</p>
</fold>

<h2>문제 해결</h2>
<table>
<tr><th>증상</th><th>확인할 것</th></tr>
<tr><td>접속하자마자 모드가 맞지 않는다고 나옴</td><td>화면에 나온 모드를 확인합니다. 예전 모드가 <code>mods</code> 폴더에 남아 있지 않은지, 모드팩을 최신본으로 받았는지 확인하세요</td></tr>
<tr><td>화이트리스트에 없다고 나옴</td><td>호스트에게 닉네임을 알려 등록을 요청하세요</td></tr>
<tr><td>서버에 연결할 수 없음</td><td>주소 철자를 확인하고, 서버가 열려 있는지 호스트에게 물어보세요</td></tr>
<tr><td>게임이 켜지다가 꺼짐 / 튕김</td><td>램을 6GB 이상 줬는지 확인합니다. 그래도 튕기면 <code>.minecraft\\crash-reports</code>에 생긴 파일을 호스트에게 보냅니다</td></tr>
<tr><td>음성 채팅 아이콘에 줄이 그어져 있음</td><td>음성 서버에 연결되지 않은 상태입니다. 호스트에게 알려 주세요</td></tr>
</table>

<h2>팀과 영역</h2>
<p><b>아군 공격 막기</b>는 [[Parties]], <b>땅과 상자 보호</b>는 [[Open Parties and Claims]]로 합니다. 두 모드의 파티는 따로 만들어야 합니다. 서로 모르는 사람도 함께 지내는 서버이니, 집을 지으면 먼저 영역을 설정해 두세요. 키 배치는 [[키 설정]]을 보세요.</p>

<h2>서버 규칙</h2>
<ol>
<li>(작성 예정)</li>
</ol>

<fold title="서버 운영 정보 (호스트용)">
<ul>
<li><b>데이터팩</b>: 세계 폴더의 <code>datapacks</code>에 세 개가 있어야 합니다. 콘솔에서 <code>datapack list</code>로 확인합니다.<ul><li><code>RoruWiki_Origins_Balance.zip</code>: 오리진 밸런스, 보스 발광 등 ([[오리진 밸런스 조정]])</li><li><code>RoruWiki_Tweaks.zip</code>: 조합법 추가·변경 ([[서버 전용 조합법]]), 탈것도 Iron's Spells 회복·보호 주문 대상, 첫 접속 시 종족 구슬 1개 지급</li><li><code>RoruWiki_CreateStorage.zip</code>: Iron Chests 상자를 Create 움직이는 구조물의 저장소로 인식</li></ul></li>
<li><b>Origins 설정</b>: 서버의 <code>config/origins_server.json</code>(조정판). 내용은 [[오리진 밸런스 조정]]에 있습니다.</li>
<li><b>수정된 Origins 파일</b>(<code>Origins-1.10.2mc.1.20.x.jar</code>)은 서버와 모드팩 모두에 들어 있습니다. 공식판을 쓰면 캔디 동굴의 검 웜 근처에서 튕깁니다<fn>Origins(Apoli)의 Connector 전용 코드가 생명체가 아닌 개체에서 오류를 내는 버그를 고친 파일입니다. 바꾼 곳은 한 군데뿐입니다.</fn>.</li>
<li><b>Immersive Portals</b>는 서버 부하를 줄이려고 설정에서 바닐라 포털 방식으로 바꿨습니다. 포털 너머가 보이지 않는 것이 정상입니다.</li>
<li>포트: 게임 25565/TCP, 음성 채팅 24454/UDP</li>
</ul>
</fold>
`
});
