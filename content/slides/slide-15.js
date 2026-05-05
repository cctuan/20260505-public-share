window.registerSlide({
  title: "一封詢價信",
  segment: "G3",
  html: `<div class="slide-padded inquiry-slide">
    <header class="slide-head inquiry-head">
      <div class="title-eyebrow">G3 · Demo B 起點</div>
      <h2 class="text-h1">一封詢價信，後面要做幾件事？</h2>
    </header>

    <div class="inquiry-layout">
      <div class="email-card email-card--inquiry">
        <div class="email-card__label">原始輸入</div>
        <div class="email-card__head">
          <div class="email-card__meta">From: 王先生 &lt;wang@example.com&gt;</div>
          <div class="email-card__subject">想詢問社團活動報名網站報價</div>
        </div>
        <div class="email-card__body">
          您好，我們社團下個月有 300 人活動，想做一個報名網站，需要線上報名表單、付款、QR code 簽到、活動後自動寄感謝信。<br/><br/>
          請問大概多少錢？兩週內能完成嗎？
        </div>
      </div>

      <aside class="action-panel">
        <div class="action-panel__kicker">I-A-A-V-A check</div>
        <h3 class="action-panel__title">先看需求能不能被流程化</h3>
        <ol class="action-list action-list--steps">
          <li><span class="task-copy"><strong>Intent</strong><em>300 人活動，要報名 / 付款 / 簽到</em></span></li>
          <li><span class="task-copy"><strong>Action</strong><em>先拆需求、判斷工期與風險</em></span></li>
          <li><span class="task-copy"><strong>Artifact</strong><em>需求摘要 + 報價 / 回信草稿</em></span></li>
          <li><span class="task-copy"><strong>Verification</strong><em>金額、兩週交付、付款個資要人審</em></span></li>
          <li><span class="task-copy"><strong>Automation</strong><em>寫 Sheet、待審核、追蹤提醒</em></span></li>
        </ol>
      </aside>
    </div>

    <div class="demo-cue demo-cue--slide15" data-state="ready">
      <span class="demo-cue__label">Demo B — dry-run + Sheet 截圖</span>
      <span class="demo-cue__hint">背景開啟預錄影片</span>
    </div>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這頁回扣前面的 IAAVA。不要再講「五個通用任務」，而是講：一個需求進來，先看它能不能被 IAAVA 釐清；釐清得出來，才值得往後做 harness / automation。

口語講法：
- Intent：客戶真正想完成的是 300 人活動的報名 / 付款 / 簽到，不是單純「做網站」。
- Action：AI 先做的動作不是直接報價，而是拆需求、判斷工期、標出風險與缺資訊。
- Artifact：第一個輸出不是正式報價單，是需求摘要、報價草稿、回信草稿。
- Verification：金額、兩週交付、付款與個資都不能讓 AI 自己承諾，要人審。
- Automation：這些結果寫進 Sheet，標成待審核，兩天沒處理再提醒。

這樣下一頁 dry-run sandbox 才有意義：不是 AI 幫你回信，而是 AI 先把一封信變成 IAAVA 五格，每格都有輸出、有狀態、有人工 gate。`
});
