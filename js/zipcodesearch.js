//  js\zipcodesearch.js

// 変数とsetTextはsecXXを外れても使える
const setText = (tag, text) => { tag.textContent = text; };
let isSearching = false;
let isSelected = false;
let hasCreated = false;
let zipNum = '';
let addressTable = '';
let countEnter = 0;
let countClear = 0;
let countSave = 0;
let countDelete = 0;
let countOutput = 0;
let countHit = 0;
let rapids = [];
let tableHeadPart = '';
let tableBodyPart = '';
let tableComplete = '';
let googleMapUrl = '';
let searchHistory = '';
let historyText = '';

// sec11での動き
const sec11 = document.querySelector('#sec11');
const searchBtn = sec11.querySelector('#searchBtn');
const saveHistoryBtn = sec11.querySelector('#saveHistoryBtn');
const clearBtn = sec11.querySelector('#clearBtn');
const deleteHistoryBtn = sec11.querySelector('#deleteHistoryBtn');
const outputBtn = sec11.querySelector('#outputBtn');
const select = sec11.querySelector('select');
const div = sec11.querySelector('div');
const p = sec11.querySelector('p');
const input = sec11.querySelector('input');
const form = sec11.querySelector('form');
const span = sec11.querySelector('span');
const pre = sec11.querySelector('pre');
const table = sec11.querySelector('table');
const tbody = sec11.querySelector('tbody');
const article = sec11.querySelector('article');

// ボタン管理
const btnText01 = '検索';
const btnText02 = 'クリア';
const btnText03 = '検索結果を履歴に移す';
const btnText04 = '履歴を削除';
const btnText05 = '履歴をシンプルなテキストで出力';
setText(searchBtn, btnText01);
setText(clearBtn, btnText02);
setText(saveHistoryBtn, btnText03);
setText(deleteHistoryBtn, btnText04);
setText(outputBtn, btnText05);


input.addEventListener('focus', () => {
  if (isSelected) { setText(p, guideText05); return; }
  setText(p, guideText01);
});
input.addEventListener('blur', () => {
  if (isSelected) { setText(p, guideText05); return; }
  setText(p, guideText02);
});

input.focus();
input.placeholder = guideText03;

select.innerHTML = html01;

const checkRapid = (e) => {
  if (e.key !== 'Enter') { return; }
  const now = Date.now();
  rapids = rapids.filter((time) => now - time <= 1000);
  rapids.push(now);
  countEnter = rapids.length;
};
const openOtherWindow = (e) => {
  const a = e.target.closest('a');
  if (!a) { return; }
  e.preventDefault();  // リロード禁止
  window.open(a.href, 'mapWindow', option01);
};
const setSelected = () => {
  input.value = select.value;
  input.focus();
  const len = input.value.length;
  input.setSelectionRange(len, len);
  isSelected = true;
  setText(p, guideText05);
};

select.addEventListener('change', setSelected);
sec11.addEventListener('click', openOtherWindow);
form.addEventListener('keydown', checkRapid);
form.addEventListener('submit', async (e) => {
  e.preventDefault(); // リロード禁止
  if (isSearching) { return; }

  zipNum = input.value;
  select.value = '';
  zipNum = zipNum.replaceAll(' ', '');
  zipNum = zipNum.replaceAll('　', '');

  if (zipNum === '') {
    if (countEnter >= 4) { alert(errText07); countEnter = 0; }
    if (hasCreated) { setText(p, guideText04); input.value = ''; return; }
    setText(p, errText01); input.value = ''; return;
  }
  if (/[^!-~]/.test(zipNum)) {
    setText(p, errText02); input.value = ''; return;
  }

  zipNum = zipNum.replaceAll('-', '');
  zipNum = zipNum.replaceAll(' ', '');
  zipNum = zipNum.replaceAll('　', '');

  if (/[^0-9]/.test(zipNum)) {
    setText(p, errText03); input.value = ''; return;
  }
  if (zipNum.length !== 7) {
    setText(p, errText04); input.value = ''; return;
  }

  isSearching = true;
  // setText(p, `${infoText01}: ${zipNum}`);
  input.value = '';
  input.placeholder = '';

  await zipSearch();
  statusCheck(addressTable);

  isSearching = false;
  zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;
  countHit = addressTable.results.length;

  createTable(addressTable.results);
});

