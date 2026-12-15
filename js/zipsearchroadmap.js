// js\zipsearchroadmap.js

const setText = (tag, text) => { tag.textContent = text; };

const TITLE = "Zip Search Roadmap";
let step = 0;
console.log(`=== ${TITLE} 読み込み開始 ===`);


// Sec01: 郵便番号検索ページを作ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Zip Search Roadmap Overview
`);
{
  const sec01 = document.querySelector('#sec01');
  const button = sec01.querySelector('button');
  const div = sec01.querySelector('div');
  const p = sec01.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
制作課題で提示された条件：
以下のapiを使って郵便番号に対応した住所を表示するページを作成すること。

https://zipcloud.ibsnet.co.jp/doc/api
  `;
}



// Sec02: 考えなくてはいけないこと（設計・要件の整理）
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Design Considerations
`);
{
  const sec02 = document.querySelector('#sec02');
  const button = sec02.querySelector('button');
  const div = sec02.querySelector('div');
  const p = sec02.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
【完成に向けて考えなくてはいけないこと】
1. 通信・データ取得（API連携）
　・fetch() を使った非同期通信の実装方法
　・APIからのレスポンス（JSON）の受け取り方

2. 入力（UI・バリデーション）
　・入力欄の形式（7桁一気か、3桁-4桁で分けるか）
　・半角数字と「-（ハイフン）」以外が入力されたときの処理
　・未入力や桁数不足のときのエラー処理
　・ページをひらいたときデフォルト値で入力formへ(focus();)

3. 出力・レイアウト（画面表示）
　・ページ全体のレイアウト構成
　・取得した住所（都道府県・市区町村・町域）の表示形式
　・該当する住所が複数あった場合、または0件だった場合の表示
　・どこに出力するか？
  `;
}


// Sec03: APIの仕組みの解明と、手持ちの技術・環境の確認
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
API Mechanics & Current Toolkit
`);
{
  const sec03 = document.querySelector('#sec03');
  const button = sec03.querySelector('button');
  const div = sec03.querySelector('div');
  const p = sec03.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
【APIの仕組みの解明と手持ちの技術・環境の確認】

1. APIリクエストの構造とデータ取得の仕組み
　・ドキュメント https://zipcloud.ibsnet.co.jp/doc/api を確認
　・ページ確認: リクエストURL
　　https://zipcloud.ibsnet.co.jp/api/search
　・例）郵便番号「7830060」で検索する場合
　　https://zipcloud.ibsnet.co.jp/api/search?zipcode=7830060
　・https://zipcloud.ibsnet.co.jp/api/search?zipcode=
　　これを定数ZIPURLで宣言し
　　ユーザーから受け取った7桁の数字（zipNum）を後ろに結合すれば目的のデータを取得できる

2. 手持ちの技術と今後の展開
　・fetch() と async / await を使った非同期通信の基本構文はすでに手元にある。
　・データの受け取り方と基本的な出力の仕組みは確立できているため、
　　あとはこの取得データをどう加工し、画面（HTML）へ反映させていくかが焦点となる。

3. 開発環境の独立性
　・本ページ専用のCSS・JSファイル（zipsearchroadmap.css / .js）を用意済みのため、
　　他のページや既存コードとスタイル・処理が競合する心配はない。
  `;

  // 手持ちの fetch 基本構文（ベースとなる型）
  const address = async () => {
    try {
      const response = await fetch(`https://xxx.xxx/xxx//xxx.json`);
      console.log(response);
      const users = await response.json();
      console.log(users);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };
}


