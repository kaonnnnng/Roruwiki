Roru.page({
  title: "서버 안내",
  updated: "2026-12-14",
  aliases: ["서버", "규칙", "접속", "e4mc", "멀티"],
  body: `
<box><p>이 서버는 따로 켜 두는 서버가 아니라, <b>호스트의 싱글 세계를 e4mc로 인터넷에 공개하는 방식</b>입니다. 호스트가 게임을 켜고 세계를 열어 둔 동안에만 들어올 수 있습니다.</p></box>

<h2>접속 정보</h2>
<table>
<tr><th>버전</th><td>Minecraft 1.20.1 · Forge</td></tr>
<tr><th>접속 방식</th><td>e4mc (LAN에 공개 → 인터넷 주소 공유)</td></tr>
<tr><th>서버 주소</th><td>열 때마다 바뀝니다. 호스트가 디스코드 등으로 알려 줍니다</td></tr>
<tr><th>모드 수</th><td>186개</td></tr>
<tr><th>음성 채팅</th><td>e4mc로는 연결되지 않습니다. 디스코드를 쓰세요</td></tr>
</table>

<h2>참가하는 법</h2>
<ol>
<li><b>모드팩을 호스트와 똑같이 맞춥니다.</b> 모드 목록과 버전이 하나라도 다르면 접속이 거부됩니다.</li>
<li><b>수정된 Origins 파일을 넣습니다.</b> <code>mods</code> 폴더의 원본 <code>Origins-1.10.2+mc.1.20.x.jar</code>를 지우고 호스트가 준 수정판(<code>Origins-1.10.2mc.1.20.x.jar</code>)을 넣습니다. 두 파일을 함께 두면 안 됩니다. 원본을 쓰면 캔디 동굴의 검 웜 근처에서 튕깁니다<fn>Origins(Apoli)의 Connector 전용 코드가 생명체가 아닌 개체에서 오류를 내는 버그를 고친 파일입니다. 바꾼 곳은 한 군데뿐입니다.</fn>.</li>
<li>추천 키 설정을 쓰려면 [[키 설정]]을 참고합니다.</li>
<li>(선택) <b>소리 수정 리소스팩</b> <code>RoruWiki_CataclysmSoundFix.zip</code>을 호스트에게 받아 <code>resourcepacks</code> 폴더에 넣고 켭니다. Cataclysm 드라우그르 등의 소리가 거리와 상관없이 귀 옆에서 들리는 문제를 고칩니다. 소리는 각자 컴퓨터에서 재생되므로 사람마다 설치해야 합니다.</li>
<li>게임을 켜고 <b>멀티플레이 → 직접 연결</b>에 호스트가 알려 준 주소를 붙여 넣습니다. 주소는 <code>e4mc.link</code>로 끝납니다.</li>
</ol>

<h2>호스트가 여는 법</h2>
<ol>
<li><b>e4mc</b>(Forge 1.20.1용)를 호스트의 <code>mods</code> 폴더에만 넣습니다. 참가자는 설치하지 않아도 됩니다.</li>
<li>세계에 들어간 뒤 <kbd>Esc</kbd> → <b>LAN에 공개</b> → <b>LAN 세계 시작</b>을 누릅니다.</li>
<li>채팅창에 인터넷 주소(도메인)가 나옵니다. 누르면 복사되니 친구들에게 보냅니다.</li>
<li>게임을 끄거나 세계에서 나가면 주소도 사라집니다. 다음에 열면 새 주소가 나옵니다.</li>
</ol>
<fold title="호스트 확인 사항">
<ul>
<li><b>데이터팩</b>: 세계 폴더의 <code>datapacks</code>에 세 개가 있어야 합니다. <code>/datapack list</code>로 확인합니다.<ul><li><code>RoruWiki_Origins_Balance.zip</code>: 오리진 밸런스와 반복 함수 최적화 ([[오리진 밸런스 조정]])</li><li><code>RoruWiki_Tweaks.zip</code>: 조합법 추가·변경 ([[서버 전용 조합법]]), 탈것도 Iron's Spells 회복·보호 주문 대상</li><li><code>RoruWiki_CreateStorage.zip</code>: Iron Chests 상자를 Create 움직이는 구조물의 저장소로 인식</li></ul></li>
<li><b>Origins 설정</b>: 인스턴스 폴더의 <code>config/origins_server.json</code>(조정판). 이 두 가지는 호스트에게만 있으면 됩니다. 내용은 [[오리진 밸런스 조정]]에 있습니다.</li>
<li><b>수정된 Origins 파일</b>은 호스트도 똑같이 넣어야 합니다.</li>
<li>호스트 컴퓨터가 게임과 서버를 같이 돌립니다. 메모리는 <b>10GB 안팎</b>을 권장합니다. 32GB 컴퓨터에서 16GB를 줬을 때 오히려 컴퓨터 전체 메모리가 바닥나 접속이 끊긴 적이 있습니다.</li>
</ul>
</fold>

<h2>문제 해결</h2>
<table>
<tr><th>증상</th><th>확인할 것</th></tr>
<tr><td>접속하자마자 모드가 맞지 않는다고 나옴</td><td>화면에 나온 모드를 호스트와 같은 버전으로 맞춥니다</td></tr>
<tr><td>주소로 접속이 안 됨</td><td>호스트가 아직 세계를 열어 두었는지, 주소를 새로 받았는지 확인합니다</td></tr>
<tr><td>게임이 튕김</td><td>인스턴스 폴더의 <code>crash-reports</code>에 생긴 파일을 호스트에게 보냅니다</td></tr>
<tr><td>음성 채팅이 안 됨</td><td>e4mc에서는 원래 안 됩니다. 디스코드를 쓰세요</td></tr>
</table>

<h2>팀과 영역</h2>
<p><b>아군 공격 막기</b>는 [[Parties]], <b>땅과 상자 보호</b>는 [[Open Parties and Claims]]로 합니다. 두 모드의 파티는 따로 만들어야 합니다. 키 배치는 [[키 설정]]을 보세요.</p>

<h2>서버 규칙</h2>
<ol>
<li>(작성 예정)</li>
</ol>
`
});
