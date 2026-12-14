// js\zipcodesearch.js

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

const text01 = '半角数字で入力 (-(ハイホン) 使用可能)';
const text02 = '入力欄を選択してください';
const text03 = '例:7830060, 783-0060';
const text04 = '未入力なので郵便番号を入力してください';
const text05 = '半角入力でお願いします';
const text06 = '数字以外が入力されています';
const text07 = '郵便番号は7桁で入力してください';
const text08 = '入力値';
const text09 = '郵便番号: ';
const text10 = '参照先で不具合が発生しました';
const text11 = '存在しない郵便番号です'
const setText = (tag, text) => { tag.textContent = text; };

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

