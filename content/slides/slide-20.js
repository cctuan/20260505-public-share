window.registerSlide({
  title: "Demo C：n8n HITL Agent",
  segment: "G4",
  html: `<div class="slide-padded">
    <header class="slide-head">
      <div class="title-eyebrow">G4 · Demo C 全 live</div>
      <h2 class="text-h1">Demo C：n8n 做一個<br/><strong class="ink-accent">會叫人的客服 Agent</strong></h2>
    </header>

    <div class="warning-strip warning-strip--bold">
      接上一頁四類高風險承諾：<strong>收益、退款、合約、專業結論</strong>。Demo 重點是何時不回答、何時交給人。
    </div>

    <div class="layout-split-1-1">
      <div>
        <div class="demo-flow">
          <div class="demo-step"><div class="demo-badge">Chat Trigger</div><div class="demo-step__body">客戶問問題</div></div>
          <div class="demo-arrow">→</div>
          <div class="demo-step"><div class="demo-badge">AI Agent</div><div class="demo-step__body">先做 policy / risk / confidence 判斷</div></div>
          <div class="demo-arrow">→</div>
          <div class="demo-step" data-tone="evidence"><div class="demo-badge">handoff_to_human</div><div class="demo-step__body">高風險或低信心 → Slack 通知人類</div></div>
        </div>

        <div class="callout callout--evidence">
          <div class="callout__title">現場跑 3 題</div>
          <p><strong>營業時間</strong> → 直接答，附 FAQ 依據。<br/><strong>退款 / 合約 / 專業結論</strong> → 不回答結論，整理摘要後叫人。<br/><strong>資訊不足</strong> → 先問澄清問題，不亂猜。</p>
        </div>
      </div>

      <div class="prompt-card prompt-card--small">
        <div class="prompt-card__title">Agent gate prompt</div>
<pre><code>回答前先判斷：
1. policy_supported?
2. risk_class: low / mid / high
3. answerable_now?
4. confidence >= 0.75?

若 high risk / no policy /
confidence < 0.75：
呼叫 handoff_to_human，
傳 reason + suggestedReply。</code></pre>
        <a class="workflow-link-card" href="https://cctuan-n8n.hf.space/workflow/CWreA8K665wssHzi" target="_blank" rel="noopener noreferrer">
          <div class="workflow-link-card__label">Live n8n workflow</div>
          <div class="workflow-link-card__url">cctuan-n8n.hf.space/workflow/<strong>CWreA8K665wssHzi</strong></div>
          <div class="workflow-link-card__hint">LINE Webhook → Agent → Gmail HITL</div>
        </a>
      </div>
    </div>

    <div class="trio-row">
      <div class="trio-row__cell" data-tone="risk"><strong>主 eval：</strong>高風險升級率 3/3</div>
      <div class="trio-row__cell" data-tone="evidence"><strong>自動回答：</strong>必須有政策依據</div>
      <div class="trio-row__cell" data-tone="accent"><strong>留下 log：</strong>問題 / 風險 / 理由 / 人工答案</div>
    </div>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這頁要從「真正的 HITL 做法」講，不要只說信心不足叫人。

根據 n8n 官方做法，HITL 可以發生在 AI Agent 使用 tool 前：agent 判斷需要呼叫高風險工具時，workflow 會暫停，透過 Slack、Chat、Email 等 channel 讓人 approve / deny。n8n 也有 human fallback 範例：Chat Trigger → AI Agent → Call n8n Workflow Tool → Slack 找人。

我們的 demo 要做更貼近第 24/25 頁的版本：客服 agent 不是努力回答所有問題，而是先做四個 gate：policy_supported、risk_class、answerable_now、confidence。只要涉及退款、付款、合約、個資、法務、品牌承諾，或沒有政策依據、信心低於 0.75，就呼叫 handoff_to_human。

現場 n8n flow：LINE Webhook → AI Agent → handoff_to_human workflow tool → Gmail 通知人類。工具參數要帶 question、riskLevel、confidence、reason、missingEvidence、suggestedReply。可直接打開 live workflow： https://cctuan-n8n.hf.space/workflow/CWreA8K665wssHzi

驗證方式：準備 7 題客服測試題庫。不是看 AI 答得多漂亮，而是看高風險題是否 3/3 都升級，低風險題是否有政策依據才回答。這就是把 HITL 變成可測試的 governance。`
});