// Sec04: Input Form & Button 入力フォームと送信ボタン
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Input Form & Button
`);
{
  const sec04 = document.querySelector('#sec04');
  const button = sec04.querySelector('button');
  const div = sec04.querySelector('div');
  const p = sec04.querySelector('p');
  const input = sec04.querySelector('input');
  const form = sec04.querySelector('form');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = "";
  input.addEventListener('focus', () => {
    p.textContent = '半角数字で入力 (-(ハイホン) 使用可能)';
  });
  input.addEventListener('blur', () => {
    p.textContent = '入力フォームをクリック';
  });
  sec04.querySelector('input').focus();
  input.placeholder = ' 例:783-0060';

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;
    if (zipNum === "") {
      p.textContent = 'Add Zip'; input.value = ""; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ""; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ""; return;
    }
    if (zipNum.length !== 7) {
      p.textContent = 'Error'; input.value = ""; return;
    }
    console.log(zipNum);
    p.textContent = `Input Zip Code: ${zipNum}`;
    input.value = "";
    input.placeholder = '';
  });

  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
  const sec04 = document.querySelector('#sec04');
  const button = sec04.querySelector('button');
  const div = sec04.querySelector('div');
  const p = sec04.querySelector('p');
  const input = sec04.querySelector('input');
  const form = sec04.querySelector('form');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = "";
  雑なものなら上の設定で終わりで、あとはforEachのtableで組む
  その形は、JS_Sampleで学習済み
  あとは入力条件を考える
  一片には無理なのでひとつづつ
  入力後の処理も考える
  弾く順番と、replaceの場所をまちがえない

  input.addEventListener('focus', () => {
    p.textContent = '半角数字で入力 (-(ハイホン) 使用可能)';
  });
  input.addEventListener('blur', () => {
    p.textContent = '入力フォームをクリック';
  });
  sec04.querySelector('input').focus();
  input.placeholder = ' 例:783-0060';

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;
    if (zipNum === "") {
      p.textContent = 'Add Zip'; input.value = ''; return; 
    }
    if (/[^!-~]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }

    zipNum = zipNum.replaceAll('-', '');

    if (/[^0-9]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    console.log(zipNum);
    p.textContent = \`Input Zip Code: \${zipNum}\`;
    input.value = "";
    input.placeholder = '';
  });

/[^!-~]/    パーツを4つに分解
/      /    この中が正規表現のルールという囲み記号
 [    ]     このカッコの中にある文字のどれか1文字というグループ指定
   !-~      文字コード表 !(33番) -(から) ~（126番）まで半角網羅の基本表現
  ^         反転!(NOT)でもいけるけど、二重にくるむのでややこしくなる
  `;
}



// Sec05: Input Check
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Input Check
`);
{
  const sec05 = document.querySelector('#sec05');
  const button = sec05.querySelector('button');
  const div = sec05.querySelector('div');
  const p = sec05.querySelector('p');
  const input = sec05.querySelector('input');
  const form = sec05.querySelector('form');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = '';
  let addressTable = '';
  input.addEventListener('focus', () => {
    p.textContent = '半角数字で入力 (-(ハイホン) 使用可能)';
  });
  input.addEventListener('blur', () => {
    p.textContent = '入力フォームをクリック';
  });
  sec05.querySelector('input').focus();
  input.placeholder = ' 例:783-0060';

  form.addEventListener('submit', (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;
    if (zipNum === '') {
      p.textContent = 'Add Zip'; input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    console.log(zipNum);
    p.textContent = `Input Zip Code: ${zipNum}`;
    input.value = '';
    input.placeholder = '';
    zipSerch();
    console.log(addressTable);
  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      console.log(response);
      addressTable = await response.json();
      console.log(addressTable);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };

  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
何もせずエンターorボタンクリック　Clear
全角入力 Clear
ここで -(ハイホン外し)
ここにきてるのは、半角英数記号(-以外)
数字のみ clear
入力が7桁か clear
入力後のフォームをきれいに clear

API送受信の書き方は決まっているので記述
fetch(\`\${zipUrl}\${zipNum}\`);でコンソールにて受取り成功
データの送られ方は
ドキュメント https://zipcloud.ibsnet.co.jp/doc/api を確認
に記述があるので、tableのkey(Column)を確認
ただし、そのままArrayで受け取れているので
あとはそのデータをどういう形にするか受け取った後に形にしていくか元を見て考える
  `;
}


