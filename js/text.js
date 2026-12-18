
// 案内・入力促進
const guideText01 = '半角数字で入力してください (-(ハイフン), ␣(半角スペース)使用可能)';
const guideText02 = '赤い枠線の中をクリックもしくはタップしてください';
const guideText03 = '例:783 - 0060';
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
const noticeText05 = '表示中の検索結果と入力欄を消します';
const noticeText06 = 'もう補足説明を消しますね';
const noticeText07 = '出力された検索結果を履歴に移動させます\n検索結果は削除されます\n検索したものを履歴に残して新たな検索が可能です';
const noticeText08 = '履歴を削除します\n検索結果の方は残ったままです\n検索結果を削除したい人はクリアボタンでお願いします';
const noticeText09 = '履歴をシンプルテキストに変換します\n地図のリンクはなくなります\nコピーや資料にすぐ使えます\n出力後は履歴は削除されます';


// 検索・地図リンク用のURL（末尾に郵便番号をつなげて使う）
const zipUrl = 'https://zipcloud.ibsnet.co.jp/api/search?zipcode=';
const mapUrl = 'https://www.google.com/maps/search/?api=1&query=';

//// HTMLテンプレートinnerHTMLで各タグに差し込む: p, div, pre code, span）
const html01 = `
<option value="" disabled selected> == 県庁所在地一覧 == </option>

<optgroup label="北海道・東北">
  <option value="060-0001">北海道（札幌市中央区北一条西）</option>
  <option value="030-0801">青森県（青森市新町）</option>
  <option value="020-0021">岩手県（盛岡市内丸）</option>
  <option value="980-0021">宮城県（仙台市青葉区中央）</option>
  <option value="010-0001">秋田県（秋田市中通）</option>
  <option value="990-0043">山形県（山形市旅篭町）</option>
  <option value="960-8031">福島県（福島市栄町）</option>
</optgroup>

<optgroup label="関東">
  <option value="310-0011">茨城県（水戸市三の丸）</option>
  <option value="320-0806">栃木県（宇都宮市中央）</option>
  <option value="371-0022">群馬県（前橋市千代田町）</option>
  <option value="330-0063">埼玉県（さいたま市浦和区高砂）</option>
  <option value="260-0013">千葉県（千葉市中央区中央）</option>
  <option value="160-0022">東京都（新宿区新宿）</option>
  <option value="231-0023">神奈川県（横浜市中区山下町）</option>
</optgroup>

<optgroup label="中部">
  <option value="950-0088">新潟県（新潟市中央区万代）</option>
  <option value="930-0003">富山県（富山市桜町）</option>
  <option value="920-0961">石川県（金沢市香林坊）</option>
  <option value="910-0006">福井県（福井市中央）</option>
  <option value="400-0031">山梨県（甲府市丸の内）</option>
  <option value="380-0823">長野県（長野市南長野）</option>
  <option value="500-8833">岐阜県（岐阜市神田町）</option>
  <option value="420-0852">静岡県（静岡市葵区紺屋町）</option>
  <option value="460-0008">愛知県（名古屋市中区栄）</option>
</optgroup>

<optgroup label="近畿">
  <option value="514-0003">三重県（津市桜橋）</option>
  <option value="520-0047">滋賀県（大津市浜大津）</option>
  <option value="604-8006">京都府（京都市中京区河原町通）</option>
  <option value="530-0001">大阪府（大阪市北区梅田）</option>
  <option value="650-0021">兵庫県（神戸市中央区三宮町）</option>
  <option value="630-8222">奈良県（奈良市餅飯殿町）</option>
  <option value="640-8033">和歌山県（和歌山市本町）</option>
</optgroup>

<optgroup label="中国・四国">
  <option value="680-0834">鳥取県（鳥取市永楽温泉町）</option>
  <option value="690-0003">島根県（松江市朝日町）</option>
  <option value="700-0822">岡山県（岡山市北区表町）</option>
  <option value="730-0031">広島県（広島市中区紙屋町）</option>
  <option value="753-0074">山口県（山口市中央）</option>
  <option value="770-0831">徳島県（徳島市寺島本町東）</option>
  <option value="760-0023">香川県（高松市寿町）</option>
  <option value="790-0003">愛媛県（松山市三番町）</option>
  <option value="780-0842">高知県（高知市追手筋）</option>
</optgroup>

<optgroup label="九州・沖縄">
  <option value="812-0011">福岡県（福岡市博多区博多駅前）</option>
  <option value="840-0801">佐賀県（佐賀市駅前中央）</option>
  <option value="850-0032">長崎県（長崎市興善町）</option>
  <option value="860-0808">熊本県（熊本市中央区手取本町）</option>
  <option value="870-0021">大分県（大分市府内町）</option>
  <option value="880-0805">宮崎県（宮崎市橘通東）</option>
  <option value="892-0827">鹿児島県（鹿児島市中町）</option>
  <option value="900-0015">沖縄県（那覇市久茂地）</option>
</optgroup>
`;

// option: 機能・設定を表す定数
const option01 = 'width=800,height=650,left=600,top=200,noopener,noreferrer';
const option02 = 'target="_blank" rel="noopener noreferrer"';
const option03 = ' ';