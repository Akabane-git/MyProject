//  js\zipcodesearch.js

const setText = (tag, text) => { tag.textContent = text; };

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
const table = sec11.querySelector('table');
const tbody = sec11.querySelector('tbody');
const article = sec11.querySelector('article');

let isSearching = false;
let isSelected = false;
let hasCreated = false;
let zipNum = '';
let addressTable = '';
let countEnter = 0;
let rapids = [];
let tableHeadPart = '';
let tableBodyPart = '';
let tableComplete = '';
let googleMapUrl = '';
let searchHistory = '';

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

  if (zipNum === '') {
    if (countEnter >= 4) { alert(errText07); countEnter = 0; }
    if (hasCreated) { setText(p, guideText04); input.value = ''; return; }
    setText(p, errText01); input.value = ''; return;
  }
  if (/[^!-~]/.test(zipNum)) {
    setText(p, errText02); input.value = ''; return;
  }

  zipNum = zipNum.replaceAll('-', '');

  if (/[^0-9]/.test(zipNum)) {
    setText(p, errText03); input.value = ''; return;
  }
  if (zipNum.length !== 7) {
    setText(p, errText04); input.value = ''; return;
  }

  isSearching = true;
  setText(p, `${infoText01}: ${zipNum}`);
  input.value = '';
  input.placeholder = '';

  await zipSearch();
  statusCheck(addressTable);

  isSearching = false;

  zipNum = `${zipNum.slice(0, 3)} - ${zipNum.slice(3)}`;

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
      <tr><th colspan="3">
        ${infoText02}${zipNum}
      </th></tr>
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

saveHistoryBtn.addEventListener('click', () => {
  if (!tableComplete) { alert(noticeText01); return; }
  searchHistory += tableComplete;
  div.innerHTML = searchHistory;
  tableComplete = '';
  article.innerHTML = '';
  
});
deleteHistoryBtn.addEventListener('click', () => {
  if (!div.innerHTML.trim()) { alert(noticeText03); input.focus(); return; }
  searchHistory = '';
  div.innerHTML = '';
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

  const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'search-history.txt';
  a.click();
  URL.revokeObjectURL(url);
});