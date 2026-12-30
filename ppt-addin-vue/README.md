# ppt-addin-vue

## 1. CHiLO-Speechアドインの利用設定

CHiLO-Speechアドインを利用するために，システム管理者は以下を行って下さい．

> 1. ppt-addin-vueを Vercel などにデプロイ
> 2. manifestファイルの設定
> 3. 利用者へmanifestファイルを配布


* manifestファイルのサンプルは，[../manifest](../manifest) にあります．


## 2. ppt-addin-vueのデプロイとmanifestファイルの設定

Vercelにデプロイした場合と，localhost で動作する開発用サーバを使う場合のppt-addin-vueデプロイ方法を紹介します．

### (1) Deploy on Vercel

Vercel にデプロイして使う場合、この ppt-addin-vue と server の 2 つのデプロイをペアで利用することに注意して、次の手順でデプロイしてください。

- `ppt-addin-vue/src/config.js` の `const remoteServer = "https://polly-server-one.vercel.app"` で設定している URL を `server` をデプロイした先のサイトとする
  - 変更するときはローカルだけで無く github に push が必要です。vercel の環境変数で上書きできるようにすると便利だろうが今のところそれは未対応
- Vercel デプロイのセットアップ
  - `New Project` でこのリポジトリを `Import` する
  - `Import Project` で `ppt-addin-vue` ディレクトリを選択する
  - `PROJECT NAME` は `polly-addon-test` など自由に設定
  - `FRAMEWORK PRESET` = Vite (自動認識される)
  - `ROOT DIRECTORY` = ppt-addin-vue (先ほど選んだもの)
- デプロイされたら `Settings` - `Domains` で `polly-addon-test.vercel.app` となっていることを確認。別のものに変更したければ変更する
- 先ほどデプロイした先のドメインをアドオンフレームに読み込むようにするため `manifest.xml` の中の `https://localhost:3000/` を全て `https://polly-addon-test.vercel.app/` のように一括置き換えして `manifest-vercel.xml` のように別ファイルで保存する
- 新しく作った manifest をオフィスに読み込む (手順はローカル開発時と同じ)

### (2) Local Development

開発用サーバを使う場合は、keys ディレクトリに localhost証明書が必要です。localhost証明書は、以下のページの「アプリをセキュリティ保護する」の方法で入手します。

Vue を使用して Excel 作業ウィンドウ アドインを作成する
https://docs.microsoft.com/ja-jp/office/dev/add-ins/quickstarts/excel-quickstart-vue

以下の 3つのファイルが必要です。

- keys/localhost.key
- keys/localhost.crt
- keys/ca.crt

Node.js は 22.12 以上が必要です。

__Project setup__
```
npm install
```

__Compiles and hot-reloads for development__

開発用サーバは、次の方法で起動します。

```
npm run serve
```

__Compiles and minifies for production__

以下のコマンドで dist ディレクトリに production コードが生成されます。

```
npm run build
```

Web アプリと同じサーバの `/addin/` に置く場合は、次のように指定します。`vite.config.mjs` の変更は不要です。

```
npm run build -- --base=/addin/ --outDir=../server/dist/addin --emptyOutDir
```

あわせて、次の設定を配置先に合わせて変更してください。

- `src/config.js` の `remoteServer`：アドインを置くサーバの URL（末尾の `/` は付けない）
- manifest の URL：`/addin/` を含む URL
- ログイン後の戻り先：ログイン用サーバの `POLLY_DIALOG_FINISHED_URL` を、`/addin/finished.html` の URL にする

以前の `vue.config.js` は使われません。`vue.config.js` を書き換えて配置していた場合は、上のコマンドに置き換えてください。

__Customize configuration__
See [Vite の設定](https://vite.dev/config/).
