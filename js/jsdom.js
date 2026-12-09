// js/jsdom.js

const TITLE = "JavaScript DOM: Document Object Model";
let step = 0;
console.log(`=== ${TITLE} 読み込み開始 ===`);

// Sec01: DOMについて理解しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
DOM
`);

// Sec02: イベントリスナーを追加してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Event Listener
`);

const btnSec02 = document.querySelector('#sec02');
if (btnSec02) {
  btnSec02.addEventListener('click', () => {
    console.log('Clicked');
  });
}

// Sec03: textContentを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Text Content
`);

// Sec04: classListでスタイルを操作してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Class List
`);

// Sec05: classListでスタイルを切り替えよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Class Toggle
`);

// Sec06: querySelectorAll()で複数の要素を取得しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Query Selector All
`);

// Sec07: より複雑なセレクターを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Complex Selectors
`);

// Sec08: createElement()で要素を生成しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Create Element
`);

// Sec09: appendChild()、insertBefore()を使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Append & Insert
`);

// Sec10: 要素の追加、削除をしてみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Add & Remove
`);

// Sec11: フォーム部品の値にアクセスしてみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Form Input
`);

// Sec12: ドロップダウンリストの値にアクセスしよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Select Box
`);

// Sec13: ラジオボタンの値にアクセスしよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Radio Button
`);

// Sec14: チェックボックスの値にアクセスしよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Checkbox
`);

// Sec15: inputイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Input Event
`);

// Sec16: focus、blurイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Focus & Blur
`);

// Sec17: keydownイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Keydown Event
`);

// Sec18: mousemoveイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Mousemove Event
`);

// Sec19: submitイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Submit Event
`);

// Sec20: 属性の操作方法を確認しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Attributes
`);

// Sec21: style属性を操作してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Style Property
`);

// Sec22: 次のステップを確認しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Next Step
`);
