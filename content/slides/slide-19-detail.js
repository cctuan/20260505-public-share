window.registerSlide({
  title: "責任兩案例",
  segment: "G4",
  html: `<div class="slide-padded">
    <header class="slide-head">
      <div class="title-eyebrow">G4 · Anchor → Accountability</div>
      <h2 class="text-h1">哪些話不能讓 AI 自己講？<br/><strong class="ink-accent">收益、退款、合約、專業結論。</strong></h2>
    </header>

    <div class="case-pair">
      <article class="evidence-card" data-tone="ink">
        <div class="evidence-card__head">
          <span class="evidence-card__index">⚖</span>
          <span class="evidence-card__kicker">Air AI · FTC · 2026/03</span>
        </div>
        <div class="case-amount">$18M</div>
        <p class="evidence-card__lead">AI 對外承諾「收益、退款保證」若沒有證據，就會變成執法風險。</p>
        <ul class="evidence-card__caveats">
          <li>被禁再銷售 / 行銷 business opportunity</li>
          <li>Demo 對應：退款、收益、保證 → HITL，不自動回答</li>
        </ul>
        <div class="source-links">
          <a class="source-link" href="https://www.ftc.gov/news-events/news/press-releases/2026/03/air-ai-its-owners-will-be-banned-marketing-business-opportunities-settle-ftc-charges-company-misled" target="_blank" rel="noopener noreferrer">FTC 2026 新聞稿 ↗</a>
          <a class="source-link source-link--muted" href="https://www.ftc.gov/system/files/ftc_gov/pdf/AirAi-Order_1.pdf" target="_blank" rel="noopener noreferrer">Order 原文 ↗</a>
          <span class="source-grade" data-grade="A">A 級</span>
        </div>
      </article>

      <article class="evidence-card" data-tone="ink">
        <div class="evidence-card__head">
          <span class="evidence-card__index">⚖</span>
          <span class="evidence-card__kicker">Nippon Life v. OpenAI · 2026/03</span>
        </div>
        <div class="case-amount">$10.3M</div>
        <p class="evidence-card__lead">AI 涉入法律 / 合約判斷時，問題不只是答錯，而是誰能承擔專業結論。</p>
        <ul class="evidence-card__caveats">
          <li>案件仍在進行中，不是已定讞判決</li>
          <li>Demo 對應：法律、合約、專業判斷 → HITL，不自動承諾</li>
        </ul>
        <div class="source-links">
          <a class="source-link" href="https://www.courtlistener.com/docket/72365583/nippon-life-insurance-company-of-america-v-openai-foundation/" target="_blank" rel="noopener noreferrer">Court docket ↗</a>
          <a class="source-link source-link--muted" href="https://fingfx.thomsonreuters.com/gfx/legaldocs/dwpkydrqapm/Nippon%20Life%20v%20OpenAI%2020260304.pdf" target="_blank" rel="noopener noreferrer">Complaint PDF ↗</a>
          <span class="source-grade" data-grade="A">A 級</span>
        </div>
      </article>
    </div>

    <div class="callout callout--accent callout--bridge">
      <strong>下一頁 Demo：</strong>把這四類話做成規則；AI 遇到退款、合約、個資、專業結論，就轉真人。
    </div>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `兩案例各 25 秒。這版改成近半年案例，避免停留在 2024 舊聞。

Air AI：FTC 2026 年 3 月和解，重點不是「AI 不能用」，而是 AI 對外宣稱成效、收益、退款保證時，要有證據，否則會變成消費者保護問題。

Nippon Life v. OpenAI：2026 年 3 月新訴訟，案件仍在進行中，不要講成判決。它適合拿來說明：法律、合約、保險、醫療這些高風險領域，AI 不應自動給承諾或專業結論，應該觸發 HITL。

收尾：這頁不要講成「所有 chatbot 回答都已被判公司負責」。更精準的說法是：近半年的監管與訴訟方向顯示，AI 只要開始對外碰到收益、退款、合約、法律這四種高風險承諾，就需要證據、紀錄與人類接手。下一頁 Demo C 就是把這件事做成 HITL 規則：AI 先判斷風險與信心，必要時轉真人。`
});
