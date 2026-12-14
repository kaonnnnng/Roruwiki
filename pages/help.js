Roru.page({
  title: "RoruWiki:문서 작성법",
  updated: "2026-11-27",
  aliases: ["도움말", "작성법"],
  body: `
<p>RoruWiki의 문서는 <code>pages</code> 폴더의 <code>.js</code> 파일 하나가 문서 하나입니다. VS Code로 파일을 고치고 저장한 뒤 브라우저를 새로고침하면 바로 반영됩니다.</p>

<h2>새 문서 만들기</h2>
<ol>
<li><code>pages</code> 폴더에 새 파일을 만듭니다. 예: <code>create.js</code> (파일 이름은 영문 권장)</li>
<li>아래 형식으로 내용을 씁니다.</li>
<li><code>pages/_pages.js</code> 목록에 파일 이름(<code>"create"</code>)을 한 줄 추가합니다.</li>
</ol>
<pre><code>Roru.page({
  title: "Create",                 // 문서 제목 (모드 이름과 같으면 자동 문서를 대신함)
  updated: "2026-11-27",           // 최근 수정 날짜
  aliases: ["크리에이트"],          // 검색에 걸릴 다른 이름
  categories: ["기술·자동화·저장"],  // 분류 (대문의 분류 이름과 같게)
  links: [{ label: "공식 위키", url: "https://..." }],  // 제목 옆 버튼
  body: \`
    &lt;h2&gt;개요&lt;/h2&gt;
    &lt;p&gt;내용...&lt;/p&gt;
  \`
});</code></pre>

<h2>문법</h2>
<table>
<tr><th>쓰는 법</th><th>결과</th></tr>
<tr><td><code>&lt;h2&gt;개요&lt;/h2&gt;</code> (h2~h5)</td><td>번호가 자동으로 붙는 문단 제목. 목차도 자동 생성</td></tr>
<tr><td><code>&#91;&#91;Create&#93;&#93;</code></td><td>[[Create]] — 위키 안 문서 링크</td></tr>
<tr><td><code>&#91;&#91;Create|크리에이트&#93;&#93;</code></td><td>[[Create|크리에이트]] — 보이는 글자 바꾸기</td></tr>
<tr><td><code>&#91;&#91;https://주소|글자&#93;&#93;</code></td><td>[[https://www.curseforge.com|외부 링크]]</td></tr>
<tr><td><code>&#91;&#91;없는 문서&#93;&#93;</code></td><td>[[아직 없는 문서]] — 빨간색으로 표시</td></tr>
<tr><td><code>&lt;fn&gt;설명&lt;/fn&gt;</code></td><td>각주<fn>이렇게 각주가 됩니다. 마우스를 올리면 내용이 보이고, 문서 맨 아래에 모입니다.</fn></td></tr>
<tr><td><code>&lt;fold title="제목"&gt;내용&lt;/fold&gt;</code></td><td>펼치기 · 접기 상자</td></tr>
<tr><td><code>&lt;box&gt;내용&lt;/box&gt;</code></td><td>안내 틀. <code>type="warn"</code>(노랑), <code>type="danger"</code>(빨강)</td></tr>
<tr><td><code>&lt;mods cat="machine"&gt;&lt;/mods&gt;</code></td><td>해당 분류(소분류든 대분류든)의 모드 목록</td></tr>
<tr><td><code>&lt;toc&gt;&lt;/toc&gt;</code></td><td>목차를 원하는 위치에 (안 쓰면 첫 문단 제목 앞에 자동)</td></tr>
<tr><td><code>&lt;kbd&gt;R&lt;/kbd&gt;</code></td><td>키 표시: <kbd>R</kbd></td></tr>
</table>

<fold title="접기 예시 — 눌러 보세요">
<p>접혀 있던 내용입니다.</p>
</fold>

<h2>모드 분류 바꾸기</h2>
<p>모드의 분류와 표시 이름은 <code>data/mods.js</code>에 있습니다. 각 줄의 <code>"cat"</code> 값을 바꾸면 대문과 분류 문서에 바로 반영됩니다. 분류 계층(대분류 › 중분류 › 소분류)은 같은 파일 위쪽의 <code>Roru.modTree</code>에 있고, <code>"cat"</code>에는 맨 아래 단계(소분류)의 <code>id</code>를 씁니다. 분류를 새로 만들려면 <code>Roru.modTree</code>에 항목을 추가하면 됩니다.</p>

<h2>색 바꾸기</h2>
<p><code>css/roru.css</code> 맨 위의 <code>--brand1</code>, <code>--brand2</code>가 상단 바 색입니다. 다크 모드 색은 바로 아래 <code>[data-theme="dark"]</code> 부분에 있습니다.</p>

<h2>참고</h2>
<ul>
<li>문단 제목을 누르면 그 문단이 접힙니다. 번호를 누르면 목차로 갑니다.</li>
<li>검색창은 <kbd>/</kbd> 키로 바로 열 수 있습니다.</li>
<li>본문은 HTML이라 <code>&lt;b&gt;</code>, <code>&lt;ul&gt;</code>, <code>&lt;table&gt;</code> 같은 태그를 그대로 쓸 수 있습니다.</li>
</ul>
`
});
