/**
 * GitHub Pages の画面から呼ばれる入口。
 * 既存のプロジェクトに「Api.gs」というファイルを追加して、これを貼り付けてください。
 * （既存の doGet や api〇〇 関数はそのままで大丈夫です）
 *
 * 画面側は { fn: 関数名, args: [引数...] } を送ってきます。
 * ここで許可した関数だけを呼び、結果を JSON で返します。
 */
const API_FUNCTIONS = [
  'apiInfo', 'apiList', 'apiState', 'apiReport',
  'apiAdmin', 'apiCreate', 'apiMaster'
];

function doPost(e) {
  let out;
  try {
    const req = JSON.parse(e.postData.contents);
    if (API_FUNCTIONS.indexOf(req.fn) < 0) throw new Error('不明な操作です');
    const data = globalThis[req.fn].apply(null, Array.isArray(req.args) ? req.args : []);
    out = { ok: true, data: data === undefined ? null : data };
  } catch (err) {
    const msg = (err && err.message ? err.message : String(err)).replace(/^(Error|Exception):\s*/, '');
    out = { ok: false, error: msg };
  }
  return ContentService
    .createTextOutput(JSON.stringify(out))
    .setMimeType(ContentService.MimeType.JSON);
}
