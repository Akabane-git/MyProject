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
    sec06Items.forEach((it) => { it.textContent = '変更'; });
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

    if (confirm('Sure?') === true) {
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
if (sec11Btn) {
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
{
  const sec12 = document.querySelector('#sec12');
  const button = sec12.querySelector('button');
  const select = sec12.querySelector('select');
  const div = sec12.querySelector('div');
  if (button) {
    button.addEventListener('click', () => {
      const item = sec12.querySelector('select').value;
      alert(item);
    });
  }
  if (div) {
    div.innerHTML = `
      <pre>
        <code>
&lt;select>
  &lt;option value="red"> Red &lt;/option>
  &lt;option value="green"> Green &lt;/option>
  &lt;option value="blue"> Blue &lt;/option>
&lt;/select>
&lt;button> Select Button &lt;/button>
          
const sec12 = document.querySelector('#sec12');
const button = sec12.querySelector('button');
const select = sec12.querySelector('select');
const div= sec12.querySelector('div');
if(button){
  button.addEventListener('click', () => {
    const item = sec12.querySelector('select').value;
    alert(item);
  } );
}
        </code>
      </pre>
`;
  }
}

// Sec13: ラジオボタンの値にアクセスしよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Radio Button
`);
{
  const sec13 = document.querySelector('#sec13');
  const button = sec13.querySelector('button');
  const div = sec13.querySelector('div');
  if (button) {
    button.addEventListener('click', () => {
      const checkedRadio = sec13.querySelector('input[type="radio"]:checked');
      if (checkedRadio) {
        alert(checkedRadio.value);
      } else { alert('選択されていません'); }
    });
  }

  if (div) {
    div.innerHTML = `<pre><code></code></pre>`;
    div.querySelector('code').textContent = `
  <section id="sec13">
  <h3>13. Radio Button</h3>
  <div></div>
  <input type="radio" name="color" value="red"> Red
  <input type="radio" name="color" value="green"> Green
  <input type="radio" name="color" value="blue"> Blue
  <button> Radio Button </button>
</section>

const sec13 = document.querySelector('#sec13');
const button = sec13.querySelector('button');
const div = sec13.querySelector('div');
if (button) {
  button.addEventListener('click', () => {
    const checkedRadio = sec13.querySelector('input[type="radio"]:checked');
    if (checkedRadio) {
      alert(checkedRadio.value);
    } else {
      alert('選択されていません');
    }
  });
}
`;
  }

}


// Sec14: チェックボックスの値にアクセスしよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Checkbox
`);
{
  const sec14 = document.querySelector('#sec14');
  const button = sec14.querySelector('button');
  const div = sec14.querySelector('div');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec14">
  <h3>14. Check box</h3>
  <div></div>
  <input type="checkbox" value="red"> Red
  <input type="checkbox" value="green"> Green
  <input type="checkbox" value="blue"> Blue
  <button> CeckBox Button </button>
</section>

const sec14 = document.querySelector('#sec14');
const button = sec14.querySelector('button');
const div = sec14.querySelector('div');

if (button) {
  button.addEventListener('click', () => {
    const colors =[];
    sec14.querySelectorAll('input')
    .forEach( (checkbox) => {
      if (checkbox.checked === true){
        colors.push(checkbox.value);
      }
    } );
    alert(colors.join(', '));
  });
}
  `;

  if (button) {
    button.addEventListener('click', () => {
      const colors = [];
      sec14.querySelectorAll('input')
        .forEach((checkbox) => {
          if (checkbox.checked === true) {
            colors.push(checkbox.value);
          }
        });
      alert(colors.join(', '));
    });
  }
}


// Sec15: inputイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Input Event
`);
{
  const sec15 = document.querySelector('#sec15');
  const div = sec15.querySelector('div');
  const input = sec15.querySelector('input');
  const p = sec15.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec15">
  <h3>15. Input Event</h3>
  <div></div>
  <input type="text">
  <p></p>
  <button> InputEvent Button </button>
</section>

const sec15 = document.querySelector('#sec15');
const div = sec15.querySelector('div');
const input = sec15.querySelector('input');
const p = sec15.querySelector('p');
input.addEventListener('input', () =>{
  p.textContent = sec15.querySelector('input').value.length;
} );
`;

input.addEventListener('input', () =>{
  p.textContent = sec15.querySelector('input').value.length;
} );

}

// Sec16: focus、blurイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Focus & Blur
`);
{
  const sec16 = document.querySelector('#sec16');
  const div = sec16.querySelector('div');
  const input = sec16.querySelector('input');
  const p = sec16.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec16">
  <h3>16. Focus &amp; Blur</h3>
  <div></div>
  <input type="text">
  <p></p>      
</section>

const sec16 = document.querySelector('#sec16');
const div = sec16.querySelector('div');
const input = sec16.querySelector('input');
const p = sec16.querySelector('p');
input.addEventListener('focus', () =>{
  p.textContent = 'English Only';
} );
input.addEventListener('blur', () =>{
  p.textContent = ' ';
} );
sec16.querySelector('input').focus();
`;

input.addEventListener('focus', () =>{
  p.textContent = 'English Only';
} );
input.addEventListener('blur', () =>{
  p.textContent = ' ';
} );
sec16.querySelector('input').focus();

}


// Sec17: keydownイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Keydown Event
`);
{
  const sec17 = document.querySelector('#sec17');
  const div = sec17.querySelector('div');
  const p = sec17.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec17">
  <h3>17. Keydown Event</h3>
  <div></div>
  <p></p>
</section>

const sec17 = document.querySelector('#sec17');
const div = sec17.querySelector('div');
const p = sec17.querySelector('p');
document.addEventListener('keydown', (e) => {
  p.textContent = e.key;
} );
  `;

  document.addEventListener('keydown', (e) => {
    p.textContent = e.key;
  } );
}



// Sec18: mousemoveイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Mousemove Event
`);
{
  const sec18 = document.querySelector('#sec18');
  const div = sec18.querySelector('div');
  const p = sec18.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec18">
  <h3>18. Mousemove Event</h3>
  <div></div>
  <p></p>
</section>

const sec18 = document.querySelector('#sec18');
const div = sec18.querySelector('div');
const p = sec18.querySelector('p');
document.addEventListener('mousemove', (e) => {
  p.textContent = \`X: \${e.clientX} Y: \${e.clientY}\`;
});
  `;

  document.addEventListener('mousemove', (e) => {
    p.textContent = `X: ${e.clientX} Y: ${e.clientY}`;
  } );

}


// Sec19: submitイベントを使ってみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Submit Event
`);
{
  const sec19 = document.querySelector('#sec19');
  const button = sec19.querySelector('button');
  const div = sec19.querySelector('div');
  const p = sec19.querySelector('p');
  const input = sec19.querySelector('input');
  const form = sec19.querySelector('form');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec19">
  <h3>19. Submit Event</h3>
  <div></div>
  <form>
    <input type="text">
    <button> Submit Button </button>
  </form>
  <p></p>
</section>

const sec19 = document.querySelector('#sec19');
const button = sec19.querySelector('button');
const div = sec19.querySelector('div');
const p = sec19.querySelector('p');
const input = sec19.querySelector('input');
const form = sec19.querySelector('form');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  p.textContent = input.value;
} );
  `;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    p.textContent = input.value;
  } );

}





