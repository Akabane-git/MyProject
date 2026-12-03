// js\jsgrammar.js

document.querySelectorAll('pre code').forEach((el) => {
  el.textContent = el.textContent.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
});

hljs.highlightAll();

const TITLE = "JS基礎文法編";
let step = 0; // ++step で 1 から始まるように 0 スタートにしておくと便利！
console.log(`=== ${TITLE} 読み込み開始 ===`);

// #1 学習の道のり 
console.log(`[${TITLE} #${++step}] \nスタート！`);

// #2 alert(100); html記述不要dでブラウザそのものに効きポップアップalert 
console.log(`[${TITLE} #${++step}] \nポップアップ`);

// #3 console.log(100); html記述不要でコンソールにlog
console.log(`[${TITLE} #${++step}] \nコンソールログ`);

// #4 console.log(100);での数値表現
console.log(`[${TITLE} #${++step}] \nいろいろな表記`);

// #5 コメント(メモ書き)について
console.log(`[${TITLE} #${++step}] \nコメントで忘れないように`);

// #6 cosole.log()で計算しよう
console.log(`[${TITLE} #${++step}] \nJavaでもよくやる計算`);

// #7 定数 constの宣言
console.log(`[${TITLE} #${++step}] \n定数constの宣言`);
const price = 150;
const rate = 1.1;
console.log(`
  const price = 150;
  個数:120個
  const rate = 10%
  constは Javaの finalと同じ
  `);
console.log(price * 120 * rate);

// #8 変数 letの宣言
console.log(`[${TITLE} #${++step}] \n変数letの宣言`);

// #9 宣言に使える文字
console.log(`[${TITLE} #${++step}] \n宣言に使える文字など`);

// #10 よくやるよ
console.log(`[${TITLE} #${++step}] \nJavaでもよくやる X = X +1 など`);

// #11 文字を出してみよう
console.log(`[${TITLE} #${++step}] \n文字列の表示 など`);

// #12 文字列操作
console.log(`[${TITLE} #${++step}] \n文字列操作`);
const fname = 'Taro';
const lname = 'Yamada';
console.log('My name is ' + fname + ' ' + lname + ', call me ' + fname + '!');
 console.log(`My name is ${fname} ${lname}, call me ${fname}!`);


// js\jsgrammar.js
// #13 数値や文字の扱いを意識してみる
console.log(`[${TITLE} #${++step}] \n数値や文字の扱いを意識する`);

console.log(`
 const n = prompt('Any number?');
 console.log('そのまま足す（文字扱い）:', n + 10);
 console.log('Number() で数値化:', Number(n) + 10);
`);
function runNumberCheck() {
  const n = prompt('Any number + 10');
  console.log('そのまま足す（文字扱い）:', n + 10);
  console.log('Number() で数値化:', Number(n) + 10);
}
const btn13 = document.getElementById('runPrompt13');
if (btn13) {
  btn13.addEventListener('click', runNumberCheck);
}

// #14 IF
console.log(`[${TITLE} #${++step}] \nIF`);

// #15 IF-2
console.log(`[${TITLE} #${++step}] \nIF-2`);
function runScoreCheck() {
  const score = Number(prompt('score?'));
  if (score >= 90) {
    console.log('A!');
  } else {
    console.log('not A');
  }
}
const btn15 = document.getElementById('runIf15');
if (btn15) {
  btn15.addEventListener('click', runScoreCheck);
}

// #16 If else if else ...
console.log(`[${TITLE} #${++step}] \nif else if else`);

function runGradeCheck() {
  const score = Number(prompt('score?'));
  if (score >= 90) {
    console.log('A!');
  } else if (score >= 80) {
    console.log('B');
  } else if (score >= 70) {
    console.log('C');
  } else {
    console.log('default or your input mistakes');
  }
}

const btn16 = document.getElementById('runIf16');
if (btn16) {
  btn16.addEventListener('click', runGradeCheck);
}

