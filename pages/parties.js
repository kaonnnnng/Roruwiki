Roru.page({
  title: "Parties",
  updated: "2026-12-14",
  aliases: ["파티", "파티 모드", "아군 공격", "프렌들리 파이어", "팀"],
  categories: ["영역·협동"],
  links: [{ label: "CurseForge", url: "https://www.curseforge.com/minecraft/mc-mods/parties" }],
  body: `
<p class="lead">파티를 만들어 파티원끼리 <b>아군 공격을 막고</b>, 파티원의 체력과 위치를 화면에 보여 주는 모드입니다.</p>

<h2>개요</h2>
<p>이 서버의 <b>아군 공격 방지</b>는 이 모드로 합니다. 파티장이 아군 공격을 끄면 파티원끼리는 근접 공격, 화살, 마법이 서로 맞지 않습니다. 펫, 소환수, 탈것, 번개 같은 간접 피해도 주인을 따져서 막아 줍니다. [[Iron's Spells 'n Spellbooks|Iron's Spells]]의 주문과 소환수도 지원합니다.</p>
<p>땅과 상자 보호는 여전히 [[Open Parties and Claims]]가 맡습니다. 두 모드의 파티는 <b>따로</b> 만들어야 합니다.</p>

<h2>파티 명령어</h2>
<table>
<tr><th>명령어</th><th>하는 일</th></tr>
<tr><td><code>/parties invite 닉네임</code></td><td>초대 (60초 안에 수락해야 함)</td></tr>
<tr><td><code>/parties accept</code> / <code>decline</code></td><td>초대 수락 / 거절. 채팅창의 링크를 눌러도 됩니다</td></tr>
<tr><td><code>/parties friendlyfire off</code></td><td><b>아군 공격 끄기</b> (파티장만). <code>on</code>으로 다시 켜고, 값 없이 쓰면 켜고 끄기를 번갈아 합니다</td></tr>
<tr><td><code>/parties leave</code></td><td>파티 나가기</td></tr>
<tr><td><code>/parties kick 닉네임</code></td><td>내보내기 (파티장만)</td></tr>
<tr><td><code>/parties promote 닉네임</code></td><td>파티장 넘기기</td></tr>
<tr><td><code>/parties disband</code></td><td>파티 해산 (파티장만)</td></tr>
<tr><td><code>/parties help</code></td><td>게임 안 설명서 열기 (영어)</td></tr>
</table>
<p>파티는 최대 <b>5명</b>입니다. 64칸 안에 있는 파티원끼리는 <b>경험치를 나눠 받습니다</b>.</p>

<h2>화면 표시 (HUD)</h2>
<p>왼쪽 위에 <b>내 정보 창</b>, 그 아래에 <b>파티원 목록</b>이 나옵니다. 파티원의 위치는 벽 너머로도 머리 아이콘과 거리로 표시됩니다.</p>
<table>
<tr><th>키 (기본값)</th><th>하는 일</th></tr>
<tr><td><kbd>Alt</kbd></td><td>마우스 커서를 꺼내고 Parties 메뉴를 표시</td></tr>
<tr><td><kbd>Home</kbd></td><td>위치 조정 모드 열기</td></tr>
<tr><td><kbd>F7</kbd></td><td>파티원 위치 표시 켜기/끄기</td></tr>
</table>

<h3>창 위치 옮기기</h3>
<box><p><b>몬스터 체력바와 겹칠 때</b> 이렇게 옮기세요.</p>
<ol>
<li><kbd>Alt</kbd>를 눌러 마우스 커서를 꺼냅니다.</li>
<li>핫바 왼쪽에 생긴 <b>깃발 버튼</b>을 누릅니다.</li>
<li><b>Edit Frame Display</b>를 누르면 내 정보 창과 파티원 목록을 끌어서 옮기거나 크기를 바꿀 수 있습니다.</li>
</ol></box>
<p>왼쪽 위의 몬스터 체력바는 [[Retro Damage Indicators]]입니다. 두 창이 기본 위치에서 겹치므로, 파티 창을 체력바 아래나 다른 곳으로 옮기면 됩니다.</p>

<h3>내 정보 창 끄기</h3>
<p><code>config\\parties\\ui-client.toml</code>의 <code>playerFrameRenderMode</code>로 정합니다. 각자 컴퓨터의 설정이라 본인 화면에만 적용됩니다.</p>
<table>
<tr><th>값</th><th>동작</th></tr>
<tr><td><code>"ON"</code> (기본)</td><td>항상 표시</td></tr>
<tr><td><code>"PARTY"</code></td><td>파티에 들어가 있을 때만 표시</td></tr>
<tr><td><code>"OFF"</code></td><td>끄기</td></tr>
</table>
<p>같은 파일의 <code>partyTrackingType</code>을 <code>"SHIFT"</code>로 바꾸면, 벽 너머 파티원 표시가 평소엔 반투명하고 <kbd>Shift</kbd>를 누를 때만 선명해집니다.</p>

<h2>주의할 점</h2>
<ul>
<li>파티를 만들었다고 아군 공격이 바로 꺼지는지는 확인되지 않았습니다. 파티를 만든 뒤 파티장이 <code>/parties friendlyfire off</code>를 한 번 실행하세요.</li>
<li>Origins++의 일부 오리진은 플레이어를 바닐라 팀에 자동으로 넣습니다. Parties는 바닐라 팀을 건드리지 않으므로 이 오리진들과 충돌하지 않습니다.</li>
</ul>
`
});
