// js/common.js
// Highlight.js用の CSSを <head> に自動追加
const hljsCss = document.createElement('link');
hljsCss.rel = 'stylesheet';
hljsCss.href = 'https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@latest/build/styles/github.min.css';
document.head.appendChild(hljsCss);

// Highlight.js 本体を自動追加し、読み込み完了後に色付けを実行
const hljsScript = document.createElement('script');
hljsScript.src = 'https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@latest/build/highlight.min.js';
hljsScript.onload = () => {
  hljs.highlightAll();
};
document.head.appendChild(hljsScript);

// <pre><code> 内の先頭・末尾の余分な空行を削除して整形
document.querySelectorAll('pre code').forEach((el) => {
  el.textContent = el.textContent.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
});

// <header></header>にナビゲーションを自動挿入
const header = document.querySelector('header');
if (header) {
  header.innerHTML = `
  <h1>My Project</h1>
    <nav style="display: inline-block; vertical-align: top; margin-right: 32px;">
    <h2>Content</h2>
    <ul>
        <li><a href="index.html">Index</a></li>
        <li><a href="tags3.html">HTML Tag</a></li>
        <li><a href="jsgrammar.html">JavaScript Grammar</a></li>
        <li><a href="jsfunction.html">JavaScript function</a></li>
        <li><a href="jsdatastructure.html">JavaScript Data Structure</a></li>
        <li><a href="jsdom.html">JavaScript DOM: Document Object Model</a></li>
        <li><a href="jsfetchapi.html">JavaScript fetch API</a></li>
        <li><a href="jssample.html">JavaScript Sample</a></li>
        <li><a href="github.html">GitHub</a></li>
        <li><a href="zipsearchroadmap.html">Zip Search Roadmap</a></li>
        <li style="list-style: none;">
          <button id="console-btn" style="margin-top: 16px; padding: 6px 12px; cursor: pointer;"> Console </button>
        </li>
        <li style="list-style: none;">
          <button id="search-btn" style="margin-top: 16px; padding: 6px 12px; cursor: pointer;"> Zip Code Search </button>
        </li>
      </ul>
   </nav>
  <pre style="display: inline-block; vertical-align: top; margin-top: 0;">
  <code>MyProject
 ├─ README.md
 ├─ .gitignore
 ├─ index.html
 ├─ jsgrammar.html
 ├─ jsfunction.html
 ├─ jsdatastructure.html
 ├─ jsdom.html
 ├─ jsfetchapi.html
 ├─ zipsearchroadmap.html
 ├─ zipcodesearch.html
 ├─ jssample.html
 ├─ github.html
 │
 ├─ images
 │   ├─ forest.png
 │   └─ icon.png
 ├─ css
 │   ├─ style.css
 │   ├─ jsgrammar.css 
 │   ├─ jsfunction.css 
 │   ├─ jsdatastructure.css 
 │   ├─ jsdom.css 
 │   ├─ jsfetchapi.css 
 │   ├─ zipsearchroadmap.css
 │   ├─ jssample.css 
 │   ├─ github.css 
 │   ├─ index.css
 │   └─ grid.css
 └─ js
     ├─ common.js 
     ├─ jsgrammar.js 
     ├─ jsfunction.js 
     ├─ jsdatastructure.js 
     ├─ jsdom.js 
     ├─ jsfetchapi.js 
     ├─ zipsearchroadmap.js
     ├─ jssample.js 
     ├─ github.js 
     └─ main.js
     </code>
     </pre>
`;
  document.getElementById('console-btn').addEventListener('click', () => {
    alert('F12 または Ctrl + Shift + J でコンソールが開きます');
  });
  document.querySelector('#search-btn').addEventListener('click', () => {
    window.open(
      'zipcodesearch.html',
      'zipSearchWindow',
      'width=1000,height=600,top=100,left=100'
    );
  });
}


// <footer> </footer> に自動挿入
const footer = document.querySelector('footer');
if (footer) {
  footer.innerHTML = `
    <button type="button" class="top-btn-pos">▲</button>
    <button type="button" class="middle-btn-pos">〇</button>
    <button type="button" class="bottom-btn-pos">▼</button>
  `;
  const topBtn = footer.querySelector('.top-btn-pos');
  if (topBtn) {
    topBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }
  const middleBtn = footer.querySelector('.middle-btn-pos');
  if (middleBtn) {
    middleBtn.addEventListener('click', () => {
      window.scrollTo({ top: document.documentElement.scrollHeight / 2, behavior: 'smooth' });
    });
  }
  const bottomBtn = footer.querySelector('.bottom-btn-pos');
  if (bottomBtn) {
    bottomBtn.addEventListener('click', () => {
      window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });
    });
  }
}