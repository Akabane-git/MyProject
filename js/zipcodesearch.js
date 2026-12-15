// js\zipcodesearch.js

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
  const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';

  let zipNum = '';
  let addressTable = '';
  let finalData = '';
  let isSearching = false;
  
  const text01 = '半角数字で入力 (-(ハイホン) 使用可能)';
  const text02 = '赤い枠線の中をクリックもしくはタップしてください';
  const text03 = '例:7830060, 783-0060';
  const text04 = '未入力なので郵便番号を入力してください';
  const text05 = '半角入力でお願いします';
  const text06 = '数字以外が入力されています';
  const text07 = '郵便番号は7桁で入力してください';
  const text08 = '入力値';
  const text09 = '郵便番号: ';
  const text10 = '参照先で不具合が発生しました';
  const text11 = '存在しない郵便番号です';
  const text12 = '別ウィンドウでこの周辺のグーグルマップを開く'


  const setText = (tag, text) => { tag.textContent = text; };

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

  const mapUrl = 'https://www.google.com/maps/search/?api=1&query=';
  

  // encodeURIComponent〒 なくても入る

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