// #17 switch, case
console.log(`[${TITLE} #${++step}] \nswitch(条件){ case`);

function runSignalCheck() {
  const color = prompt('signal color');

  switch (color) {
    case 'red': console.log('Stop!'); break;
    case 'yellow': console.log('Slow down!'); break;
    case 'blue':
    case 'green': console.log('Go!'); break;
    default: console.log('Wrong color'); break;
  }
}

const btn17 = document.getElementById('runSwitch17');
if (btn17) {
  btn17.addEventListener('click', runSignalCheck);
}

// #18 for(let i=0; i<3; i++){}
console.log(`[${TITLE} #${++step}] \nfor(条件){}`);

// #19 for(let i=0; i<3; i++){}
console.log(`[${TITLE} #${++step}] \nfor i<=3`);

function run19Sec() {
  for (let i = 0; i <= 3; i++) {
    console.log(`i=${i}: Hello!`);
  }
}
const btn19Sec = document.getElementById('19sec');
if (btn19Sec) {
  btn19Sec.addEventListener('click', run19Sec);
}

// #20 Nested for loop
console.log(`[${TITLE} #${++step}] \nNested for loop`);

function runSec20() {
  const taxrate = 1.1;
  for (let price = 150; price <= 160; price += 10) {
    console.log(`Price: ${price}`);
    for (let amount = 120; amount <= 140; amount += 10) {
      const total = price * amount * taxrate;
      console.log(`Amount: ${amount}`);
      console.log(`Rate: ${taxrate}`);
      console.log(`total: ${total}`);
    }
  }
}
const btnSec20 = document.getElementById('sec20');
if (btnSec20) {
  btnSec20.addEventListener('click', runSec20);
}

// #21 while(){}
console.log(`[${TITLE} #${++step}] \nWhile{}`);

// #22 do{}while();
console.log(`[${TITLE} #${++step}] \ndo{}while();`);

function runSec22() {
  let command;

  do {
    command = Number(prompt('Menu: any number or 0 to exit'));
    if (command === 0) {
      console.log('Exited');
    } else {
      console.log(`Menu ${command} processed`);
    }
  } while (command !== 0);
}

const btnSec22 = document.getElementById('sec22');
if (btnSec22) {
  btnSec22.addEventListener('click', runSec22);
}

// #23 break, continue
console.log(`[${TITLE} #${++step}] \nbreak, continue`);

function runSec23() {
  let amount = 100;
  for (let year = 1; year <= 30; year++) {
    amount *= 1.05;
    if (amount < 200) { continue; }
    if (amount > 300) { break; }
    console.log(`Year ${year}: ${amount}`);
  }
}
const btnSec23 = document.getElementById('sec23');
if (btnSec23) {
  btnSec23.addEventListener('click', runSec23);
}

// #24 Ternary operator (Conditional operator)(条件演算子(三項演算子))
console.log(`[${TITLE} #${++step}]
Ternary operator (Conditional operator)
条件演算子(三項演算子))`);

function runSec24() {
  const score = Number(prompt('score?'));
  const result = score > 80 ? 'A' : 'B';
  console.log(result);
}
const btnSec24 = document.getElementById('sec24');
if (btnSec24) { btnSec24.addEventListener('click', runSec24); }

// #25 Logical operator(論理演算子)
console.log(`[${TITLE} #${++step}]
Logical operator
論理演算子
`);

function runSec25(){
  const english = Number(prompt('English?'));
  const math = Number(prompt('Math?'));
  if(english >= 80 && math >= 80){ console.log('A'); }
  else{ console.log('B'); }
}
const btnSec25 = document.getElementById('sec25');
if (btnSec25) { btnSec25.addEventListener('click', runSec25); }

// #26 How scope works (スコープの仕組み)
console.log(`[${TITLE} #${++step}]
How scope works
スコープの仕組み)`);

// #27 Loading multiple scripts (複数のscriptの読み込み)
console.log(`[${TITLE} #${++step}]
Loading multiple scripts
複数のscriptの読み込み`);
