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
    const target = document.querySelector('#btnSec03');
    if (target) {
      btnSec02.textContent = target.textContent;
    }
  });
}


// Sec03: textContentを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Text Content
`);

const btnSec03Event = document.querySelector('#btnSec03');
if (btnSec03Event) {
  btnSec03Event.addEventListener('click', () => {
      btnSec03Event.textContent = 'こんにちは';
      console.log('Hello -> こんにちは');
  });
}

// Sec04: classListでスタイルを操作してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Class List
`);

const btnSec04Event = document.querySelector('#btnSec04');
if (btnSec04Event) {
  btnSec04Event.addEventListener('click', () => {
      btnSec04Event.classList.add('pink-bg', 'red-border');
      btnSec04Event.classList.remove('green-color');
  });
}

// Sec05: classListでスタイルを切り替えよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Class Toggle
`);

const textSec05 = document.querySelector('#btnSec05_01');
const btnSec05 = document.querySelector('#btnSec05_02');
if (textSec05 && btnSec05) {
  btnSec05.addEventListener('click', () => {
    textSec05.classList.toggle('pink-bg');
  });
}


// Sec06: querySelectorAll()で複数の要素を取得しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Query Selector All
`);

const sec06Btn = document.querySelector('#sec06Btn');
const sec06Items = document.querySelectorAll('#sec06Ul li');
if (sec06Btn && sec06Items.length > 0) {
  sec06Btn.addEventListener('click', () => {
    sec06Items.forEach( (it) => {it.textContent = '変更';} );
  });
}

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

const sec10UlEvent = document.querySelector('#sec10Ul');
const sec10BtnEvent = document.querySelector('#sec10Btn');
if (sec10BtnEvent && sec10UlEvent) {
  sec10BtnEvent.addEventListener('click', () => {
    const liElement = document.createElement('li');
    liElement.textContent = 'Hanako';
    sec10UlEvent.appendChild(liElement);

    if(confirm('Sure?') === true){
      const secondLi = sec10UlEvent.children[1];
      if (secondLi) { secondLi.remove(); }
    }
  });
}


// Sec11: フォーム部品の値にアクセスしてみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Form Input
`);

const sec11 = document.querySelector('#sec11');
const sec11Btn = document.querySelector('#sec11Btn');
if(sec11Btn){
  sec11Btn.addEventListener('click', () => {
    const inputValue = sec11.querySelector('input').value;
    const inputText = sec11.querySelector('textarea').value;
    alert(`
      ${inputValue}
      ${inputText}
      `);
  });
}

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
