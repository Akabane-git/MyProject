// js\fetchapi.js

const TITLE = "JavaScript Fetch API";
let step = 0;
console.log(`=== ${TITLE} 読み込み開始 ===`);

// Sec01: fetch APIを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Fetch API Overview
`);
{
  const sec01 = document.querySelector('#sec01');
  const button = sec01.querySelector('button');
  const div = sec01.querySelector('div');
  const p = sec01.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
• 非同期処理（ひどうきしょり）
　通信が終わるのを待っている間、画面が固まらないように裏側で通信しつつ
　他の作業を先に進める仕組み

• fetch()（フェッチ）
　JavaScriptから外部のサーバー（API）へアクセスし
　データを送受信するための標準命令

• JSON（ジェイソン）
　サーバーでのやり取りに使う世界共通のデータ形式（テキスト）
　見た目はJavaScriptのオブジェクト
　{ "key": "value" }とほぼ同じで、そのままプログラムで扱いやすい
  `;
}


// Sec02: 学習環境を整えよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Setup Environment
`);
{
  const sec02 = document.querySelector('#sec02');
  const button = sec02.querySelector('button');
  const div = sec02.querySelector('div');
  const p = sec02.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト02
  `;

  // function showHeader(){ console.log('header'); }
  // function showUsers(){ console.log('Users'); }
  // function showFooter(){ console.log('Footer'); }

  const showHeader = () => { console.log('Sec02: Header'); };
  const showUsers = () => { console.log('Sec02: Users'); };
  const showFooter = () => { console.log('Sec02: Footers'); };
  showHeader();
  showUsers();
  showFooter();

}


// Sec03: Promiseの性質を理解しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Promise
`);
{
  const sec03 = document.querySelector('#sec03');
  const button = sec03.querySelector('button');
  const div = sec03.querySelector('div');
  const p = sec03.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト03
  `;
}


// Sec04: fetch()でデータを取得してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Fetch Data
`);
{
  const sec04 = document.querySelector('#sec04');
  const button = sec04.querySelector('button');
  const div = sec04.querySelector('div');
  const p = sec04.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
https://dotinstall.github.io/setup/fetchapi/users.json
[
  {
    "userName": "Taro",
    "score": 70
  },
  {
    "userName": "Jiro",
    "score": 90
  },
  {
    "userName": "Saburo",
    "score": 80
  }
]

  const showHeader = () => { console.log('Sec04: Header'); };
  const showUsers = () => {
    const response = fetch(\`https://dotinstall.github.io/setup/fetchapi/users.json\`);
    console.log(response);
  };
  const showFooter = () => { console.log('Sec04: Footers'); };
  showHeader();
  showUsers();
  showFooter();
`;

  const showHeader = () => { console.log('Sec04: Header'); };
  const showUsers = () => {
    const response = fetch(`https://dotinstall.github.io/setup/fetchapi/users.json`);
    console.log(response);
  };
  const showFooter = () => { console.log('Sec04: Footers'); };
  showHeader();
  showUsers();
  showFooter();

}


// Sec05: async、awaitを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Async & Await
`);
{
  const sec05 = document.querySelector('#sec05');
  const button = sec05.querySelector('button');
  const div = sec05.querySelector('div');
  const p = sec05.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
  const showHeader = () => { console.log('Sec05: Header'); };
  const showUsers = async () => {
    const response = await fetch(\`https://dotinstall.github.io/setup/fetchapi/users.json\`);
    console.log(response);
    const users = await response.json();
    console.log(users);
  };
  const showFooter = () => { console.log('Sec05: Footers'); };
  showHeader();
  showUsers();
  showFooter();

// console output
(3) [{…}, {…}, {…}]
0:{userName: 'Taro', score: 70}
1:{userName: 'Jiro', score: 90}
2:{userName: 'Saburo', score: 80}
length:3
[[Prototype]]:Array(0)
  `;

  const showHeader = () => { console.log('Sec05: Header'); };
  const showUsers = async () => {
    const response = await fetch(`https://dotinstall.github.io/setup/fetchapi/users.json`);
    console.log(response);
    const users = await response.json();
    console.log(users);
  };
  const showFooter = () => { console.log('Sec05: Footers'); };
  showHeader();
  showUsers();
  showFooter();
}


// Sec06: try ... catchを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Try & Catch
`);
{
  const sec06 = document.querySelector('#sec06');
  const button = sec06.querySelector('button');
  const div = sec06.querySelector('div');
  const p = sec06.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
https://dotinstall.github.io/setup/fetchapi/invalid-users.json
[
  {
    userName: "Taro",   // ""の書き忘れ
    "score": 70
  },
  {
    "userName": "Jiro",
    "score": 90
  },
  {
    "userName": "Saburo",
    "score": 80
  }
]

  const showHeader = () => { console.log('Sec06: Header'); };
  const showUsers = async () => {
    try {
      const response = await fetch(\`https://dotinstall.github.io/setup/fetchapi/invalid-users.json\`);
      console.log(response);
      const users = await response.json();
      console.log(users);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };
  const showFooter = () => { console.log('Sec06: Footers'); };
  showHeader();
  showUsers();
  showFooter();

  `;

  const showHeader = () => { console.log('Sec06: Header'); };
  const showUsers = async () => {
    try {
      const response = await fetch(`https://dotinstall.github.io/setup/fetchapi/invalid-users.json`);
      console.log(response);
      const users = await response.json();
      console.log(users);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };
  const showFooter = () => { console.log('Sec06: Footers'); };
  showHeader();
  showUsers();
  showFooter();

}


// Sec07: 関数式で書き換えてみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Function Expression
`);
{
  const sec07 = document.querySelector('#sec07');
  const button = sec07.querySelector('button');
  const div = sec07.querySelector('div');
  const p = sec07.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト07
  `;

  const showHeader = () => { console.log('Sec07: Header'); };
  const showUsers = async () => {
    try {
      const response = await fetch(`https://dotinstall.github.io/setup/fetchapi/users.json`);
      console.log(response);
      const users = await response.json();
      console.log(users);
    } catch (err) {
      console.log('something went wrong getting user data');
      console.log('Error log: ' + err);
    }
  };
  const showFooter = () => { console.log('Sec07: Footers'); };
  showHeader();
  showUsers();
  showFooter();
}


// Sec08: .then()、.catch()を使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Then & Catch
`);
{
  const sec08 = document.querySelector('#sec08');
  const button = sec08.querySelector('button');
  const div = sec08.querySelector('div');
  const p = sec08.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト08
  `;
}
