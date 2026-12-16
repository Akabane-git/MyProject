
// 案内・入力促進
const guideText01 = '半角数字で入力 (-(ハイフン) 使用可能)';
const guideText02 = '赤い枠線の中をクリックもしくはタップしてください';
const guideText03 = '例:7830060, 783-0060';
const guideText04 = '新しく検索したい郵便番号を入力してください';
const guideText05 = 'エンターか検索を押すかあるいは任意の番号に書き換えてください';

// 正常系の表示・ラベル
const infoText01 = '入力値';
const infoText02 = '郵便番号: ';
const infoText03 = '別ウィンドウでこの周辺のグーグルマップを開く';

// エラー・異常系
const errText01 = '未入力なので郵便番号を入力してください';
const errText02 = '半角入力でお願いします';
const errText03 = '数字以外が入力されています';
const errText04 = '郵便番号は7桁で入力してください';
const errText05 = '参照先で不具合が発生しました';
const errText06 = '存在しない郵便番号です';
const errText07 = 'エンターを連打しないでください';

// 気づき・操作できないときの通知
const noticeText01 = '残すものは何もありません';
const noticeText02 = 'クリアするものが何もありません';
const noticeText03 = '削除する履歴は何もありません';
const noticeText04 = '出力する履歴は何もありません';

// 検索・地図リンク用のURL（末尾に郵便番号をつなげて使う）
const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=';

//// HTMLテンプレートinnerHTMLで各タグに差し込む: p, div, pre code, span）
const html01 = `
<option value="" disabled selected>== 試してみる ==</option>
  <option value="100-0001"> 東京都 ( 〒100 - .... ) </option>
  <option value="330-0063"> 埼玉県 ( 〒330 - .... ) </option>
  <option value="530-0001"> 大阪府 ( 〒530 - .... ) </option>
  <option value="460-0001"> 愛知県 ( 〒460 - .... ) </option>
  <option value="060-0001"> 北海道 ( 〒060 - .... ) </option>
`;

// option: 機能・設定を表す定数
const option01 = 'width=800,height=650,left=600,top=200,noopener,noreferrer';
const option02 = 'target="_blank" rel="noopener noreferrer"';