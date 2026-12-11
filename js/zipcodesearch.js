// js\zipcodesearch.js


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





