// ==================================================
// 014_ランダム名前ピッカー / script.js
// 依存：#nameInput, #pickBtn, #clearBtn, #result
// ==================================================


// ---------- DOM参照 ----------
// TODO: 4要素を getElementById で取得
const nameInputEl = document.getElementById('nameInput'); // 名前入力ボックス
const pickBtnEl = document.getElementById('pickBtn'); // えらぶボタン
const clearBtnEl = document.getElementById('clearBtn'); // クリアボタン
const resultEl = document.getElementById('result'); // 結果


// ---------- ユーティリティ ----------
// テキストエリアの文字列を配列にする関数 getCandidates()
function getCandidates() {
  // テキスト全体を取得 
  const inputTextDom = nameInputEl.value;
  // 改行で分割して配列にする
  // "山田\n田中\n佐藤" → ["山田", "田中", "佐藤"]
  const inputLinesDom = inputTextDom.split("\n");
  // 前後の空白を削除
  const trimmedLinesDom = inputLinesDom.map(line => line.trim());
  // 空行を削除
  const resultNamesDom = trimmedLinesDom.filter(line => line !== "");

  return resultNamesDom;
}


// ---------- 「えらぶ」ボタン ----------
pickBtnEl.addEventListener('click', () => {
  const nameList = getCandidates(); // 入力から候補を取得

  if (nameList.length === 0) {
    resultEl.textContent = "結果：候補がありません";
  }

  // ランダムに番号を決める
  // Math.random() => Math.random()
  // Math.random() * nameList.length => Math.random() * nameList.length
  // Math.floor(...) => 小数点以下を切り捨て
  const randomIndex = Math.floor(Math.random() * nameList.length);

  // その番号に対応する名前を取り出す
  const pickedName = nameList[randomIndex];

  // 結果を表示
  resultEl.textContent = "結果：" + pickedName ;
});


/*
[DOM要素]…ずっと使う
nameInputEl => 名前入力ボックス
pickBtnEl   => えらぶボタン
clearBtnEl  => クリアボタン
resultEl    => 結果

[代入した定数]…getCandidates()の中だけで使う一時的な変数
※処理の途中でだけ必要。
inputTextDom    => テキスト全体
inputLinesDom   => 改行で分割した配列
trimmedLinesDom => 前後の空白を削除した配列
resultNamesDom  => 整理後の配列（最終的に return する値）

[えらぶ]
nameList    => 取得した候補
randomIndex => ランダムに付与された番号
pickedName  => 番号に対応した名前
*/


// ---------- 「クリア」ボタン ----------

clearBtnEl.addEventListener('click', () => {
  nameInputEl.value = "";
  resultEl.textContent = "結果：-";
});