// Sec20: 属性の操作方法を確認しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Attributes
`);
{
  const sec20 = document.querySelector('#sec20');
  const button = sec20.querySelector('button');
  const div = sec20.querySelector('div');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト
  `;
}


// Sec21: style属性を操作してみよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Style Property
`);
{
  const sec21 = document.querySelector('#sec21');
  const button = sec21.querySelector('button');
  const div = sec21.querySelector('div');
  const p = sec21.querySelector('p');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
<section id="sec21">
  <h3>21. Style Property</h3>
  <div></div>
  <p style="color: red;"> Hello </p>
  <button> StyleProperty Button </button>
</section>

#sec21 {
.big{ font-size: 24px; }
}

const sec21 = document.querySelector('#sec21');
const button = sec21.querySelector('button');
const div = sec21.querySelector('div');
const p = sec21.querySelector('p');
button.addEventListener('click', () => {
  p.classList.toggle('big');
}  );
`;

  button.addEventListener('click', () => {
   p.classList.toggle('big');
  }  );

}


// Sec22: 次のステップを確認しよう
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Next Step
`);
{
  const sec22 = document.querySelector('#sec22');
  const button = sec22.querySelector('button');
  const div = sec22.querySelector('div');
  div.innerHTML = `<pre><code></code></pre>`;
  div.querySelector('code').textContent = `
テスト22
  `;
}
