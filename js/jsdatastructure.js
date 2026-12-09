// C:\Users\user\Desktop\MyPoject\js\gitremote.js

const TITLE = "JavaScript Data Structure";
let step = 0;
console.log(`=== ${TITLE} 読み込み開始 ===`);

// Sec
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Array
配列
`);

// Sec Object
console.log(`[${TITLE} Sec${String(++step).padStart(2, '0')}]
Object
propary key & value
`);


{
  const scores = {
    math: 80,
    english: 90,
  };

  scores.physics = 70;
  delete scores.english;
  scores.science = 60;

  const entries = Object.entries(scores);
  entries.forEach((prop) => {
    console.log(` ${prop[0]}: ${prop[1]} `);
  });
  // console.log(prop);

  console.log('console.log(scores); ');
  console.log(scores);
  console.log('console.log(scores.math);');
  console.log(scores.math);

}

{
  const scores = {
    math: 80,
    english: 90,
  };
  scores.physics = 70;
  scores.science = 60;
  delete scores.english;

  const entries = Object.entries(scores);
  let sum = 0;
  entries.forEach((prop) => {
    sum += prop[1];
    console.log(` ${prop} `);
    console.log(` ${prop[0]}: ${prop[1]} `);
  });
  console.log(`
  entries.length: ${entries.length}
  Sum: ${sum}
  Average: ${sum / entries.length}
  `);
}