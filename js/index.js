// js\main.js

// コンソールログの設定
const TITLE = "はじめてのJS";
let step = 1; // 最初の番号
console.log(`=== ${TITLE} 読み込み開始 ===`);

// はじめてのJS #2 虫眼鏡と入力ホーム
step++;
console.log(`[${TITLE} #${step}] \n虫眼鏡・入力フォームの準備完了`);

const search = document.getElementById('search'); // メガネアイコンの要素を取得
const input = document.getElementById('input');  // 入力フォームの要素を取得
search.addEventListener( 'click', () => {
  console.log(`[${TITLE} #2] \n 虫眼鏡がクリックされました \n -> 開きます`);
  input.classList.add('appear');
  input.focus();
} );
input.addEventListener('blur', () => {
  console.log(`[${TITLE} #2] \n フォーカスが外れました \n -> 閉じます`);
  input.classList.remove('appear');
});

// はじめてのJS #3 ハートと数値の増加
step++;
console.log(`[${TITLE} #${step}] \nハートカウンターの準備完了`);

let n = 0;
const heart = document.getElementById('heart');
const counter = document.getElementById('counter');
heart.addEventListener('click', () => {
  n++;
  console.log(`[${TITLE} #3] \nハートクリック (現在: ${n}回)`);
  if (n > 10) { heart.classList.add('large'); }
  counter.textContent = n;
});

// はじめてのJS #4 タブメニューを作ろう
step++;
console.log(`[${TITLE} #${step}] \nタブメニューの準備完了`);

const tabs = document.querySelectorAll('.tab-box .tabs li a');
const contents = document.querySelectorAll('.tab-box .content');
tabs.forEach(clickedItem => {
  clickedItem.addEventListener('click', e => {
    e.preventDefault();
    tabs.forEach(item => {
      item.classList.remove('active');
    });
    clickedItem.classList.add('active');
    contents.forEach(content => {
      content.classList.remove('active');
    });
    document.getElementById(clickedItem.dataset.id).classList.add('active');
  });
});


// はじめてのJS #5 データからの表生成
step++;
console.log(`[${TITLE} #${step}] \nデータからの表生成`);

const names = [
  "佐藤",
  "鈴木",
  "高橋",
  "田中",
  "伊藤",
  "渡辺",
  "山本",
  "木村",
  "吉田",
  "中村",
  "木村",
  "吉田",
  "小林",
  "加藤"
];
names.forEach((name, index) => {
  const tr = document.createElement("tr");
  const indexTd = document.createElement("td");
  indexTd.textContent = index + 1;
  const nameTd = document.createElement("td");
  nameTd.textContent = name;
  tr.appendChild(indexTd);
  tr.appendChild(nameTd);
  document.getElementById("names").appendChild(tr);
});
console.log(`[${TITLE} #5] \n${names.length}件のデータを表に追加完了`);

// はじめてのJS #6 注文金額・送料の自動計算
step++;
console.log(`[${TITLE} #${step}] \n注文金額・送料計算の準備完了`);

let total = 0;
let shipping;
const table = document.getElementById("items");
const totalSpan = document.getElementById("total");
const items = [
  { name: "Tシャツ", price: 1200 },
  { name: "カットシャツ", price: 4200 },
  { name: "チノパン", price: 3800 },
  { name: "ジーンズ", price: 5000 },
  { name: "靴下", price: 800 },
];

items.forEach((item) => {
  const tr = document.createElement("tr");
  const nameTd = document.createElement("td");
  const nameText = document.createTextNode(item.name);
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  checkbox.addEventListener("change", () => {
    if (checkbox.checked) {
      total += Number(item.price);
    } else {
      total -= Number(item.price);
    }

    if (total >= 5000 || total === 0) {
      shipping = 0;
    } else {
      shipping = 350;
    }
    totalSpan.textContent = (total + shipping).toLocaleString();
    console.log(`[${TITLE} #6] 選択変更 -> 商品小計: ${total}円 / 送料: ${shipping}円`);
  });

  const priceTd = document.createElement("td");
  priceTd.textContent = item.price.toLocaleString() + "円";

  nameTd.appendChild(checkbox);
  nameTd.appendChild(nameText);
  tr.appendChild(nameTd);
  tr.appendChild(priceTd);

  table.insertBefore(tr, table.rows[table.rows.length - 1]);
});



