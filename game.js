// 請輸入 GuessGame() 開始
function GuessGame(min = 1, max = 100, maxTries = 10) {
  const getRandomInt = (a, b) => Math.floor(Math.random() * (b - a + 1)) + a;
  let secret = getRandomInt(min, max);
  let low = min, high = max, tries = 0;

  const howto = () =>
    `🎯 猜一個整數 (${low} ~ ${high})\n` +
    `剩餘次數：${maxTries - tries}\n` +
    `提示：輸入 q 可放棄，r 可重來。`;

  while (tries < maxTries) {
    const raw = prompt(howto());
    if (raw === null) { console.log("👋 已取消遊戲。"); return; }

    const s = String(raw).trim().toLowerCase();
    if (s === "q") { console.log(`🙈 放棄了！答案是 ${secret}`); return; }
    if (s === "r") { console.clear?.(); console.log("🔁 重新開始！"); return GuessGame(min, max, maxTries); }

    const n = Number(s);
    if (!Number.isInteger(n)) { alert("請輸入整數或 q 離開 / r 重來"); continue; }
    if (n < low || n > high) { alert(`請輸入 ${low} ~ ${high} 之間的整數`); continue; }

    tries++;

    if (n === secret) {
      alert(`🎉 恭喜答對！答案就是 ${secret}。\n你共猜了 ${tries} 次。`);
      if (confirm("要再來一局嗎？")) { console.log("🔁 開新局！"); return GuessGame(min, max, maxTries); }
      console.log("🏁 遊戲結束，再會！");
      return;
    }

    if (n < secret) {
      low = Math.max(low, n + 1);
      console.log(`📉 太小了！新的範圍：${low} ~ ${high}（剩餘 ${maxTries - tries} 次）`);
    } else {
      high = Math.min(high, n - 1);
      console.log(`📈 太大了！新的範圍：${low} ~ ${high}（剩餘 ${maxTries - tries} 次）`);
    }
  }

  alert(`💥 次數用完！答案是 ${secret}`);
  if (confirm("要再來一局嗎？")) { console.log("🔁 開新局！"); return GuessGame(min, max, maxTries); }
  console.log("🏁 遊戲結束，改天再戰～");
}

// 使用方式：
// GuessGame();              // 1~100，10 次
// GuessGame(1, 50, 7);      // 自訂範圍與次數