const zipSearch = async () => {
  try {
    const response = await fetch(`${zipUrl}${zipNum}`);
    addressTable = await response.json();
  } catch (err) { }
};

const statusCheck = (data) => {
  if (data.status === 400 || data.status === 500) {
    setText(p, errText05);
    input.value = '';
    addressTable = '';
    return;
  }
  if (data.results === null) {
    setText(p, errText06);
    input.value = '';
    addressTable = '';
    return;
  }
};

const buildGoogleMapUrl = (num) => {
  const cleanNum = num.replaceAll('-', '').replaceAll(' ', '');
  googleMapUrl = `${mapUrl}${cleanNum}`;
};



const createTable = (data) => {
  buildGoogleMapUrl(zipNum);
  

  tableHeadPart = `
      <table><thead>
      <tr>
      <th colspan="2">
        ${infoText02}${zipNum} 
      </th>
      <th>
      取得数：${countHit}件
      </th>
      </tr>
      <tr><th>都道府県</th> <th>市区町村</th> <th>町域</th> </tr>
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
      <tr> <td colspan="3">
      <a href="${googleMapUrl}" ${option02}> ${infoText03} </a>
      </td></tr></tbody></table>
    `;

  tableComplete = `${tableHeadPart}${tableBodyPart}`;
  article.innerHTML = tableComplete;

  hasCreated = true;
};

clearBtn.addEventListener('mouseenter', () => {
  countClear += 1;
  if (countClear <= 3) { clearBtn.dataset.tooltip = noticeText05; }
  else if (countClear === 4) { clearBtn.dataset.tooltip = noticeText06; }
});
clearBtn.addEventListener('mouseleave', () => { clearBtn.dataset.tooltip = ''; });
clearBtn.addEventListener('click', () => {
  if (isSelected) {
    article.innerHTML = '';
    p.textContent = '';
    input.value = '';
    input.placeholder = guideText03;
    hasCreated = false;
    isSelected = false;
    zipNum = '';
    addressTable = '';
    tableHeadPart = '';
    tableBodyPart = '';
    tableComplete = '';
    googleMapUrl = '';
    input.focus();
    return;
  }
  if (!article.innerHTML.trim()) { alert(noticeText02); input.focus(); return; }
  article.innerHTML = '';
  p.textContent = '';
  input.value = '';
  input.placeholder = guideText03;
  hasCreated = false;
  isSelected = false;
  zipNum = '';
  addressTable = '';
  tableHeadPart = '';
  tableBodyPart = '';
  tableComplete = '';
  googleMapUrl = '';
  input.focus();
});

saveHistoryBtn.addEventListener('mouseenter', () => {
  countSave += 1;
  if (countSave <= 3) {
    saveHistoryBtn.dataset.tooltip = noticeText07;
  } else if (countSave === 4) {
    saveHistoryBtn.dataset.tooltip = noticeText06;
  }
});
saveHistoryBtn.addEventListener('mouseleave', () => {
  saveHistoryBtn.dataset.tooltip = '';
});
saveHistoryBtn.addEventListener('click', () => {
  if (!tableComplete) { alert(noticeText01); return; }
  searchHistory += tableComplete;
  div.innerHTML = searchHistory;
  tableComplete = '';
  article.innerHTML = '';
  
});

deleteHistoryBtn.addEventListener('mouseenter', () => {
  countDelete += 1;
  if (countDelete <= 3) {
    deleteHistoryBtn.dataset.tooltip = noticeText08;
  } else if (countDelete === 4) {
    deleteHistoryBtn.dataset.tooltip = noticeText06;
  }
});
deleteHistoryBtn.addEventListener('mouseleave', () => {
  deleteHistoryBtn.dataset.tooltip = '';
});
deleteHistoryBtn.addEventListener('click', () => {
  if (!div.innerHTML.trim()) { alert(noticeText03); input.focus(); return; }
  searchHistory = '';
  div.innerHTML = '';
});

