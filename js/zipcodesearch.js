//  js\zipcodesearch.js
 
 const setText = (tag, text) => { tag.textContent = text; };

 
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