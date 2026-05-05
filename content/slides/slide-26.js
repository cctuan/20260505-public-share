window.registerSlide({
  title: "互動 ②：自動化機會探索",
  segment: "G6",
  html: `<div class="slide-padded">
    <header class="slide-head">
      <div class="title-eyebrow">G6 · Interaction ② + Tonight first step</div>
      <h2 class="text-h1">找一段最痛流程，<br/>寫成 <strong class="ink-accent">自動化機會卡</strong></h2>
      <p class="text-lead ink-secondary">現場先用 GPT / LINE OA 幫你追問；今晚再用 20 分鐘把它整理成可檢查、可交給人的 30% MVP。</p>
    </header>

    <div class="opp-card-layout opp-card-layout--merged">
      <div class="opp-flow" aria-label="自動化機會探索四步">
        <article class="opp-phase" data-phase="1">
          <div class="opp-phase__num">01 · Pick</div>
          <h3>選一件重複工作</h3>
          <p>找你每週都在做、跨工具搬資料、錯誤代價明確的一段流程。</p>
          <div class="opp-phase__fields">例：詢價信 → 報價草稿；報名回覆 → 出席表</div>
        </article>
        <article class="opp-phase" data-phase="2">
          <div class="opp-phase__num">02 · Diagnose</div>
          <h3>讓 GPT 追問流程</h3>
          <p>把痛點丟給診斷 workflow：觸發、輸入、手動步驟、輸出、失敗代價。</p>
          <div class="opp-phase__fields">觸發 / 輸入 / 3 個人工步驟 / 最後輸出</div>
        </article>
        <article class="opp-phase opp-phase--guardrail" data-phase="3">
          <div class="opp-phase__num">03 · Verify</div>
          <h3>先定義怎麼檢查</h3>
          <p>不要問 AI 準不準；先寫「我怎麼知道它錯了」。</p>
          <div class="opp-phase__fields">檢查規則 / 失敗代價 / 需要留下的 log</div>
        </article>
        <article class="opp-phase opp-phase--mvp" data-phase="4">
          <div class="opp-phase__num">04 · 30% MVP</div>
          <h3>只做 draft / check / alert</h3>
          <p>第一版不要全自動；人類核准後才送出或執行。</p>
          <div class="opp-phase__fields">誰審 / 何時接手 / 什麼情況不自動執行</div>
        </article>
      </div>

      <aside class="opp-takeaway opp-takeaway--links">
        <div class="opp-takeaway__label">Try it now</div>
        <div class="opp-takeaway__rule">
          <span>第一步只有一件事</span>
          <strong>用 20 分鐘，把一件工作寫成一張自動化機會卡。</strong>
        </div>
        <div class="opp-links">
          <a class="opp-link-card" href="https://cctuan-n8n.hf.space/workflow/q73RHPDUdtCHOMmA" target="_blank" rel="noreferrer">
            <span>Workflow</span>
            <strong>調查需求的 n8n workflow</strong>
            <em>追問流程、輸入、輸出與風險</em>
          </a>
          <a class="opp-link-card" href="https://line.me/R/ti/p/@457yaxyt" target="_blank" rel="noreferrer">
            <span>LINE OA</span>
            <strong>打開自動化機會診斷</strong>
            <em>用手機直接開始對話</em>
          </a>
        </div>
        <div class="opp-next-steps">
          <div><strong>5 min</strong><span>圈一件重複工作</span></div>
          <div><strong>7 min</strong><span>寫觸發、輸入、步驟、輸出</span></div>
          <div><strong>5 min</strong><span>寫檢查規則與人審點</span></div>
          <div><strong>3 min</strong><span>決定 draft / check / alert</span></div>
        </div>
        <div class="opp-takeaway__note">做完這張卡，再決定要不要找工具。</div>
      </aside>
    </div>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這頁合併原本的互動 ② 與今晚第一步：先讓觀眾找到一段最痛、最值得 AI 化的流程，再把它整理成自動化機會卡。

現場流程：① 兩人互講 45s：最痛工作與手動 3 步 ② 用 workflow / LINE OA 追問 45s：觸發、輸入、輸出、風險 ③ 選第一版 20s：draft / check / alert ④ 講者收束 10s。

講者主收束句：**不是先問能不能全自動；是先找到哪段流程值得開始。第一版只要讓 AI 幫你省 30%、少出錯、留下可檢查輸出，就已經是好的自動化機會。**`
});
