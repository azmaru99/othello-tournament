# オセロ大会

スイス式のオセロ大会を運営するサイト。参加者は自分のスマホで対戦相手の確認と結果の送信、運営は組み合わせ作成と順位表の管理ができます。

- 画面：GitHub Pages（このリポジトリの `index.html`）
- データ：Google スプレッドシート ＋ Apps Script（`gas/Api.gs` が入口）

## URL

| 画面 | URL |
|---|---|
| 参加者 | `https://<ユーザー名>.github.io/othello-tournament/?t=大会ID` |
| 運営 | `https://<ユーザー名>.github.io/othello-tournament/?admin&t=大会ID` |
| 全大会の管理 | `https://<ユーザー名>.github.io/othello-tournament/?master` |

## Apps Script 側の準備（最初の1回だけ）

1. 今の Apps Script プロジェクトを開き、ファイルを追加 →「Api.gs」→ `gas/Api.gs` の中身を貼り付けて保存
2. 「デプロイ」→「デプロイを管理」→ 今のデプロイの鉛筆マーク →「バージョン：新バージョン」→「デプロイ」
   - URL は変わりません。「アクセスできるユーザー：全員」のままにしてください
3. Apps Script の URL が変わった場合は、`index.html` の `API_URL` を書き換える

元の Apps Script の URL もそのまま使えます。
