Roru.page({
  title: "서버 전용 조합법",
  updated: "2026-12-31",
  aliases: ["서버 조합법", "추가 조합법", "데이터팩 조합법", "Tweaks", "RoruWiki Tweaks"],
  body: `
<p class="lead">이 서버에만 있는 조합법과 규칙입니다. 호스트의 세계에 넣은 데이터팩으로 추가했기 때문에 <b>JEI에도 표시됩니다</b>.</p>

<h2>추가·변경된 조합법</h2>
<p>데이터팩 <code>RoruWiki_Tweaks.zip</code>의 내용입니다. 구하기 귀찮은 아이템을 쉽게 만들도록 했습니다.</p>
<table>
<tr><th>결과</th><th>재료</th><th>모양</th><th>비고</th></tr>
<tr><td><b>가죽</b> ×1</td><td>썩은 살점 ×4</td><td>모양 없음</td><td>새 조합법. 좀비 고기를 가죽으로 바꿀 수 있습니다</td></tr>
<tr><td><b>안장</b> ×1</td><td>가죽 ×3 + 철 주괴 ×1</td><td>모양 없음</td><td>새 조합법 (바닐라는 제작 불가)</td></tr>
<tr><td><b>이름표</b> ×1</td><td>종이 ×1 + 철 조각 또는 금 조각 ×1</td><td>조각을 종이의 오른쪽 위 대각선에</td><td>새 조합법 (바닐라는 제작 불가)</td></tr>
<tr><td><b>끈</b> ×2</td><td>실 ×5</td><td><code>실 실 _</code> / <code>실 실 _</code> / <code>_ _ 실</code></td><td><b>바뀐 조합법</b>. 슬라임 볼이 필요 없습니다</td></tr>
<tr><td><b>자석석</b> ×1</td><td>조각된 석재 벽돌 ×8 + 철 주괴 ×1</td><td>철 주괴를 가운데, 벽돌로 둘러싸기</td><td><b>바뀐 조합법</b>. 네더라이트 주괴 대신 철 주괴</td></tr>
<tr><td><b>복어</b> ×4</td><td>복어 ×1 + 아무 날물고기 ×8</td><td>복어를 가운데, 물고기로 둘러싸기</td><td>새 조합법. 보호의 룬 재료인 복어를 불릴 수 있습니다. 물고기 칸에는 Aquaculture 물고기도 들어갑니다. 데이터팩 <code>RoruWiki_Origins_Balance.zip</code></td></tr>
<tr><td><b>빈 룬석</b> ×1</td><td>미스릴 주괴 ×4 + 재의 정수 ×2</td><td>가로 2칸 × 세로 3칸: 위·아래 줄은 미스릴 주괴 2개, 가운데 줄은 재의 정수 2개</td><td>새 조합법. 빈 룬석을 상자에서 못 구할 때 쓰는 최후의 수단입니다. 재의 정수는 성채의 고대 기사가 떨굽니다. 데이터팩 <code>RoruWiki_Origins_Balance.zip</code></td></tr>
<tr><td>꾸러미</td><td>실 ×1 + 가죽 ×1</td><td>실을 가죽 위에</td><td>⚠ 아래 참고</td></tr>
</table>
<box type="warn"><p><b>꾸러미는 지금 세계에서 만들 수 없습니다.</b> 1.20.1의 꾸러미는 실험적 기능이라 세계를 만들 때 켜야 하는데, 이 세계에서는 꺼져 있습니다. 조합법은 들어 있지만 작동하지 않습니다. 가방이 필요하면 [[Traveler's Backpack|여행자의 배낭]]을 쓰세요.</p></box>

<h2>그 밖의 서버 전용 설정</h2>
<table>
<tr><th>내용</th><th>자세히</th></tr>
<tr><td><b>Iron Chests 상자를 Create 구조물에서 저장소로 인식</b></td><td>철·금·다이아몬드 상자 등 14종(함정 상자 포함)을 Create의 움직이는 구조물(수레, 열차, 기계 베어링 등)에 붙이면 저장소로 쓰입니다. 기계 손이나 수확기가 그 상자에 아이템을 넣고 뺄 수 있습니다. 데이터팩 <code>RoruWiki_CreateStorage.zip</code></td></tr>
<tr><td><b>첫 접속 시 종족 구슬</b></td><td>서버에 처음 들어오면 <b>종족 구슬</b>(Orb of Origin) 1개를 받습니다. 종족을 다시 고르고 싶을 때 쓰면 됩니다. 한 사람당 한 번만 받습니다. 데이터팩 <code>RoruWiki_Tweaks.zip</code></td></tr>
<tr><td><b>목걸이 칸 2개</b></td><td>장신구 창의 목걸이 칸이 1개에서 2개로 늘었습니다. 집중의 목걸이와 다른 목걸이를 같이 낄 수 있습니다. 데이터팩 <code>RoruWiki_Tweaks.zip</code></td></tr>
<tr><td><b>탈것도 회복·보호 주문 대상</b></td><td>말·당나귀·노새·라마·낙타·앵무새도 [[Iron's Spells 'n Spellbooks|Iron's Spells]]의 범위 회복·보호 주문(강화, 재생의 구름, 치유의 원)을 같이 받습니다. 길들인 펫은 원래 받습니다. 데이터팩 <code>RoruWiki_Tweaks.zip</code></td></tr>
<tr><td><b>Tinkers 마법 보호가 주문에도 적용</b></td><td>[[Tinkers' Construct]] 갑옷의 마법 보호 모디파이어가 [[Iron's Spells 'n Spellbooks|Iron's Spells]]와 [[T.O Magic 'n Extras|T.O]]의 주문 피해도 줄입니다. 주문에는 레벨당 약 3%만 적용되어, 방어 슬롯 12칸을 모두 써도 약 36%입니다(Iron's 보호 강화 오브는 1회당 5%). 원래의 바닐라 마법 보호(독·위더 등)는 그대로입니다. [[Apothic Attributes]] 참고</td></tr>
<tr><td><b>낚시 보물 확률 보정</b></td><td>Aquaculture 때문에 절반으로 줄었던 보물·넵투늄 확률을 원래 의도대로 되돌렸습니다. 행운 4 기준 보물 12.4%, 넵투늄 8.6%. [[Aquaculture 2]] 참고</td></tr>
<tr><td><b>네더 요새에 불타는 광전사</b></td><td>바닐라 요새 대신 생성되는 [[YUNG's Better Nether Fortresses|YUNG의 네더 요새]]에서도 Cataclysm의 불타는 광전사가 스폰됩니다. 이그니스 소환 재료(불타는 재)를 구할 수 있게 하는 수정입니다</td></tr>
<tr><td><b>보스 발광</b></td><td>보스가 나타나면 벽 너머로 보이는 윤곽선이 켜집니다. 대부분 <b>빨간색</b>, [[L_Ender's Cataclysm|Cataclysm]] 보스는 부하와의 관계 때문에 <b>흰색</b>입니다. 잠들어 있는 Cataclysm 보스(네더라이트 괴물·하빈저·고대의 잔재·스킬라)는 <b>깨어난 뒤에만</b> 빛납니다. 자에보라스는 땅속에 숨는 동안 꺼집니다. 어블리터레이터(투명해지는 패턴)와 [[Mowzie's Mobs|강철의 기사]]는 빛나지 않습니다. 빨간 윤곽선 보스끼리는 서로 싸우지 않고, 오리진 능력으로 아군이 되지 않습니다</td></tr>
<tr><td><b>키메라 위상 이동 높이 제한</b></td><td>[[Origins++/키메라|키메라]]의 위상 이동이 <b>현재 높이 ±3블록</b> 안에서만 일어납니다. 동굴·던전에서 지상으로 튕겨 나가지 않고, 대신 모든 높이에서 발동합니다</td></tr>
<tr><td><b>오리진 밸런스 조정</b></td><td>벽 통과, 순간이동, 방어구 제한 등을 조정했습니다. [[오리진 밸런스 조정]] 참고</td></tr>
<tr><td><b>아군 공격 방지</b></td><td>[[Parties]] 파티에서 파티장이 <code>/parties friendlyfire off</code></td></tr>
</table>

<p>조합법을 더 추가하고 싶으면 호스트에게 말해 주세요. 호스트용 설치 정보는 [[서버 안내]]에 있습니다.</p>
`
});
