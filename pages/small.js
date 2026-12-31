/* 이 파일은 scratchpad/owiki/gen_small.py 로 생성했습니다. */
Roru.page({
 "title": "키 설정",
 "updated": "2026-12-14",
 "aliases": [
  "키",
  "키바인드",
  "조작",
  "단축키",
  "키 배치"
 ],
 "categories": [
  "편의·UI"
 ],
 "body": "<box><p>이 서버의 <b>추천 키 설정</b>입니다. 손이 쉽게 닿는 키는 오리진·마법 같은 전투 능력에 쓰고, 자주 안 쓰는 창은 <kbd>[</kbd> <kbd>]</kbd> <kbd>\\</kbd> 같은 키로 옮겼습니다. 이동·웅크리기 같은 기본 키는 건드리지 않습니다.</p></box>\n<h2>추천 키</h2>\n<table><tr><th>기능</th><th>키</th></tr><tr><td>기본 능력 (오리진)</td><td><kbd>마우스 4</kbd></td></tr><tr><td>보조 능력 (오리진)</td><td><kbd>마우스 5</kbd></td></tr><tr><td>종족 보기 (오리진)</td><td><kbd>\\</kbd></td></tr><tr><td>주문 시전 (Iron's Spells)</td><td><kbd>G</kbd></td></tr><tr><td>주문 휠 (Iron's Spells)</td><td><kbd>R</kbd></td></tr><tr><td>구르기 (Combat Roll)</td><td><kbd>V</kbd></td></tr><tr><td>하차 (Immersive Aircraft)</td><td><kbd>`(~)</kbd></td></tr><tr><td>부스트 (Immersive Aircraft)</td><td><kbd>B</kbd></td></tr><tr><td>가방 열기 (Traveler's Backpack)</td><td><kbd>Tab</kbd></td></tr><tr><td>플레이어 목록 (바닐라)</td><td><kbd>]</kbd></td></tr><tr><td>음성 채팅 창 (Simple Voice Chat)</td><td><kbd>[</kbd></td></tr><tr><td>영역 메뉴 (Open Parties and Claims)</td><td><kbd>;</kbd></td></tr><tr><td>커서·메뉴 꺼내기 ([[Parties]])</td><td><kbd>Alt</kbd> (기본값)</td></tr><tr><td>HUD 위치 조정 ([[Parties]])</td><td><kbd>Home</kbd> (기본값)</td></tr><tr><td>파티원 위치 표시 ([[Parties]])</td><td><kbd>F7</kbd> (기본값)</td></tr></table>\n<p><b>왼쪽 <kbd>Alt</kbd>는 여러 모드가 함께 씁니다</b>: Parties 메뉴, Shoulder Surfing 자유 시점, Create 도구 메뉴, Iron's Spells 주문 바 보조 키(<kbd>Alt</kbd>+휠). 주문 바를 <kbd>Alt</kbd>+휠로 넘길 때 커서가 튀어나와 불편하면 Parties의 「Show Cursor & Menu」 키를 다른 키로 바꾸세요.</p>\n<p><b>지정 해제한 키</b>: 음성 채팅 그룹 창, JourneyMap 개체 이름·미니맵 프리셋·종류, 장신구(Curios) 창, 셰이더 다시 불러오기·켜고 끄기, Structure Gel 건축 도구 창, TreeChop 설정 창. 다른 키와 겹쳐서 비워 두었습니다. 필요하면 직접 지정하세요.</p>\n<h2>한 번에 적용하기</h2>\n<ol>\n<li>마인크래프트를 <b>완전히 끕니다</b>.</li>\n<li><code>.minecraft</code> 폴더의 <code>options.txt</code>를 메모장으로 엽니다. <kbd>Win</kbd>+<kbd>R</kbd>을 누르고 <code>%appdata%\\.minecraft</code>를 입력하면 폴더가 바로 열립니다.</li>\n<li>아래 상자의 <b>복사</b>를 눌러 내용을 파일 <b>맨 아래</b>에 붙여 넣고 저장합니다. 같은 이름의 줄이 위에 있어도 아래 줄이 적용됩니다.</li>\n<li>게임을 켜고 <b>조작</b> 설정에서 빨간색(겹침) 표시가 없는지 확인합니다. [[Controlling]] 덕분에 겹치는 키만 모아 볼 수 있습니다.</li>\n</ol>\n<div class=\"copybox\"><button type=\"button\" class=\"btn copy-btn\">복사</button><pre>key_key.origins.primary_active:key.mouse.4\nkey_key.origins.secondary_active:key.mouse.5\nkey_key.irons_spellbooks.spellbook_cast:key.keyboard.g\nkey_keybinds.combatroll.roll:key.keyboard.v\nkey_key.irons_spellbooks.spell_wheel:key.keyboard.r\nkey_key.immersive_aircraft.dismount:key.keyboard.grave.accent\nkey_key.immersive_aircraft.boost:key.keyboard.b\nkey_key.origins.view_origin:key.keyboard.backslash\nkey_key.voice_chat:key.keyboard.left.bracket\nkey_key.travelersbackpack.inventory:key.keyboard.tab\nkey_key.voice_chat_group:key.keyboard.unknown\nkey_key.playerlist:key.keyboard.right.bracket\nkey_key.journeymap.hold_entity_names:key.keyboard.unknown\nkey_key.curios.open.desc:key.keyboard.unknown\nkey_key.journeymap.toggle_entity_names:key.keyboard.unknown\nkey_key.journeymap.minimap_preset:key.keyboard.unknown\nkey_key.journeymap.minimap_type:key.keyboard.unknown\nkey_iris.keybind.reload:key.keyboard.unknown\nkey_key.structure_gel.open_building_tool_gui:key.keyboard.unknown\nkey_iris.keybind.toggleShaders:key.keyboard.unknown\nkey_treechop.key.open_settings_overlay:key.keyboard.unknown\nkey_gui.xaero_pac_key_open_menu:key.keyboard.semicolon</pre></div>\n<h2>알아두면 좋은 기본 키</h2>\n<p>추천 설정에서 바꾸지 않은, 자주 쓰는 모드 키입니다.</p>\n<table><tr><th>상황</th><th>키</th><th>하는 일</th></tr><tr><td>인벤토리 화면</td><td><kbd>R</kbd> / <kbd>U</kbd> / <kbd>A</kbd></td><td>제작법 / 쓰임새 / 즐겨찾기 ([[Just Enough Items|JEI]])</td></tr><tr><td>지도</td><td><kbd>J</kbd> / <kbd>Ctrl</kbd> + <kbd>J</kbd></td><td>큰 지도 / 미니맵 켜고 끄기 ([[Journeymap]])</td></tr><tr><td>지도</td><td><kbd>'</kbd>, 큰 지도에서 <kbd>B</kbd></td><td>웨이포인트 만들기 ([[Journeymap]])</td></tr><tr><td>사망</td><td><kbd>U</kbd></td><td>사망 기록 ([[Corpse]])</td></tr><tr><td>시점</td><td><kbd>U</kbd> / <kbd>왼쪽 Alt</kbd></td><td>어깨 바꾸기 / 자유 시점 ([[Shoulder Surfing Reloaded]])</td></tr><tr><td>들기</td><td><kbd>Shift</kbd> + <kbd>우클릭</kbd></td><td>상자·동물 들기 ([[Carry On]])</td></tr><tr><td>정보</td><td><kbd>Shift</kbd></td><td>바라보는 대상 자세히 ([[Jade]])</td></tr><tr><td>제작</td><td><kbd>K</kbd></td><td>압축 ([[Crafting Tweaks]])</td></tr><tr><td>거래</td><td><kbd>C</kbd></td><td>거래 목록 새로고침 ([[Trade Cycling]])</td></tr><tr><td>총</td><td><kbd>R</kbd> / <kbd>U</kbd></td><td>장전 / 탄 빼기 ([[Vanilla Animated Guns]])</td></tr><tr><td>저장</td><td><kbd>Delete</kbd></td><td>저장 터미널 열기 ([[Tom's Simple Storage]])</td></tr><tr><td>셰이더</td><td><kbd>O</kbd></td><td>셰이더 팩 고르기 ([[Oculus]])</td></tr><tr><td>에테르</td><td><kbd>I</kbd></td><td>에테르 장신구 창 ([[The Aether]])</td></tr></table>\n<h2>겹칠 수 있는 키</h2>\n<box type=\"warn\"><p>아래 키는 여러 기능에 같이 배정되어 있습니다. 특정 장비를 입었을 때만 작동하는 능력이 많아서 늘 문제가 되지는 않지만, 해당 장비를 쓰면 한 키로 두 가지가 동시에 나갈 수 있습니다. <b>장비 능력 키 배치는 아직 정리 중</b>입니다.</p></box>\n<table><tr><th>키</th><th>같이 배정된 기능</th></tr><tr><td><kbd>V</kbd></td><td>구르기, 화살통(Supplementaries), 에테르 투명화 토글, Cataclysm 장화 능력</td></tr><tr><td><kbd>R</kbd></td><td>주문 휠, Quark 블록 변형 선택, 총 장전, Legendary Monsters 능력 2개</td></tr><tr><td><kbd>Z</kbd></td><td>JourneyMap 웨이포인트 표시, Quark 핫바 바꾸기, Traveler's Backpack 도구 전환, T.O 능력 1</td></tr><tr><td><kbd>X</kbd></td><td>Cataclysm 능력, Legendary Monsters 장화 능력, T.O 능력 2, 툴바 불러오기(Origins++ 능력)</td></tr><tr><td><kbd>C</kbd></td><td>Cataclysm 투구 능력, Legendary Monsters 투구 능력, T.O 능력 3, 툴바 저장(Origins++ 능력)</td></tr><tr><td><kbd>B</kbd></td><td>항공기 부스트, T.O 능력 4</td></tr><tr><td><kbd>U</kbd></td><td>사망 기록(Corpse), 어깨 바꾸기(Shoulder Surfing), 탄 빼기(총)</td></tr><tr><td><kbd>마우스 4</kbd></td><td>오리진 기본 능력, Quark 뒤로 가기(화면 안에서만)</td></tr></table>\n<p>인벤토리·지도 같은 <b>화면 안에서만</b> 쓰는 키(JEI의 <kbd>R</kbd>, 거래 새로고침 <kbd>C</kbd> 등)는 게임 플레이 중인 키와 겹쳐도 문제없습니다.</p>"
});
Roru.page({
 "title": "Simple Voice Chat",
 "updated": "2026-12-31",
 "aliases": [
  "음성 채팅",
  "보이스챗",
  "SVC"
 ],
 "categories": [
  "소통"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://modrepo.de/minecraft/voicechat/overview"
  }
 ],
 "body": "<p class=\"lead\">가까이 있는 플레이어끼리 목소리로 대화합니다.</p>\n<h2>개요</h2>\n<p>게임 안 거리에 따라 소리가 커지고 작아지는 <b>근거리 음성 채팅</b>입니다. 멀리 있는 사람과는 <b>그룹</b>을 만들어 거리와 상관없이 대화할 수 있습니다.</p>\n<box><p>음성 채팅 창 키는 모드 기본값이 <kbd>V</kbd>이고, [[키 설정|추천 키 설정]]을 쓰면 <kbd>[</kbd>입니다. 아래 표는 추천 키 설정 기준입니다.</p></box>\n<h2>사용법</h2>\n<ul>\n<li>처음 접속하면 <kbd>[</kbd>(기본 키 <kbd>V</kbd>)로 음성 채팅 창을 열어 마이크와 스피커 장치를 고릅니다.</li>\n<li><b>말하는 방식</b>은 \"음성 감지\"(말하면 자동 전송)와 \"푸시투토크\"(키를 누를 때만 전송) 중에서 고릅니다. 추천 키 설정에는 푸시투토크 키가 지정돼 있지 않으니, 쓰려면 조작 설정에서 직접 지정하세요.</li>\n<li>그룹은 음성 채팅 창에서 만들고 들어갑니다(그룹 창 키는 지정하지 않았습니다).</li>\n</ul>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>[</kbd></td><td>음성 채팅 창 (설정·그룹)</td></tr><tr><td><kbd>M</kbd></td><td>내 마이크 음소거</td></tr><tr><td><kbd>N</kbd></td><td>음성 채팅 전체 끄기</td></tr><tr><td><kbd>H</kbd></td><td>머리 위 아이콘 숨기기</td></tr></table>\n<p>[[Voice Physics]]가 함께 들어 있어서, 동굴이나 벽 너머에서는 소리가 울리거나 먹먹하게 들립니다.</p>"
});
Roru.page({
 "title": "Voice Physics",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "소통"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://github.com/Shamanalle/voice-physics"
  }
 ],
 "body": "<p class=\"lead\">음성 채팅 소리에 주변 지형의 울림과 막힘을 입힙니다.</p>\n<h2>개요</h2>\n<p>[[Simple Voice Chat]]의 소리가 주변 환경에 따라 달라지게 합니다. 동굴에서는 울리고, 벽 너머나 물속에서는 먹먹하게 들립니다. 따로 조작할 것은 없습니다.</p>"
});
Roru.page({
 "title": "What Are They Up To",
 "updated": "2026-11-27",
 "aliases": [
  "WATUT"
 ],
 "categories": [
  "소통"
 ],
 "links": [],
 "body": "<p class=\"lead\">다른 플레이어가 지금 무엇을 하는지 머리 위에 보여 줍니다.</p>\n<h2>개요</h2>\n<p>다른 플레이어가 채팅을 입력하거나 인벤토리·제작 화면을 열고 있으면, 그 모습이 머리 위 표시와 동작으로 보입니다. 같이 다닐 때 \"지금 바쁜지\" 알 수 있습니다. 따로 조작할 것은 없습니다.</p>"
});
Roru.page({
 "title": "Lootr",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "영역·협동"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://minecraft.curseforge.com/projects/lootr"
  }
 ],
 "body": "<p class=\"lead\">구조물 상자의 전리품이 플레이어마다 따로 나옵니다.</p>\n<h2>개요</h2>\n<p>던전이나 마을의 상자를 <b>먼저 연 사람이 독차지하지 않습니다</b>. 같은 상자라도 플레이어마다 자기 몫의 전리품이 따로 들어 있습니다. 이런 상자는 겉모습이 조금 달라서 구분할 수 있습니다.</p>\n<h2>참고</h2>\n<ul>\n<li>친구가 이미 털어 간 상자도 내가 열면 내 몫이 나옵니다. 던전을 같이 돌아도 손해가 없습니다.</li>\n<li>Lootr 상자는 실수로 부서지지 않게 보호되어 있어서, 부수려면 웅크린 채로 부숴야 합니다(서버 설정에 따라 다를 수 있음).</li>\n</ul>"
});
Roru.page({
 "title": "Open Parties and Claims",
 "updated": "2026-12-14",
 "aliases": [
  "팀",
  "파티",
  "영역",
  "영역 보호",
  "클레임",
  "OPAC",
  "팀과 영역 보호"
 ],
 "categories": [
  "영역·협동"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/open-parties-and-claims"
  }
 ],
 "body": "<p class=\"lead\">파티(팀)를 만들고 땅을 영역으로 잡아 보호합니다.</p>\n<h2>개요</h2>\n<p>이 서버의 <b>팀 기능</b>입니다. 파티를 만들어 친구를 초대하고, 청크 단위로 땅을 영역(클레임)으로 잡으면 파티 밖 사람은 그 안에서 블록을 부수거나 상자를 열 수 없습니다. 영역은 파티 단위로 공유됩니다.</p>\n<h2>파티</h2>\n<table><tr><th>할 일</th><th>명령어</th></tr>\n<tr><td>파티 만들기</td><td><code>/openpac-parties create</code></td></tr>\n<tr><td>친구 초대</td><td><code>/openpac-parties invite 닉네임</code></td></tr>\n<tr><td>초대 수락</td><td>채팅창의 <b>[ACCEPT]</b>를 누름</td></tr>\n<tr><td>파티 나가기</td><td><code>/openpac-parties leave</code></td></tr>\n<tr><td>다른 파티와 동맹</td><td><code>/openpac-parties ally add 상대파티장닉네임</code></td></tr>\n<tr><td>파티 정보</td><td><code>/openpac-parties about</code></td></tr></table>\n<p><code>/openpac-</code>까지 입력하고 <kbd>Tab</kbd>을 누르면 나머지가 자동완성됩니다. 문법이 위와 다르면 자동완성을 따르세요. 관리자 권한은 필요 없습니다.</p>\n<h2>영역(클레임)</h2>\n<ul>\n<li><code>/openpac-claims claim</code>: 지금 서 있는 청크를 내 영역으로</li>\n<li><code>/openpac-claims unclaim</code>: 지금 서 있는 청크의 영역 해제</li>\n<li><kbd>;</kbd>(추천 키. 기본값은 <kbd>'</kbd>)로 메뉴를 열면 <b>내 영역에서 파티원·동맹·외부인이 무엇을 할 수 있는지</b>(블록, 상자, 동물, 아이템 줍기 등)를 정할 수 있습니다.</li>\n<li>OPAC의 지도 클레임 기능은 Xaero 지도 전용이라, JourneyMap을 쓰는 이 팩에서는 명령어로 한 청크씩 잡습니다.</li>\n</ul>\n<h2>아군 공격 막기</h2>\n<box><p><b>아군 공격은 [[Parties]] 모드로 막습니다.</b> Parties로 파티를 따로 만들고, 파티장이 <code>/parties friendlyfire off</code>를 실행하세요. 근접 공격, 화살, 마법, 소환수 피해가 파티원에게 들어가지 않습니다.</p></box>\n<p>OPAC 파티는 <b>땅과 상자 보호</b>용입니다. OPAC의 「Players By Players」 보호는 영역으로 잡은 청크 안에서만 작동합니다.</p>\n<box type=\"danger\"><p><b>바닐라 <code>/team</code>으로 팀을 새로 만들지 마세요.</b> Origins++의 오리진 17종이 \"몹과 한편 되기\" 능력을 바닐라 팀으로 구현해서, 1초마다 플레이어를 자기 오리진 팀에 다시 넣습니다. <code>/team</code>으로 다른 팀에 넣으면 이 오리진들의 능력이 깨지거나 팀이 계속 풀립니다.</p>\n<p>해당 오리진: 블레이지안, 무리어미, 칼라미투스 로그, 어둠 마법사, 데스원, 환술사, 빛의 마법사, 달의 길, 쥐(Mouse), 파괴수, 류, 보이드본, 잉크의 마녀, 위더 여우, 위더 스켈레티안, 마법사, 제로 아이자와</p></box>"
});
Roru.page({
 "title": "Bountiful",
 "updated": "2026-11-27",
 "aliases": [
  "의뢰",
  "바운티"
 ],
 "categories": [
  "의뢰·거래"
 ],
 "links": [],
 "body": "<p class=\"lead\">마을 게시판에서 의뢰를 받아 보상을 얻습니다.</p>\n<h2>개요</h2>\n<p>마을에 <b>의뢰 게시판</b>이 생깁니다. 게시판의 의뢰서를 가져가서 적힌 아이템을 모아 오거나 몹을 처치한 뒤 게시판에서 완료하면 보상을 받습니다. 의뢰는 시간이 지나면 바뀌고, 게시판은 직접 만들어 기지에 둘 수도 있습니다.</p>\n<p>무엇을 모을지 정하기 어려울 때 목표를 잡아 주는 용도로 좋습니다.</p>"
});
Roru.page({
 "title": "Trade Cycling",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "의뢰·거래"
 ],
 "links": [],
 "body": "<p class=\"lead\">주민의 거래 목록을 새로 뽑을 수 있습니다.</p>\n<h2>개요</h2>\n<p>주민 거래 화면에서 <b>아직 한 번도 거래하지 않은</b> 주민의 거래 목록을 새로 뽑습니다. 원하는 인챈트 책이 나올 때까지 작업대를 부쉈다 놓을 필요가 없습니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>C</kbd></td><td>거래 화면에서 거래 목록 새로고침 (화면의 버튼도 가능)</td></tr></table>"
});
Roru.page({
 "title": "AppleSkin",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://github.com/squeek502/AppleSkin"
  }
 ],
 "body": "<p class=\"lead\">음식의 포만감과 포화를 미리 보여 줍니다.</p>\n<h2>개요</h2><p>음식에 마우스를 올리면 배고픔·포화가 얼마나 차는지 보이고, 들고 있으면 허기 바에 미리 표시됩니다. 오리진마다 먹을 수 있는 음식이 달라서 특히 유용합니다.</p>"
});
Roru.page({
 "title": "Better Advancements",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/better-advancements"
  }
 ],
 "body": "<p class=\"lead\">발전 과제 화면을 크고 보기 좋게 바꿉니다.</p>\n<h2>개요</h2><p>발전 과제(<kbd>L</kbd>) 화면을 넓게 쓰고, 끌어서 둘러볼 수 있게 합니다. 모드가 많아 발전 과제가 늘어난 이 팩에서 보기 편합니다.</p>"
});
Roru.page({
 "title": "Enchantment Descriptions",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/enchantment-descriptions"
  }
 ],
 "body": "<p class=\"lead\">인챈트가 무슨 효과인지 툴팁에 설명을 붙입니다.</p>\n<h2>개요</h2><p>인챈트된 책이나 장비에 마우스를 올리면 각 인챈트의 설명이 나옵니다. 모드 인챈트가 많아서 처음 보는 인챈트를 확인할 때 씁니다.</p>"
});
Roru.page({
 "title": "Jade",
 "updated": "2026-11-27",
 "aliases": [
  "Waila"
 ],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://minecraft.curseforge.com/projects/jade"
  }
 ],
 "body": "<p class=\"lead\">바라보는 블록과 몹의 정보를 화면 위에 띄웁니다.</p>\n<h2>개요</h2><p>바라보는 블록·몹의 이름, 어떤 모드 것인지, 체력, 작물 성장도 같은 정보를 화면 위쪽에 보여 줍니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>Shift</kbd></td><td>자세한 정보 보기</td></tr><tr><td><kbd>숫자패드 0</kbd></td><td>Jade 설정</td></tr><tr><td><kbd>숫자패드 1</kbd></td><td>표시 켜기/끄기</td></tr></table>"
});
Roru.page({
 "title": "Just Enough Items",
 "updated": "2026-11-27",
 "aliases": [
  "JEI"
 ],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/jei"
  }
 ],
 "body": "<p class=\"lead\">모든 아이템의 제작법과 쓰임새를 찾아봅니다.</p>\n<h2>개요</h2><p>인벤토리를 열면 오른쪽에 아이템 목록이 나옵니다. 이름으로 검색하고, 아이템에 마우스를 올린 채 키를 누르면 제작법과 쓰임새가 나옵니다. 모드 아이템이 많은 이 팩에서 가장 자주 쓰는 도구입니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>R</kbd></td><td>제작법 보기 (인벤토리·목록에서)</td></tr><tr><td><kbd>U</kbd></td><td>이 아이템을 재료로 쓰는 곳 보기</td></tr><tr><td><kbd>A</kbd></td><td>즐겨찾기에 추가</td></tr><tr><td><kbd>Ctrl</kbd> + <kbd>F</kbd></td><td>검색창으로 이동</td></tr><tr><td><kbd>Ctrl</kbd> + <kbd>O</kbd></td><td>목록 숨기기/보이기</td></tr><tr><td><kbd>Backspace</kbd></td><td>이전 레시피 화면으로</td></tr></table>\n<p><kbd>R</kbd>은 주문 휠 키와 같지만, JEI 키는 인벤토리 같은 화면 안에서만 작동해서 겹치지 않습니다. 검색창에 <code>@모드이름</code>을 쓰면 그 모드 아이템만 나옵니다.</p>"
});
Roru.page({
 "title": "Just Enough Resources",
 "updated": "2026-11-27",
 "aliases": [
  "JER"
 ],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/just-enough-resources-jer"
  }
 ],
 "body": "<p class=\"lead\">광물 분포, 몹 드롭, 상자 전리품을 JEI에서 보여 줍니다.</p>\n<h2>개요</h2><p>[[Just Enough Items]]에 정보를 더합니다. 광물이 어느 높이에서 많이 나오는지, 몹이 무엇을 떨어뜨리는지, 구조물 상자에 무엇이 들어 있는지 JEI 화면에서 확인할 수 있습니다.</p>"
});
Roru.page({
 "title": "Legendary Tooltips",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://anthonyhilyard.com/"
  }
 ],
 "body": "<p class=\"lead\">아이템 툴팁을 희귀도에 따라 꾸밉니다.</p>\n<h2>개요</h2><p>아이템에 마우스를 올렸을 때 나오는 툴팁에 테두리와 장식을 붙입니다. 희귀한 아이템일수록 눈에 띕니다. 기능에는 영향이 없습니다.</p>"
});
Roru.page({
 "title": "Patchouli",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [],
 "body": "<p class=\"lead\">모드들의 게임 속 안내서(책)를 보여 줍니다.</p>\n<h2>개요</h2><p>여러 모드가 이 라이브러리로 <b>게임 안 설명서 책</b>을 제공합니다. 모드 아이템 중에 \"가이드북\" 같은 책이 있으면 대부분 이것입니다. 위키에 없는 내용은 이 책들에서 찾을 수 있습니다.</p>"
});
Roru.page({
 "title": "Retro Damage Indicators",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "정보 표시"
 ],
 "links": [],
 "body": "<p class=\"lead\">몹이 받은 피해를 숫자로 띄웁니다.</p>\n<h2>개요</h2><p>몹을 때리면 받은 피해량이 숫자로 튀어나옵니다. 무기나 오리진 능력이 얼마나 센지 비교할 때 좋습니다. [[MmmMmmMmmMmm (허수아비)|허수아비]]와 같이 쓰면 정확하게 잴 수 있습니다.</p>"
});
Roru.page({
 "title": "Carry On",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://tschipp.ch"
  }
 ],
 "body": "<p class=\"lead\">상자나 동물을 통째로 들어 옮깁니다.</p>\n<h2>개요</h2><p>빈손으로 상자 같은 블록이나 작은 동물을 <b>통째로</b> 들어 옮깁니다. 상자를 옮길 때 안의 물건을 비울 필요가 없습니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>Shift</kbd> + <kbd>우클릭</kbd></td><td>빈손으로 들기 / 다시 내려놓기</td></tr></table>\n<p>들고 있는 동안에는 다른 행동이 제한됩니다.</p>"
});
Roru.page({
 "title": "Controlling",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://minecraft.curseforge.com/projects/controlling"
  }
 ],
 "body": "<p class=\"lead\">조작 설정 화면에 검색과 겹치는 키 보기를 더합니다.</p>\n<h2>개요</h2><p>모드가 많으면 조작 설정이 아주 길어집니다. 이 모드가 있으면 키 이름으로 검색하고, <b>겹치는 키만 모아 보기</b>를 할 수 있습니다. 추천 키 설정은 [[키 설정]]에 있습니다.</p>"
});
Roru.page({
 "title": "Crafting Tweaks",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://mods.twelveiterations.com/minecraft/craftingtweaks"
  }
 ],
 "body": "<p class=\"lead\">제작대에 회전·정리·압축 버튼을 더합니다.</p>\n<h2>개요</h2><p>제작 칸 옆에 버튼이 생겨서 재료를 회전하거나 고르게 나누거나 한 번에 비울 수 있습니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>K</kbd></td><td>주괴 등을 블록으로 한 묶음 압축</td></tr><tr><td><kbd>Shift</kbd> + <kbd>K</kbd></td><td>전부 압축</td></tr><tr><td><kbd>Ctrl</kbd> + <kbd>K</kbd></td><td>하나만 압축</td></tr><tr><td><kbd>Tab</kbd></td><td>제작 화면에서 마지막 제작법을 다시 채우기</td></tr></table>\n<p>제작 화면 안에서의 <kbd>Tab</kbd>은 가방 열기와 겹치지 않습니다.</p>"
});
Roru.page({
 "title": "Easy Anvils",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://github.com/Fuzss/easyanvils"
  }
 ],
 "body": "<p class=\"lead\">모루를 쓰기 편하게 바꿉니다.</p>\n<h2>개요</h2><p>모루 화면을 개선합니다. 아이템을 올려 둔 채 화면을 닫을 수 있고, \"너무 비쌈\" 같은 불편한 제한을 줄여 줍니다. 세부 값은 서버 설정에 따릅니다.</p>"
});
Roru.page({
 "title": "Elytra Slot",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [],
 "body": "<p class=\"lead\">겉날개를 장신구 칸에 끼워 흉갑과 같이 씁니다.</p>\n<h2>개요</h2><p>겉날개 전용 칸이 생겨서 <b>흉갑을 입은 채로</b> 겉날개를 쓸 수 있습니다. 장신구 칸은 인벤토리 옆의 장신구(Curios) 버튼으로 엽니다.</p>\n<p>날개가 기본으로 있는 오리진(나는 인간 등)은 이 칸이 필요 없습니다.</p>"
});
Roru.page({
 "title": "Inventory Profiles Next",
 "updated": "2026-12-31",
 "aliases": [
  "IPN",
  "인벤토리 정리",
  "인벤토리 정렬",
  "슬롯 잠금",
  "자동 리필",
  "장비 프로필"
 ],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/inventory-profiles-next"
  }
 ],
 "body": "<p class=\"lead\">인벤토리와 상자를 <b>정렬</b>하고, 다 쓴 도구·블록을 <b>자동으로 채워</b> 주고, 중요한 칸을 <b>잠가</b> 실수로 버리지 않게 해 줍니다.</p>\n\n<box type=\"warn\"><p><b>전체 모드팩에만</b> 들어 있습니다. 컴팩트 모드팩에는 없으니, 쓰고 싶으면 이 모드(와 libIPN)를 직접 넣거나 전체 모드팩을 받으세요. 클라이언트 전용이라 서버와 상관없이 혼자 넣어도 됩니다.</p></box>\n\n<h2>기본 키</h2>\n<p>아래는 모두 <b>인벤토리·상자 화면</b>에서 쓰는 키입니다. <kbd>R</kbd>+<kbd>C</kbd>는 R을 누른 채 C를 누르라는 뜻입니다.</p>\n<table class=\"full\">\n<tr><th>키</th><th>하는 일</th></tr>\n<tr><td><kbd>R</kbd></td><td><b>정렬</b>. 상자를 열었으면 상자를, 인벤토리만 열었으면 인벤토리를 정렬합니다</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>T</kbd></td><td><b>같은 아이템 넣기</b>. 상자에 이미 있는 종류만 인벤토리에서 상자로 옮깁니다</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>M</kbd></td><td>같은 아이템 모두 떨어뜨리기</td></tr>\n<tr><td><kbd>Alt</kbd> + 칸 좌클릭</td><td><b>슬롯 잠금</b> 켜기·끄기</td></tr>\n<tr><td>마우스 휠 위·아래</td><td>커서 아래 아이템을 상자 ↔ 인벤토리로 <b>1개씩</b> 옮기기</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>C</kbd></td><td><b>IPN 설정 열기</b></td></tr>\n</table>\n<box><p>정렬(<kbd>R</kbd>)과 [[Just Enough Items|JEI]]의 제작법 보기가 같은 키입니다. 겹쳐서 불편하면 IPN 설정의 「단축키」에서 정렬 키를 바꾸세요. 인벤토리·상자 화면의 <b>정렬 버튼</b>(일반·열·행)을 눌러도 됩니다.</p></box>\n\n<h2>정렬과 아이템 옮기기</h2>\n<ul>\n<li>정렬 버튼은 세 가지입니다. <b>일반 정렬</b>, 같은 아이템을 세로로 모으는 <b>열 정렬</b>, 가로로 모으는 <b>행 정렬</b>.</li>\n<li>인벤토리를 정렬하면 단축 바에 있는 덜 찬 스택을 인벤토리의 같은 아이템으로 채워 줍니다.</li>\n<li>「같은 아이템 넣기」(<kbd>R</kbd>+<kbd>T</kbd>, 또는 상자 화면의 버튼)와 함께 누르는 키:\n<table>\n<tr><td><kbd>Shift</kbd></td><td>같은 종류만이 아니라 <b>전부</b> 옮김</td></tr>\n<tr><td><kbd>Ctrl</kbd></td><td>커서 아래 아이템 종류만 옮김</td></tr>\n<tr><td><kbd>Alt</kbd></td><td>단축 바도 포함해서 옮김 (기본은 단축 바 제외)</td></tr>\n</table></li>\n<li><b>휠로 옮기기</b>: 휠을 굴릴 때 함께 누르는 키로 방식이 바뀝니다.\n<table>\n<tr><td><kbd>Shift</kbd></td><td>한 스택씩</td></tr>\n<tr><td><kbd>Z</kbd></td><td>1개만 남기고 나머지</td></tr>\n<tr><td><kbd>X</kbd></td><td>빈 칸에 고르게 나눠 넣기</td></tr>\n<tr><td><kbd>C</kbd></td><td>떨어뜨리기</td></tr>\n<tr><td><kbd>Ctrl</kbd></td><td>휠 기능 잠시 끄기</td></tr>\n</table></li>\n<li><b>Shift+좌클릭 끌기</b>: Shift를 누른 채 칸 위를 끌면 지나간 칸의 아이템이 한 번에 옮겨집니다.</li>\n<li>화면을 닫을 때 커서에 들고 있던 아이템을 떨어뜨리지 않게 할 수 있습니다(「아이템 떨어뜨리기 방지」).</li>\n</ul>\n\n<h2>슬롯 잠금</h2>\n<p>인벤토리에서 <kbd>Alt</kbd>를 누르고 칸을 좌클릭하면 그 칸이 잠깁니다. 다시 하면 풀립니다.</p>\n<ul>\n<li>잠긴 칸은 <b>정렬·모두 옮기기</b>에서 빠집니다. 곡괭이·검·음식처럼 늘 같은 자리에 두는 칸을 잠가 두면 좋습니다.</li>\n<li>잠긴 칸에서는 <kbd>Shift</kbd>+클릭, <kbd>Ctrl</kbd>+<kbd>Q</kbd>로 옮기거나 버릴 수 없습니다.</li>\n<li>단축 바의 잠긴 칸에 있는 도구처럼 겹쳐지지 않는 아이템은 실수로 떨어뜨릴 수 없게 할 수 있습니다(블록을 버리다 곡괭이를 용암에 빠뜨리는 일 방지).</li>\n<li>잠금은 <b>서버·월드마다 따로</b> 저장됩니다.</li>\n</ul>\n\n<h2>자동 리필</h2>\n<ul>\n<li>손에 든 블록·음식을 다 쓰면 인벤토리에서 같은 아이템을 꺼내 채워 줍니다.</li>\n<li>도구가 <b>부서지기 직전</b>이면 같은 종류의 다른 도구로 바꿔 줄 수 있습니다. 바꾸기 전에 화면·소리로 알려 줍니다. 갑옷도 같은 방식으로 바꿀 수 있습니다.</li>\n<li>아이템을 직접 떨어뜨렸을 때나 <b>충성</b> 인챈트 아이템은 리필하지 않도록 설정에서 뺄 수 있습니다.</li>\n<li>「아무 음식이나 리필」을 켜면 다른 음식으로도 채웁니다. 포만감이 높은 순으로 골라서 <b>마법이 부여된 황금 사과</b>를 먼저 먹게 될 수 있으니 주의하세요.</li>\n</ul>\n\n<h2>장비 프로필</h2>\n<p>지금 입고 든 장비 구성을 <b>프로필</b>로 저장해 두고 키 하나로 갈아입습니다. 인벤토리 아래에 프로필 버튼 3개가 생깁니다.</p>\n<table>\n<tr><td><kbd>R</kbd>+<kbd>P</kbd></td><td>지금 장비를 「Saved」 프로필로 저장 (이름을 바꿔서 내 프로필로 씀)</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>1</kbd> / <kbd>2</kbd> / <kbd>3</kbd></td><td>퀵 프로필 1·2·3 적용</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>Z</kbd> / <kbd>R</kbd>+<kbd>X</kbd></td><td>다음 / 이전 프로필</td></tr>\n<tr><td><kbd>R</kbd>+<kbd>H</kbd></td><td>현재 프로필 다시 적용</td></tr>\n</table>\n<p>프로필도 서버·월드마다 따로 저장됩니다.</p>\n\n<h2>그 밖의 기능</h2>\n<ul>\n<li><b>연속 제작</b>: 제작대 화면의 체크박스를 켜면, 하나를 만든 뒤 같은 재료를 인벤토리에서 자동으로 다시 채웁니다.</li>\n<li><b>주민 거래 북마크</b>: 주민 거래 화면에서 원하는 거래를 <kbd>B</kbd>(모든 주민 공통) 또는 <kbd>L</kbd>(이 주민만)로 표시해 두고, <kbd>T</kbd>(공통) 또는 <kbd>Shift</kbd>+<kbd>T</kbd>(이 주민)로 표시한 거래를 바로 실행합니다.</li>\n<li>인벤토리 화면의 <b>설정 버튼</b>으로도 IPN 설정을 열 수 있습니다.</li>\n</ul>\n<p>키는 [[키 설정]]의 바닐라 조작 설정이 아니라 <b>IPN 설정 안의 「단축키」</b>에서 바꿉니다. 그래서 추천 키(<code>options.txt</code>)를 적용해도 IPN 키는 바뀌지 않습니다.</p>"
});
Roru.page({
 "title": "Mouse Tweaks",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://minecraft.curseforge.com/projects/mouse-tweaks"
  }
 ],
 "body": "<p class=\"lead\">마우스로 아이템을 빠르게 옮깁니다.</p>\n<h2>개요</h2><ul><li>아이템을 집은 채 칸 위를 끌면 여러 칸에 나눠 놓거나 한 번에 집습니다.</li>\n<li>칸 위에서 마우스 휠을 굴리면 아이템이 하나씩 반대편으로 옮겨집니다.</li></ul>"
});
Roru.page({
 "title": "Polymorph",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [],
 "body": "<p class=\"lead\">제작법이 겹칠 때 결과물을 고르게 해 줍니다.</p>\n<h2>개요</h2><p>모드가 많으면 같은 재료 배치로 다른 아이템이 나오는 경우가 생깁니다. 그럴 때 제작 결과 칸 옆에 버튼이 생겨서 원하는 결과물을 고를 수 있습니다.</p>"
});
Roru.page({
 "title": "Searchables",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://minecraft.curseforge.com/projects/searchables"
  }
 ],
 "body": "<p class=\"lead\">설정 화면 등에 검색창을 더합니다.</p>\n<h2>개요</h2><p>목록이 긴 화면에 검색창을 붙여 원하는 항목을 빨리 찾게 해 줍니다. 따로 조작할 것은 없습니다.</p>"
});
Roru.page({
 "title": "Shoulder Surfing Reloaded",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "인벤토리·조작"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://github.com/Exopandora/ShoulderSurfing"
  }
 ],
 "body": "<p class=\"lead\">3인칭을 어깨너머 시점으로 바꿉니다.</p>\n<h2>개요</h2><p><kbd>F5</kbd>로 시점을 바꾸면 캐릭터 어깨 뒤에서 보는 시점이 나옵니다. 조준하기 편해서 활·마법을 쓸 때 좋습니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>U</kbd></td><td>왼쪽·오른쪽 어깨 바꾸기</td></tr><tr><td><kbd>왼쪽 Alt</kbd></td><td>누르는 동안 자유 시점</td></tr><tr><td><kbd>←</kbd> + <kbd>→</kbd> + <kbd>↑</kbd> + <kbd>↓</kbd></td><td>카메라 위치 조절</td></tr></table>\n<p><kbd>U</kbd>는 [[Corpse]]의 사망 기록 키와 겹칩니다. [[키 설정]]의 \"겹칠 수 있는 키\"를 참고하세요.</p>"
});
Roru.page({
 "title": "Corpse",
 "updated": "2026-11-27",
 "aliases": [
  "시체",
  "무덤"
 ],
 "categories": [
  "게임플레이 편의"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://www.curseforge.com/minecraft/mc-mods/corpse"
  }
 ],
 "body": "<p class=\"lead\">죽으면 아이템이 시체에 담겨 남습니다.</p>\n<h2>개요</h2><p>죽으면 아이템이 바닥에 흩어지지 않고 <b>시체</b>에 담깁니다. 시체를 우클릭하면 아이템을 되찾습니다.</p>\n<table><tr><th>키</th><th>하는 일</th></tr><tr><td><kbd>U</kbd></td><td>사망 기록 보기 (어디서 죽었는지)</td></tr></table>"
});
Roru.page({
 "title": "Fast Leaf Decay",
 "updated": "2026-11-27",
 "aliases": [],
 "categories": [
  "게임플레이 편의"
 ],
 "links": [],
 "body": "<p class=\"lead\">나무를 베면 나뭇잎이 빨리 사라집니다.</p>\n<h2>개요</h2><p>원목을 베고 나면 남은 나뭇잎이 몇 초 안에 사라지고 묘목과 사과를 떨어뜨립니다. 따로 조작할 것은 없습니다.</p>"
});
Roru.page({
 "title": "HT's TreeChop",
 "updated": "2026-11-27",
 "aliases": [
  "TreeChop",
  "나무 베기"
 ],
 "categories": [
  "게임플레이 편의"
 ],
 "links": [
  {
   "label": "공식 페이지",
   "url": "https://github.com/hammertater/treechop"
  }
 ],
 "body": "<p class=\"lead\">나무 밑동을 여러 번 베어 나무 전체를 쓰러뜨립니다.</p>\n<h2>개요</h2><p>도끼로 나무 밑동을 치면 한 블록씩 깎이다가, 다 깎으면 <b>나무 전체가 쓰러지며</b> 원목을 한 번에 얻습니다. 큰 나무일수록 여러 번 쳐야 합니다.</p>\n<p>웅크린 채로 치면 평소처럼 블록 하나만 캡니다(설정에서 바꿀 수 있음). 건축용 원목을 하나만 뺄 때 쓰세요.</p>"
});
Roru.page({
 "title": "MmmMmmMmmMmm (허수아비)",
 "updated": "2026-11-27",
 "aliases": [
  "허수아비",
  "타깃 더미"
 ],
 "categories": [
  "게임플레이 편의"
 ],
 "links": [],
 "body": "<p class=\"lead\">피해량을 재는 허수아비(타깃 더미)를 추가합니다.</p>\n<h2>개요</h2><p>허수아비를 세워 두고 때리면 피해량과 초당 피해(DPS)가 표시됩니다. 허수아비는 죽지 않습니다. 무기, 인챈트, 오리진 능력을 비교할 때 씁니다.</p>\n<p>허수아비에 갑옷을 입혀 방어력을 적용한 피해도 시험해 볼 수 있습니다.</p>"
});
