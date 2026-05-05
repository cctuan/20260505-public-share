window.registerSlide({
  title: "Harness 五件事",
  segment: "G3",
  html: `<div class="slide-padded harness-slide">
    <header class="slide-head">
      <div class="title-eyebrow">G3 · IAAVA → Harness</div>
      <h2 class="text-h1">這還不是完整 Harness，<br/><strong class="ink-accent">但已經是最小可用的受控流程。</strong></h2>
    </header>

    <div class="harness-thesis">
      <strong>Demo B 是 Harness-lite</strong>：不是完整 agent 平台，而是先把「觸發、工具、規則、檢查、接手、紀錄」六件事接起來。
    </div>

    <div class="framework-grid harness-grid" data-cols="5">
      <div class="framework-cell">
        <div class="framework-cell__num">01</div>
        <h4 class="framework-cell__title">Trigger</h4>
        <p class="framework-cell__definition">什麼事件啟動流程</p>
        <div class="framework-cell__anchor">Gmail label：詢價 / 報名 / 合作</div>
      </div>
      <div class="framework-cell">
        <div class="framework-cell__num">02</div>
        <h4 class="framework-cell__title">Tools</h4>
        <p class="framework-cell__definition">能讀哪裡、能寫哪裡</p>
        <div class="framework-cell__anchor">讀 Gmail；只寫 Sheet + 審核信</div>
      </div>
      <div class="framework-cell">
        <div class="framework-cell__num">03</div>
        <h4 class="framework-cell__title">Guides</h4>
        <p class="framework-cell__definition">規則與紅線先餵給它</p>
        <div class="framework-cell__anchor">報價區間、交期、付款/個資紅線</div>
      </div>
      <div class="framework-cell">
        <div class="framework-cell__num">04</div>
        <h4 class="framework-cell__title">Sensors</h4>
        <p class="framework-cell__definition">檢查輸出與狀態</p>
        <div class="framework-cell__anchor">金額 > 50k、缺資訊、逾時未審</div>
      </div>
      <div class="framework-cell">
        <div class="framework-cell__num">05</div>
        <h4 class="framework-cell__title">Gate + Log</h4>
        <p class="framework-cell__definition">人何時接手、事後怎麼追</p>
        <div class="framework-cell__anchor">老闆核准才寄；留下原因與版本</div>
      </div>
    </div>

    <div class="harness-bridge">
      <div><strong>接上一頁：</strong>IAAVA 把需求拆清楚。</div>
      <div><strong>這一頁：</strong>先做最小 harness，不宣稱全自動。</div>
      <div><strong>接下一頁：</strong>先省 30%，再逐步補 sensors。</div>
    </div>

    <p class="slide-footnote">
      參考脈絡：LangChain「Agent = Model + Harness」、Martin Fowler guides/sensors、Anthropic generator/evaluator + sprint contract、OpenAI feedback loops / control systems。
    </p>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這頁要先承認距離：Demo B 和真正成熟的 harness 有距離。它不是完整 agent 平台，不包含長任務 orchestration、獨立 evaluator、多輪自我修正、完整 observability。不要過度宣稱。

但它仍然是 harness 的最小形，因為它已經不只是 prompt：它有觸發、工具、規則、檢查訊號、人工接手點與紀錄。這就是把 AI 從聊天框移進受控流程的第一步。

這頁要修正：Harness 不是「五個管理名詞」，也不是 prompt 補強，而是 model 外面那套讓它能工作的系統。

研究後的準確定義：
- LangChain：Agent = Model + Harness。只要不是模型本身，像 state、tool execution、feedback loops、constraints、orchestration，都是 harness。
- Martin Fowler：在 coding agent 使用者脈絡，harness 的核心是 guides（事前引導）與 sensors（事後檢查 / 回饋），目標是減少監督但增加信任。
- Anthropic：長任務 harness 會把工作拆小、用 planner / generator / evaluator、用 sprint contract 定義 done，讓 evaluator 回饋 generator。
- OpenAI：harness engineering 是設計環境、feedback loops、control systems，讓 agent 能可靠完成工作。

所以對這場演講的非技術翻譯是：**IAAVA 把一封需求拆清楚；最小 harness 把這五格接成可運作、可檢查、可接手的流程。**

五件事這樣講：
1. Trigger：什麼事件啟動流程。不是人在 ChatGPT 貼信，而是 Gmail label / 表單回覆進來。
2. Tools：AI 能碰哪些工具、不能碰哪些工具。讀 Gmail，可以寫 Sheet，可以寄審核信；不直接 reply 客戶。
3. Guides：規則與紅線。報價區間、兩週交付風險、付款/個資/合約不能自動承諾。
4. Sensors：不是「輸出紀錄」，而是檢查訊號。金額超過 50k、缺資訊、逾時未審、信心不足，全部要被標出來。
5. Gate + Log：人何時接手，以及事後怎麼查。老闆核准才寄，Sheet 留下 AI 判斷、人工決策、時間與版本。

收束：第 21 頁跑的是 dry-run；第 22 頁解釋它只是 harness-lite；第 23 頁降溫：第一版只省 30%，不要追全自動。成熟 harness 是後面慢慢補 sensors、回饋迴路與更完整的觀測。`
});
