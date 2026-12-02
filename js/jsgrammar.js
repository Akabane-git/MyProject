// js\jsgrammar.js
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
