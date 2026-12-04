// js/common.js

// 0. 共通<header></header>にナビゲーションを自動挿入
const header = document.querySelector('header');
if (header) {
  header.innerHTML = ` <h1>My Project</h1>
    <nav>
      <ul>
        <li><a href="index.html">Index</a></li>
        <li><a href="jsgrammar.html">JavaScript入門 基礎文法編</a></li>
        <li><a href="jsfunction.html">JavaScript入門 関数編</a></li>
        <li><a href="gitremote.html">Git/GitHUb入門 リモート編</a></li>
      </ul>
    </nav>
<pre><code>MyProject
 ├─ README.md
 ├─ .gitignore
 ├─ index.html
 ├─ jsgrammar.html
 ├─ jsfunction.html
 ├─ gitremote.html
 ├─ images
 │   ├─ forest.png
 │   └─ icon.png
 ├─ css
 │   ├─ style.css
 │   ├─ jsgrammar.css 
 │   ├─ jsfunction.css 
 │   ├─ gitremote.css 
 │   ├─ index.css
 │   └─ grid.css
 └─ js
     ├─ common.js 
     ├─ jsgrammar.js 
     ├─ jsfunction.js 
     ├─ gitremote.js 
     └─ main.js
</code></pre>`;
}


const footer = document.querySelector('footer');
if (footer) {
  footer.innerHTML = `
    <button type="button" class="footer">Back to Top</button>
  `;

  // ついでに一番上へスムーズに戻る動きも付けておくと便利！
  const backToTopBtn = footer.querySelector('.footer');
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}
 


// 1. Highlight.js 用の CSS を <head> に自動追加
const hljsCss = document.createElement('link');
hljsCss.rel = 'stylesheet';
hljsCss.href = 'https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@latest/build/styles/github.min.css';
document.head.appendChild(hljsCss);

// 2. <pre><code> 内の先頭・末尾の余分な空行を削除して整形
document.querySelectorAll('pre code').forEach((el) => {
  el.textContent = el.textContent.replace(/^\s*\n/, '').replace(/\n\s*$/, '');
});

// 3. Highlight.js 本体を自動追加し、読み込み完了後に色付けを実行
const hljsScript = document.createElement('script');
hljsScript.src = 'https://cdn.jsdelivr.net/gh/highlightjs/cdn-release@latest/build/highlight.min.js';
hljsScript.onload = () => {
  hljs.highlightAll();
};
document.head.appendChild(hljsScript);


