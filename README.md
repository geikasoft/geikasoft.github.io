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
│   ├── js/main.js              … テーマ切替・モバイルメニュー・コピーボタン・デモ動画の再生
│   └── img/
│       ├── logo.svg            … ブランドロゴ
│       ├── favicon.svg
│       ├── apple-touch-icon.png
│       └── ogp.png             … トップページ用 OGP 画像（1200×630）
├── dougafiler/
│   ├── index.html              … DougaFiler 紹介ページ
│   ├── license.html            … ライセンス・第三者ソフトウェア表記
│   └── img/
│       ├── icon.png            … DougaFiler アイコン（256px。アプリの Assets/DougaFiler.png と同じもの）
│       ├── icon-48.png         … ファビコン用（48px）
│       ├── screen-*.webp       … 実際の画面のスクリーンショット
│       ├── demo-*.mp4 / .webp  … 実際の画面の録画と、再生前に表示する静止画
│       ├── card.webp           … トップページのカード用画像
│       └── ogp.png             … DougaFiler 用 OGP 画像（1200×630）
└── desknexus/
    ├── index.html              … DeskNexus 紹介ページ（<html class="df dn">。配色だけ DougaFiler と別）
    ├── license.html            … 利用条件・第三者ソフトウェア表記
    └── img/
        ├── icon.png / icon-48.png … DeskNexus アイコン（アプリの Assets/DeskNexus.ico から書き出したもの）
        ├── screen-*.webp       … アプリの画面（サンプルの内容を表示）
        ├── demo-*.mp4 / .webp  … アプリの「使い方」画面の説明アニメーションと、再生前に表示する静止画
        ├── card.webp           … トップページのカード用画像
        └── ogp.png             … DeskNexus 用 OGP 画像（1200×630）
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
| ダウンロード URL（インストーラー版・ポータブル版） | `dougafiler/index.html` の `data-download-link`（4 か所）。GitHub のリリースに `DougaFiler-1.0.0-Setup.exe` と `DougaFiler-1.0.0-Portable.zip` を置けば、そのまま使える |
| SHA-256 ハッシュ値（2 ファイル分） | `dougafiler/index.html` の SmartScreen セクション |
| DeskNexus のダウンロード URL | `desknexus/index.html` の `data-download-link`（4 か所）。`geikasoft/DeskNexus` のリリースに `DeskNexus-1.0.0-setup.exe` と `DeskNexus-1.0.0-portable.zip` を置けば、そのまま使える |
| DeskNexus の利用条件 | `desknexus/license.html` の「利用条件」 |
| 更新履歴の日付 | `dougafiler/index.html` と `desknexus/index.html` の更新履歴 |
| トップページの OGP 画像 | `assets/img/ogp.png` |
| `twitter:site` | 各ページの `<head>`（コメントアウト中） |

## DougaFiler を更新したとき

- `dougafiler/index.html` のバージョン・ダウンロード URL のファイル名・サイズ・SHA-256・更新履歴と、`index.html` のカードのバージョンを書き換える
- `dougafiler/license.html` は、アプリの `LICENSE.txt` と `THIRD-PARTY-NOTICES.txt` の内容に合わせる
- 画面が変わったら `dougafiler/img/` のスクリーンショットと録画を撮り直す

## DeskNexus を更新したとき

- `desknexus/index.html` のバージョン・ダウンロード URL のファイル名・サイズ・SHA-256・更新履歴と、`index.html` のカードのバージョンを書き換える（ビルドし直すと SHA-256 も変わる）
- 使っているライブラリが変わったら `desknexus/license.html` の第三者ソフトウェア表記を合わせる

## 画面に写っている映像

Blender Foundation の作品（CC BY 3.0）です。DeskNexus の画面にも DougaFiler のウィンドウとして写っています。使い続ける間は、`dougafiler/license.html` と `desknexus/license.html` の映像クレジットを消さないでください。

## ソフトを追加するとき

1. `dougafiler/` をコピーして新しいフォルダ（例: `newtool/`）を作成し、中身を書き換える
2. `index.html` のソフト一覧に、DougaFiler のカード（`<li>…</li>`）をコピーして追加する
