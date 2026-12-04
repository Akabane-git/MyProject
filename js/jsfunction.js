// js\jsfunction.js

const TITLE = "JS関数編";
let step = 0; // ++step で 1 から始まるように 0 スタートにしておくと便利！
console.log(`=== ${TITLE} 読み込み開始 ===`);

// #1 Learning roadmap (学習の道のり)
console.log(`[${TITLE} #${++step}]
Learning roadmap
学習の道のり`);

// #2 Creating your first function (最初の関数作成)
console.log(`[${TITLE} #${++step}]
Creating your first function
最初の関数作成`);

function runFunc02() {
  function double(num) { return num * 2; }
  console.log(double(10));
  console.log(double(4) * 3);
}
const btnFunc02 = document.getElementById('func02');
if (btnFunc02) { btnFunc02.addEventListener('click', runFunc02); }

// #3 function flow(処理の流れ)
console.log(`[${TITLE} #${++step}]
Function Flow
処理の流れ`);

// #4 Functions without return values(返り値のない関数)
console.log(`[${TITLE} #${++step}]
Functions without return values
返り値のない関数`);

//#5 Understanding return(returnへの理解)
console.log(`[${TITLE} #${++step}]
Understanding return
returnへの理解`);

//#6 Default parameters(引数にデフォルト値を設定)
console.log(`[${TITLE} #${++step}]
Default parameters
引数にデフォルト値を設定`);

function runFunc06() {
  function calculateTotal(price = 100, amount = 1, rate = 1.1) {
    return price * amount * rate;
  }
  const inputPrice = prompt("price?(default: 100)");
  const inputAmount = prompt("amount?(default: 1)");
  const inputRate = prompt("rate?(default: 10%)");

  const price = (inputPrice === "" || inputPrice === null) ? undefined : Number(inputPrice);
  const amount = (inputAmount === "" || inputAmount === null) ? undefined : Number(inputAmount);
  const rate = (inputRate === "" || inputRate === null) ? undefined : Number(inputRate);

  console.log(calculateTotal(price, amount, rate));
}
const btnFunc06 = document.getElementById('func06');
if (btnFunc06) { btnFunc06.addEventListener('click', runFunc06); }

// #7 Early return with conditionals(条件分岐による早期リターン)
console.log(`[${TITLE} #${++step}]
Early return with conditionals
条件分岐による早期リターン
`);

function runFunc07() {
  function calculateTotal(price = 100, amount = 1, rate = 1.1) {

    if (amount >= 10) { return price * amount; } 
    return price * amount * rate;
  }
  const inputPrice = prompt("price?(default: 100)");
  const inputAmount = prompt("amount?(default: 1)");
  const inputRate = prompt("rate?(default: 10%)");

  const price = (inputPrice === "" || inputPrice === null) ? undefined : Number(inputPrice);
  const amount = (inputAmount === "" || inputAmount === null) ? undefined : Number(inputAmount);
  const rate = (inputRate === "" || inputRate === null) ? undefined : Number(inputRate);

  console.log(calculateTotal(price, amount, rate));
}
const btnFunc07 = document.getElementById('func07');
if (btnFunc07) { btnFunc07.addEventListener('click', runFunc07); }

// #8 How argument scope works (引数のスコープの仕組み)
console.log(`[${TITLE} #${++step}]
How argument scope works
引数のスコープの仕組み
`);

// #9 Wrap in a function (処理の関数化)
console.log(`[${TITLE} #${++step}]
#9 Wrap in a function
処理の関数化
`);

// #10 Function declaration, expression and anonymous function (関数, 関数式および無名関数)
console.log(`[${TITLE} #${++step}]
#10 Function declaration, expression and anonymous function
関数, 関数式および無名関数
`);


// #11 Arrow function (アロー関数)
console.log(`[${TITLE} #${++step}]
#11 Arrow function
アロー関数
`);

// #12 Higher-order functions and callback functions (関数を引数としてとる関数)
console.log(`[${TITLE} #${++step}]
#12 Higher-order functions and callback functions
関数を引数としてとる関数
`);
