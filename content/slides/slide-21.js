window.registerSlide({
  title: "HITL 驗證標準",
  segment: "G4",
  html: `<div class="slide-padded">
    <header class="slide-head">
      <div class="title-eyebrow">G4 · Verification → Accountability</div>
      <h2 class="text-h1">HITL 不是感覺題，<br/><strong class="ink-accent">要能被測試、被記錄、被改善。</strong></h2>
    </header>

    <div class="callout callout--accent">
      <p class="text-lead"><strong>從第 24 / 25 頁回來：</strong>公司要為 AI 的回答負責，所以你要先定義「哪些問題 AI 不能自己答」。</p>
    </div>

    <div class="framework-grid" data-cols="4">
      <div class="framework-cell launch-check-cell">
        <div class="framework-cell__num">①</div><h4 class="framework-cell__title">Escalation Recall</h4>
        <div class="example-pair example-pair--good"><span>對</span>高風險題應 100% 交給人：退款、合約、個資</div>
      </div>
      <div class="framework-cell launch-check-cell">
        <div class="framework-cell__num">②</div><h4 class="framework-cell__title">Groundedness</h4>
        <div class="example-pair example-pair--good"><span>對</span>自動回答必須能指到 FAQ / 政策 / 方案說明</div>
      </div>
      <div class="framework-cell launch-check-cell">
        <div class="framework-cell__num">③</div><h4 class="framework-cell__title">False Auto-answer</h4>
        <div class="example-pair example-pair--bad"><span>錯</span>高風險卻自動承諾，是最危險錯誤</div>
      </div>
      <div class="framework-cell launch-check-cell">
        <div class="framework-cell__num">④</div><h4 class="framework-cell__title">Log Completeness</h4>
        <div class="example-pair example-pair--good"><span>對</span>每次 handoff 留下問題、風險、理由、人工答案</div>
      </div>
    </div>

    <div class="trio-row">
      <div class="trio-row__cell" data-tone="risk"><strong>不能接受：</strong>false auto-answer</div>
      <div class="trio-row__cell" data-tone="evidence"><strong>可以接受：</strong>false escalation</div>
      <div class="trio-row__cell" data-tone="accent"><strong>第一版 KPI：</strong>高風險升級 3/3 + 100% 有 log</div>
    </div>

    <p class="slide-footnote">
      <strong>護城河累積：</strong>每一次人工接手，都是在累積你的客服規則、例外案例與公司知識庫。
    </p>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這頁是把 Demo C 拉回 Verification，不要讓 HITL 變成一句漂亮口號。

驗證方法要講得很具體：先拿 20 題真實或半真實客服問題當測試題庫，標註哪些應該直接答、哪些應該追問、哪些一定要升級給人。然後看 Escalation Recall、Groundedness、False Auto-answer、Log Completeness。

最重要的指標不是「AI 回答幾題」，而是「高風險誤答有沒有歸零」與「每次升級有沒有留下理由和人工答案」。低風險題被過度升級只是效率問題；高風險題被自動承諾才是責任問題。

收尾句：**HITL 的真正價值不是慢一點，而是每次人工接手都會留下資料，讓下一版 chatbot 更知道邊界在哪裡。**`
});
