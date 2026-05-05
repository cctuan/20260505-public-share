window.registerSlide({
  title: "Demo A：需求到 Prototype",
  segment: "G2",
  html: `<div class="slide-padded">
    <header class="slide-head">
      <div class="title-eyebrow">G2 · Demo A / Agent loop</div>
      <h2 class="text-h1">一次跟 AI agent 互動，<br/>把痛點變成 <strong class="ink-accent">prototype + 驗證問題</strong></h2>
    </header>

    <div class="demo-flow demo-flow--wide">
      <div class="demo-step">
        <div class="demo-badge">痛點</div>
        <div class="demo-step__body">扶輪社活動報名很亂</div>
      </div>
      <div class="demo-arrow">→</div>
      <div class="demo-step">
        <div class="demo-badge">AI 追問</div>
        <div class="demo-step__body">誰用？哪一步？現在怎麼處理？</div>
      </div>
      <div class="demo-arrow">→</div>
      <div class="demo-step">
        <div class="demo-badge">產出</div>
        <div class="demo-step__body">Prototype brief + 可點畫面 + 驗證門檻</div>
      </div>
    </div>

    <div class="prompt-split prompt-split--balanced">
      <div class="prompt-panel prompt-panel--template">
        <div class="prompt-panel__label">① 簡化版範例 prompt：先問，再做可驗證 prototype</div>
<pre><code>你是 PM + UX researcher + prototype builder。請不要直接做完整產品。

痛點：扶輪社活動報名很亂。

請先問我最多 5 個釐清問題。
問完後，在同一次輸出中完成：
1. Prototype Brief
   - User / Job / Current workflow
   - Prototype scope：第一版呈現哪 3 個畫面或狀態
   - Non-goals：第一版不做什麼
2. 可點 prototype
   - 中文介面，mock data，不碰後端
   - 明確標示需要人工確認的地方
3. 驗證問題與成功門檻
   - 5 題訪談問題
   - 3 個待驗證假設，每個都附成功門檻</code></pre>
      </div>

      <div class="prompt-panel prompt-panel--example">
        <div class="prompt-panel__label">② AI agent 這次要一次交付</div>
        <div class="fill-example"><strong>需求釐清</strong><span>先問出使用者、情境、現有做法與最卡的一步。</span></div>
        <div class="fill-example"><strong>Prototype</strong><span>做 2–3 個足以讓對方看懂流程的畫面，不做完整產品。</span></div>
        <div class="fill-example"><strong>驗證題</strong><span>每個畫面都要接上要問誰、怎麼問、成功門檻是什麼。</span></div>
        <div class="fill-example"><strong>不做什麼</strong><span>不先做登入、金流、正式資料庫與完整後台。</span></div>
        <div class="fill-example"><strong>下一頁反思</strong><span>等看到 prototype 後，再問：真的需要新應用嗎？</span></div>
      </div>
    </div>

    <div class="warning-strip warning-strip--small">
      AI Studio 範例：<a class="resource-link" href="https://aistudio.google.com/u/2/apps/27407e80-ae97-43fc-82f9-d77dd8d59c1c?showPreview=true&amp;showAssistant=true" target="_blank" rel="noreferrer">開啟 prototype + 驗證範例</a>
    </div>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `原本拆成兩頁的需求釐清與 prototype 生成，現在合成一頁：現場 Demo 是一次跟 AI agent 互動，讓它先問問題，再產出 prototype brief、可點畫面、驗證問題與成功門檻。

口語講法：**重點不是我打了一個神奇 prompt，而是我要求 AI 先問問題，再把輸出限制成可以被使用者否定的 prototype。** 這一頁先不要揭露後面的降 scope 解法；等下一頁再問「真的需要新應用嗎？」

收尾接下一頁：看到 AI 真的能把畫面做出來之後，我們才停下來問：這件事真的需要做新 App 嗎？`
});
