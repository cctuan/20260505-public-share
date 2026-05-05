window.registerSlide({
  title: "Prompt / Context / Harness",
  segment: "G3",
  html: `<div class="slide-padded pch-diagnosis-slide">
    <header class="slide-head">
      <div class="title-eyebrow">G3 · 1→100 三層診斷</div>
      <h2 class="text-h1">AI 不穩，不一定是 prompt 問題；<br/><strong class="ink-accent">先分清楚三層。</strong></h2>
    </header>

    <div class="pch-source-note">
      Harness Engineering 原文重點不是「補一句話」，而是替 AI 建一個能工作的系統：<strong>流程、工具、檢查點、回饋迴路</strong>。
    </div>

    <div class="framework-grid" data-cols="3">
      <div class="framework-cell" data-tone="evidence">
        <div class="framework-cell__num">Prompt</div>
        <h4 class="framework-cell__title">怎麼交代這一次</h4>
        <p class="framework-cell__definition">目標、格式、語氣、範例、成功標準。</p>
        <div class="example-pair example-pair--bad"><span>現象</span>答案太泛、格式不對、語氣不像你。</div>
        <div class="example-pair example-pair--good"><span>補強</span>加一個好範例 + 明確輸出格式。</div>
      </div>
      <div class="framework-cell" data-tone="accent">
        <div class="framework-cell__num">Context</div>
        <h4 class="framework-cell__title">它知道哪些背景</h4>
        <p class="framework-cell__definition">規則、名單、歷史紀錄、過去案例。</p>
        <div class="example-pair example-pair--bad"><span>現象</span>句子對，但不知道你們社的規矩。</div>
        <div class="example-pair example-pair--good"><span>補強</span>固定一包「活動資料包」。</div>
      </div>
      <div class="framework-cell" data-tone="risk">
        <div class="framework-cell__num">Harness</div>
        <h4 class="framework-cell__title">讓它工作的自動流程</h4>
        <p class="framework-cell__definition">觸發、工具、輸出位置、審核點、log。</p>
        <div class="example-pair example-pair--bad"><span>現象</span>AI 會寫，但每次都要你手動搬來搬去。</div>
        <div class="example-pair example-pair--good"><span>補強</span>信件進來 → AI 整理 → Sheet → 人審 → 再寄出。</div>
      </div>
    </div>

    <div class="pch-action-line">
      <strong>扶輪社今晚的版本：</strong>Prompt 卡 + 活動資料包 + 一條自動流程：回覆進來 → AI 整理 → 寫入 Sheet → 秘書長審核後送出。
    </div>

    <p class="slide-footnote">參考：Martin Fowler Harness Engineering、Anthropic Building effective agents / Harness design、OpenAI Harness Engineering。此頁是演講版轉譯，不是原文分類。</p>
  </div>
  <div class="slide-footer-bar"></div>`,
  notes: `這張要用「症狀診斷」講，不要只講名詞。先講結論：**它和 Harness Engineering 有關，但不能講成 Fowler / Anthropic 原文就是 Prompt→Context→Harness 三階段。**

研究後的準確邊界：
- Martin Fowler / Thoughtworks：harness 在 coding agent 脈絡裡，是 model 之外的控制系統；重點是 guides（feedforward，事前引導）與 sensors（feedback，事後檢查）。Context engineering 是讓 guides/sensors 能被 agent 取得的一種方法，不是和 harness 完全平行的另一層。
- Anthropic Building effective agents：建議先用最簡單方案；workflow 適合明確路徑，agents 需要 tools、ground truth、checkpoint、human feedback、sandbox/guardrails。
- Anthropic Harness design / OpenAI Harness Engineering：都在講 coding agents 的環境、回饋迴路、控制系統與可觀測性；不是在教一般人直接建立全自動公司。

所以這張的安全講法是：**我借用工程界的 harness 概念，把它翻成非技術版診斷法。Prompt 是你這一次怎麼交代；Context 是它知道哪些背景；Harness 是你替它搭好的自動流程與檢查回路。**

三層清楚分開：
1. Prompt 是「這一次怎麼交代」：角色、目標、格式、語氣、範例。症狀是答案太泛、格式不對、語氣不像你。改善：加好範例、加輸出格式、加評分標準。
2. Context 是「它知道哪些背景」：規則、名單、歷史紀錄、成功案例。症狀是句子對，但不知道你們社的規矩。改善：固定資料包，不要每次從零描述。
3. Harness 是「讓它工作的自動流程」：觸發、工具、輸出位置、審核點、紀錄與回饋。症狀不是句子寫不好，而是每次都要你手動複製貼上、搬資料、追狀態。改善：讓信件或表單回覆進來後，AI 自動整理、寫入 Sheet、標記狀態、寄給秘書長審核，審核後才對外送出。

扶輪社翻譯：如果你要 AI 幫忙處理活動報名，不是只問「幫我寫通知」。你要有 Prompt 卡、活動資料包、審核流程三件事。先從最安全版本開始：AI 整理回覆與草稿，秘書長確認後才寄出。`
});