outputBtn.addEventListener('mouseenter', () => {
  countOutput += 1;
  if (countOutput <= 3) {
    outputBtn.dataset.tooltip = noticeText09;
  } else if (countOutput === 4) {
    outputBtn.dataset.tooltip = noticeText06;
  }
});
outputBtn.addEventListener('mouseleave', () => {
  outputBtn.dataset.tooltip = '';
});
outputBtn.addEventListener('click', () => {
  if (!div.innerHTML.trim()) { alert(noticeText04); input.focus(); return; }

  const formatHistoryText = (htmlString) => {
    const parser = new DOMParser();
    const doc = parser.parseFromString(htmlString, 'text/html');
    const tables = [...doc.querySelectorAll('table')];
    if (!tables.length) { return ''; }

    return tables
      .map((table, index) => {
        const title = table.querySelector('thead tr:first-child th')?.textContent.trim() || '';
        const addressLines = [...table.querySelectorAll('tbody tr')]
          .map((tr) => {
            const cells = [...tr.querySelectorAll('td')];
            if (cells.length !== 3) { return ''; }
            return cells
              .map((td) => td.textContent.trim())
              .filter(Boolean)
              .join(' ');
          })
          .filter(Boolean);

        const header = `${index + 1}. ${title}`.trim();
        return [header, ...addressLines].join('\n');
      })
      .join('\n\n');
  };

  const text = formatHistoryText(searchHistory);
  if (!text) {
    alert(noticeText04);
    input.focus();
    return;
  }
  historyText = text;
  setText(pre, historyText);
  searchHistory = '';
  div.innerHTML = '';
      article.innerHTML = '';
    p.textContent = '';
    input.value = '';
    input.placeholder = '';
    isSelected = false;
    zipNum = '';
    addressTable = '';
    tableHeadPart = '';
    tableBodyPart = '';
    tableComplete = '';
    googleMapUrl = '';
    showOutputButtons();
});

// sec12の動き
const sec12 = document.querySelector('#sec12');

const btnText06 = 'このテキストをクリップボードにコピーして表示を削除';
const btnText07 = 'このテキストをメモ帳形式にしてダウンロードして表示を削除';
const btnText08 = 'このテキストの表示を削除';



const showOutputButtons = () => {
  if (pre.textContent.trim() !== '') {
    sec12.innerHTML = `
      <button type="button" id="clearTextBtn"></button><br>  
      <button type="button" id="copyClearBtn"></button><br>
      <button type="button" id="downloadClearBtn"></button><br>
   `;
    setText(sec12.querySelector('#copyClearBtn'), btnText06);
    setText(sec12.querySelector('#downloadClearBtn'), btnText07);
    setText(sec12.querySelector('#clearTextBtn'), btnText08);
  }
};
sec12.addEventListener('click', async (e) => {
  const btn = e.target.closest('button');
  if (!btn) { return; } // sec12全部を指しているのでこれがなかったら

  if (btn.id === 'clearTextBtn') {
    setText(pre, '');
    historyText = '';
    sec12.innerHTML = '';
  } else if (btn.id === 'copyClearBtn') {
    const textToCopy = historyText || pre.textContent;
    if (!textToCopy.trim()) { return; }

    await navigator.clipboard.writeText(textToCopy);
    setText(pre, '');
    historyText = '';
    sec12.innerHTML = '';
  } else if (btn.id === 'downloadClearBtn') {
    const textToDownload = historyText || pre.textContent;
    if (!textToDownload.trim()) { return; }

    const blob = new Blob([textToDownload], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'search-history.txt';
    a.click();
    URL.revokeObjectURL(url);

    setText(pre, '');
    historyText = '';
    sec12.innerHTML = '';
  }
});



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