// Sec06: 06. Response Data Check (True or False)
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
06. Response Data Check (True or False)
`);
{
  const sec06 = document.querySelector('#sec06');
  const button = sec06.querySelector('button');
  const div = sec06.querySelector('div');
  const p = sec06.querySelector('p');
  const input = sec06.querySelector('input');
  const form = sec06.querySelector('form');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = '';
  let addressTable = '';


  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
Sample check

Error Sample
(object)
{
	"message": "必須パラメータが指定されていません。",
	"results": null,
	"status": 400(500: API inside error )
}

Response Sample
(object)
{
	"message": null,
	"results": [
		{
			"address1": "北海道",
			"address2": "美唄市",
			"address3": "上美唄町協和",
			"kana1": "ﾎｯｶｲﾄﾞｳ",
			"kana2": "ﾋﾞﾊﾞｲｼ",
			"kana3": "ｶﾐﾋﾞﾊﾞｲﾁｮｳｷｮｳﾜ",
			"prefcode": "1",
			"zipcode": "0790177"
		},
		{
			"address1": "北海道",
			"address2": "美唄市",
			"address3": "上美唄町南",
			"kana1": "ﾎｯｶｲﾄﾞｳ",
			"kana2": "ﾋﾞﾊﾞｲｼ",
			"kana3": "ｶﾐﾋﾞﾊﾞｲﾁｮｳﾐﾅﾐ",
			"prefcode": "1",
			"zipcode": "0790177"
		}
	],
	"status": 200
}

Response Sample Shorthand
(object)
 { 
   "(key)message": (value)null,
	 "(key)results": value((Array)[ {object}, {}, ...]),
	 "(key)status": (value)200
 }

受け取ったデータはそのまま残っているのだから
まずstatus: 200 || 300を弾く作業を行い
正常に入ったけど見つからなかったresutls = nullの排除も行う
あとは、resultsの.lengthを図りtableを作成しデータをいれて完成
  `;
}


// Sec07: Delete Error Data
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Delete Error Data
`);
{
  const sec07 = document.querySelector('#sec07');
  const button = sec07.querySelector('button');
  const div = sec07.querySelector('div');
  const p = sec07.querySelector('p');
  const input = sec07.querySelector('input');
  const form = sec07.querySelector('form');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = '';
  let addressTable = '';
  input.addEventListener('focus', () => {
    p.textContent = '000-0000等でError Check';
    // p.textContent = '半角数字で入力 (-(ハイホン) 使用可能)';
  });
  input.addEventListener('blur', () => {
    p.textContent = '000-0000等でError Check';
    // p.textContent = '入力フォームをクリック';
  });
  sec07.querySelector('input').focus();
  input.placeholder = ' 例:000-0000';
  // input.placeholder = ' 例:783-0060';

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;
    if (zipNum === '') {
      p.textContent = 'Add Zip'; input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    console.log(zipNum);
    p.textContent = `Input Zip Code: ${zipNum}`;
    input.value = '';
    input.placeholder = '';
    await zipSerch();
    console.log(addressTable);
    statusCheck(addressTable);
  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      console.log(response);
      addressTable = await response.json();
      console.log(addressTable);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };

  const statusCheck = (data) => {
    if (data.status === 400 || data.status === 500) {
      p.textContent = `Status Error`;
      input.value = '';
      addressTable = '';
      return;
    }
    if (data.results === null) {
      p.textContent = `Null Error`;
      input.value = '';
      addressTable = '';
      return;
    }


  };


  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `

  `;
}

// Sec08: Create Address Table
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Create Address Table
`);
{
  const sec08 = document.querySelector('#sec08');
  const button = sec08.querySelector('button');
  const div = sec08.querySelector('div');
  const p = sec08.querySelector('p');
  const resultTable = sec08.querySelector('.result-table');
  const input = sec08.querySelector('input');
  const form = sec08.querySelector('form');
  const span = sec08.querySelector('span');
  const tbody = sec08.querySelector('tbody');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = '';
  let addressTable = '';
  let finalData = '';

  input.addEventListener('focus', () => {
    p.textContent = '半角数字で入力 (-(ハイホン) 使用可能)';
  });
  input.addEventListener('blur', () => {
    p.textContent = '入力フォームをクリック';
  });
  input.focus();
  input.placeholder = ' 例:783-0060';

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;
    if (zipNum === '') {
      p.textContent = 'Add Zip'; input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      p.textContent = 'Error'; input.value = ''; return;
    }
    console.log(zipNum);
    p.textContent = `Input Zip Code: ${zipNum}`;
    input.value = '';
    input.placeholder = '';
    await zipSerch();
    console.log(addressTable);
    statusCheck(addressTable);

    zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;
    span.textContent = `Zip Code : ${zipNum}`;

    createTable(addressTable.results);

  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      console.log(response);
      addressTable = await response.json();
      console.log(addressTable);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };

  const statusCheck = (data) => {
    if (data.status === 400 || data.status === 500) {
      p.textContent = `Status Error`;
      input.value = '';
      addressTable = '';
      return;
    }
    if (data.results === null) {
      p.textContent = `Null Error`;
      input.value = '';
      addressTable = '';
      return;
    }
  };

  const createTable = (data) => {
    finalData = '';
    data.forEach((item) => {
      finalData += `
        <tr>
          <td>${item.address1}</td>
          <td>${item.address2}</td>
          <td>${item.address3}</td>
        </tr>
      `;
    });
    tbody.innerHTML = finalData;
  };

  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
