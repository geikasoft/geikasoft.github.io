# geikasoft.github.io

個人開発ブランド「Geika Soft」の公式サイト（GitHub Pages）。
ビルド不要の静的 HTML / CSS / JS で構成しています。

- 公開 URL: https://geikasoft.github.io/

## ファイル構成

```
.
├── index.html                  … トップページ（ソフト一覧）
├── 404.html                    … GitHub Pages 用 404 ページ
├── .nojekyll                   … Jekyll 処理を無効化
├── assets/
│   ├── css/style.css           … 共通スタイル（ライト/ダーク両対応）
│   ├── js/main.js              … テーマ切替・モバイルメニュー・コピーボタン
│   └── img/
│       ├── logo.svg            … ブランドロゴ
│       ├── favicon.svg
│       ├── apple-touch-icon.png
│       └── ogp.png             … トップページ用 OGP 画像（1200×630）
└── dougafiler/
    ├── index.html              … DougaFiler 紹介ページ
    ├── license.html            … ライセンス・第三者ソフトウェア表記
    └── img/
        ├── icon.svg            … DougaFiler アイコン
        └── ogp.png             … DougaFiler 用 OGP 画像（1200×630）
```

## ローカルで確認

ビルドは不要です。`index.html` をブラウザで直接開くか、簡易サーバーを起動します。

```sh
python -m http.server 8000
# → http://localhost:8000/
```

※ `404.html` はルート相対パスを使っているため、サーバー経由でのみ正しく表示されます。

## 公開前に差し替える仮の値

HTML 内の `TODO` コメントが目印です。

| 対象 | 場所 |
| --- | --- |
| X（旧Twitter）のアカウント URL | 全ページのフッター `https://x.com/` |
| ダウンロード URL | `dougafiler/index.html` の `data-download-link`（3 か所） |
| バージョン・ファイル名・サイズ（`XX MB`） | `dougafiler/index.html` のヒーロー・CTA・動作環境 |
| 主な機能・動作環境の内容 | `dougafiler/index.html` |
| SHA-256 ハッシュ値 | `dougafiler/index.html` の SmartScreen セクション |
| 更新履歴の日付 | `dougafiler/index.html` の更新履歴 |
| スクリーンショット | `dougafiler/index.html` の `.screenshot`（差し替え方法はコメント参照） |
| 利用規約・第三者ソフトウェア表記 | `dougafiler/license.html`（「準備中」の注意書きも削除） |
| OGP 画像 | `assets/img/ogp.png` / `dougafiler/img/ogp.png` |
| `twitter:site` | 各ページの `<head>`（コメントアウト中） |

## ソフトを追加するとき

1. `dougafiler/` をコピーして新しいフォルダ（例: `newtool/`）を作成し、中身を書き換える
2. `index.html` のソフト一覧に、DougaFiler のカード（`<li>…</li>`）をコピーして追加する