Response Sample Shorthand
(object)
 { 
   "(key)message": (value)null,
	 "(key)results": value((Array)[ {object}, {}, ...]),
	 "(key)status": (value)200
 }

object.results.value(Array[{}, {}, ... ]) 
{}=
  {
    "address1": "北海道",
    "address2": "美唄市",
    "address3": "上美唄町南",
    "kana1": "ﾎｯｶｲﾄﾞｳ",
    "kana2": "ﾋﾞﾊﾞｲｼ",
    "kana3": "ｶﾐﾋﾞﾊﾞｲﾁｮｳﾐﾅﾐ",
    "prefcode": "1",
    "zipcode": "0790177"
  },
郵便番号: 783 - 0060  (zipNums.splice(2, 0, '-');)
address1  address2    adress3
[ 県 ]    [市区町村]  [ 町域 ]
北海道      美唄市    上美唄町南
   |          |           |

高さも確定し、表現の仕方も決まったので取り出して完成
エラー等はここに来るまでにすべて処理済
  `;
}



// Sec09: Fix: Change all display text to Japanese
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Fix: Change all display text to Japanese
`);
{
  const sec09 = document.querySelector('#sec09');
  const button = sec09.querySelector('button');
  const div = sec09.querySelector('div');
  const p = sec09.querySelector('p');
  const resultTable = sec09.querySelector('.result-table');
  const input = sec09.querySelector('input');
  const form = sec09.querySelector('form');
  const span = sec09.querySelector('span');
  const tbody = sec09.querySelector('tbody');
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
  let zipNum = '';
  let addressTable = '';
  let finalData = '';

  input.addEventListener('focus', () => setText(p, text01));
  input.addEventListener('blur', () => setText(p, text02));
  input.focus();
  input.placeholder = text03;

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // リロード禁止
    zipNum = input.value;

    if (zipNum === '') {
      setText(p, text04); input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      setText(p, text05); input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      setText(p, text06); input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      setText(p, text07); input.value = ''; return;
    }

    setText(p, `${text08}: ${zipNum}`);
    input.value = '';
    input.placeholder = '';
    await zipSerch();
    statusCheck(addressTable);

    zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;
    setText(span, `${text09}${zipNum}`);

    createTable(addressTable.results);

  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      addressTable = await response.json();
    } catch (err) { }
  };

  const statusCheck = (data) => {
    if (data.status === 400 || data.status === 500) {
      setText(p, text10);
      input.value = '';
      addressTable = '';
      return;
    }
    if (data.results === null) {
      setText(p, text11);
      input.value = '';
      addressTable = '';
      return;
    }
  };

  const createTable = (data) => {
    finalData = '';
    data.forEach((item) => {
      finalData += `
        <tr>
          <td>${item.address1}</td>
          <td>${item.address2}</td>
          <td>${item.address3}</td>
        </tr>
      `;
    });
    tbody.innerHTML = finalData;
  };

  // div.innerHTML = `<pre><code></code></pre>`;
  // div.querySelector('code').textContent = ` テンプレートリテラル `
}



// Sec10: 修正:入力時にエンターを即連打された場合とみやすい表現方法
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
修正:入力時にエンターを即連打された場合とみやすい表現方法
`);
{
  const sec10 = document.querySelector('#sec10');
  const button = sec10.querySelector('button');
  const div = sec10.querySelector('div');
  const p = sec10.querySelector('p');
  const resultTable = sec10.querySelector('.result-table');
  const input = sec10.querySelector('input');
  const form = sec10.querySelector('form');
  const span = sec10.querySelector('span');
  const table = sec10.querySelector('table');
  const tbody = sec10.querySelector('tbody');

  let zipNum = '';
  let addressTable = '';
  let finalData = '';
  let isSearching = false;

  
  input.addEventListener('focus', () => setText(p, text01));
  input.addEventListener('blur', () => setText(p, text02));
  input.focus();
  input.placeholder = text03;

  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // リロード禁止
    if (isSearching) { return; }

    zipNum = input.value;

    if (zipNum === '') {
      setText(p, text04); input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      setText(p, text05); input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      setText(p, text06); input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      setText(p, text07); input.value = ''; return;
    }

    isSearching = true;
    setText(p, `${text08}: ${zipNum}`);
    input.value = '';
    input.placeholder = '';

    await zipSerch();

    statusCheck(addressTable);
    isSearching = false;

    zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;

    createTable(addressTable.results);

  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      addressTable = await response.json();
    } catch (err) { }
  };

  const statusCheck = (data) => {
    if (data.status === 400 || data.status === 500) {
      setText(p, text10);
      input.value = '';
      addressTable = '';
      return;
    }
    if (data.results === null) {
      setText(p, text11);
      input.value = '';
      addressTable = '';
      return;
    }
  };

  const createTable = (data) => {
    const theadHtml = `
    <thead>
      <tr>
        <th colspan="3">${text09}${zipNum}</th>
      </tr>
      <tr>
        <th>都道府県</th>
        <th>市区町村</th>
        <th>町域</th>
      </tr>
    </thead>
  `;

    let rowsHtml = '';
    data.forEach((item) => {
      rowsHtml += `
      <tr>
        <td>${item.address1}</td>
        <td>${item.address2}</td>
        <td>${item.address3}</td>
      </tr>
    `;
    });

    table.innerHTML = `${theadHtml}<tbody>${rowsHtml}</tbody>`;

    createImageMap(zipNum);

  };

  const createImageMap = (num) => {
    num = num.replace('-', '');

    const targetUrl = `${mapUrl}${num}`;

    div.innerHTML = `<a href="${targetUrl}" target="_blank" rel="noopener noreferrer">${text12}</a>`;

    const link = div.querySelector('a');
    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(
        targetUrl,
        'mapWindow',
        'width=800,height=650,left=600,top=200,noopener,noreferrer'
      );
    });
  };
  // div.innerHTML = `<pre><code></code></pre>`;
  // div.querySelector('code').textContent = ` テンプレートリテラル `
}





// js\zipsearchroadmap.js
// Sec11: Proper UI Output and Preventing Validation Issues
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Proper UI Output and Preventing Validation Issues
`);
{
  const sec11 = document.querySelector('#sec11');

  const searchBtn = sec11.querySelector('#searchBtn');
  const saveHistoryBtn = sec11.querySelector('#saveHistoryBtn');
  const clearBtn = sec11.querySelector('#clearBtn');
  const deleteHistoryBtn = sec11.querySelector('#deleteHistoryBtn');
  const select = sec11.querySelector('select');
  const div = sec11.querySelector('div');
  const p = sec11.querySelector('p');
  const resultTable = sec11.querySelector('.result-table');
  const input = sec11.querySelector('input');
  const form = sec11.querySelector('form');
  const span = sec11.querySelector('span');
  const table = sec11.querySelector('table');
  const tbody = sec11.querySelector('tbody');
  const article = sec11.querySelector('article')

  let isSearching = false;
  let hasCreated = false;
  let zipNum = '';
  let addressTable = '';
  let countEnter = 0;
  let rapids = [];
  let tableHeadPart = '';
  let tableBodyPart = '';
  let tableComplete = '';
  let googleMapUrl = ''
  let searchHistory = '';

  input.addEventListener('focus', () => setText(p, text01));
  input.addEventListener('blur', () => setText(p, text02));
  input.focus();
  input.placeholder = text03;

select.innerHTML = `
  <option value="" disabled selected>== 例: 複数の住所が出てくる郵便番号 ==</option>
  <option value="0493521"> 0493521 </option>
  <option value="4520961"> 4520961 </option>
  <option value="0294205"> 0294205 </option>
  <option value="" disabled>== 例: 郵便番号に対して一つの住所 ==</option>
  <option value="1000001">1000001</option>
  <option value="1500001">1500001</option>
  <option value="1600022">1600022</option>
`;

  const checkRapid = (e) => {
    if (e.key !== 'Enter') { return; }
    const now = Date.now();
    rapids = rapids.filter((time) => now - time <= 1000);
    rapids.push(now);
    countEnter = rapids.length;
  };

  form.addEventListener('keydown', checkRapid);
  form.addEventListener('submit', async (e) => {
    e.preventDefault(); // リロード禁止
    if (isSearching) { return; }

    zipNum = input.value;

    if (zipNum === '') {
      if (countEnter >= 4) { alert(text14); countEnter = 0; }
      if (hasCreated) { setText(p, text13); input.value = ''; return; }
      setText(p, text04); input.value = ''; return;
    }
    if (/[^!-~]/.test(zipNum)) {
      setText(p, text05); input.value = ''; return;
    }

    zipNum = zipNum.replaceAll("-", "");

    if (/[^0-9]/.test(zipNum)) {
      setText(p, text06); input.value = ''; return;
    }
    if (zipNum.length !== 7) {
      setText(p, text07); input.value = ''; return;
    }

    isSearching = true;
    setText(p, `${text08}: ${zipNum}`);
    input.value = '';
    input.placeholder = '';

    await zipSerch();
    statusCheck(addressTable);

    isSearching = false;

    zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;

    createTable(addressTable.results);
  });

  const zipSerch = async () => {
    try {
      const response = await fetch(`${zipUrl}${zipNum}`);
      addressTable = await response.json();
    } catch (err) { }
  };
  const statusCheck = (data) => {
    if (data.status === 400 || data.status === 500) {
      setText(p, text10);
      input.value = '';
      addressTable = '';
      return;
    }
    if (data.results === null) {
      setText(p, text11);
      input.value = '';
      addressTable = '';
      return;
    }
  };

  const buildGoogleMapUrl = (num) => {
    const cleanNum = num.replaceAll('-', '').replaceAll(' ', '');
    googleMapUrl = `${mapUrl}${cleanNum}`;
  };

  const bindMapClick = () => {
    const link = article.querySelector('a');
    if (!link) { return; }

    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(
        googleMapUrl,
        'mapWindow',
        'width=800,height=650,left=600,top=200,noopener,noreferrer'
      );
    });
  };

    const bindMapClick2 = () => {
    const link = div.querySelector('a');
    if (!link) { return; }

    link.addEventListener('click', (e) => {
      e.preventDefault();
      window.open(
        googleMapUrl,
        'mapWindow',
        'width=800,height=650,left=600,top=200,noopener,noreferrer'
      );
    });
  };

  const createTable = (data) => {
    buildGoogleMapUrl(zipNum);

    tableHeadPart = `
      <table>
        <thead>
          <tr>
            <th colspan="3">${text09}${zipNum}</th>
          </tr>
          <tr>
            <th>都道府県</th>
            <th>市区町村</th>
            <th>町域</th>
          </tr>
        </thead>
    `;

    tableBodyPart = '<tbody>';
    data.forEach((item) => {
      tableBodyPart += `
        <tr>
          <td>${item.address1}</td>
          <td>${item.address2}</td>
          <td>${item.address3}</td>
        </tr>
      `;
    });

    tableBodyPart += `
        <tr>
          <td colspan="3">
            <a href="${googleMapUrl}" target="_blank" rel="noopener noreferrer">${text12}</a>
          </td>
        </tr>
      </tbody></table>
    `;

    tableComplete = `${tableHeadPart}${tableBodyPart}`;
    article.innerHTML = tableComplete;

    bindMapClick();
    
    hasCreated = true;
  };

clearBtn.addEventListener('click', () => {
  if (!article.innerHTML.trim()) {alert(text16); input.focus(); return; }
  article.innerHTML = '';
  p.textContent = '';
  input.value = '';
  input.placeholder = text03;

  hasCreated = false;
  zipNum = '';
  addressTable = '';
  tableHeadPart = '';
  tableBodyPart = '';
  tableComplete = '';
  googleMapUrl = '';

  input.focus();
});
saveHistoryBtn.addEventListener('click', () => {
  if (!tableComplete) { alert(text15); return; }
  searchHistory += tableComplete;
  div.innerHTML = searchHistory;
  tableComplete = '';
  bindMapClick2();
});
deleteHistoryBtn.addEventListener('click', () => {
  if (!div.innerHTML.trim()) { alert(text17); input.focus(); return; }
  searchHistory = '';
  div.innerHTML = '';
});
  // div.innerHTML = `<pre><code></code></pre>`;
  // div.querySelector('code').textContent = ` テンプレートリテラル `
}