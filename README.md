# UTokyo OA

デスクトップ版 Chrome のツールバーから、論文ページを東京大学の OpenAthens 経由で開き直す拡張機能です。

## インストール

1. [GitHub Releases](https://github.com/rtr-dnd/openathens-extension/releases/latest) から `utokyo-oa.zip` をダウンロードして解凍し、`utokyo-oa` フォルダを保管します。
2. Chrome のアドレスバーに `chrome://extensions` と入力し、右上の「デベロッパー モード」をオンにします。
3. 「パッケージ化されていない拡張機能を読み込む」を押し、`manifest.json` が入っている `utokyo-oa` フォルダを選びます。
4. Chrome のパズルピースのアイコンから「UTokyo OA」をピン留めします。

[Chrome 公式の読み込み手順](https://developer.chrome.com/docs/extensions/get-started/tutorial/hello-world)

## 使い方

- **現在のページ**を開き直すには、ツールバーのアイコンをクリックします。同じタブで開き直します。
- **Web ページ上の DOI** を開くには、`10.…/…` の DOI 全体、または `https://doi.org/…` を選択してアイコンをクリックします。選択が DOI の形式に合わないときは、現在のページを開き直します。
- **PDF や埋め込みフレーム上の DOI** は、文字列を選択して右クリックし、「選択した DOI を UTokyo OA で開く」を選びます。項目が表示されない場合は、DOI をコピーし、ツールバーのアイコンを右クリックして「DOI を貼り付けて開く」を選びます。新しいタブの入力欄に貼り付けて開きます。

## iPad / iPhone(ブックマークレット)

Chrome 拡張を入れられない iPad の Safari などでは、同じ処理をするブックマークレットを使えます。論文ページで実行すると OpenAthens リダイレクタ経由で開き直し、DOI 全体を選択してから実行するとその DOI を開きます。

1. 下のコードをコピーします(コードブロック右上のコピーボタン)。
2. Safari で適当なページ(このページでよい)を開き、共有ボタン →「ブックマークを追加」で登録します。名前は「UTokyo OA」にします。
3. ブックマーク一覧を開いて「編集」を押し、追加したブックマークを選びます。アドレス欄の URL を消して、コピーしたコードを貼り付けて保存します。
4. 論文ページでアドレスバーをタップして「UTokyo OA」と入力して候補から選ぶか、ブックマーク一覧から「UTokyo OA」を開くと実行されます。

```
javascript:(()=>{const redirector = "https://go.openathens.net/redirector/u-tokyo.ac.jp";function doiUrl(text) {let doi = text.trim();const resolver = /^https?:\/\/(?:dx\.)?doi\.org\//i;if (resolver.test(doi)) {try {doi = decodeURIComponent(new URL(doi).pathname.slice(1));} catch {return null;}} else {doi = doi.replace(/^doi:\s*/i, "");}if (!/^10\.\d{4,}\/[^\s<>]+$/iu.test(doi)) {return null;}try {const path = doi.split("/").map(encodeURIComponent).join("/");return `https://doi.org/${path}`;} catch {return null;}}function openAthensUrl(target) {let url;try {url = new URL(target);} catch {return null;}if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) {return null;}if (url.hostname === "go.openathens.net" && url.pathname.startsWith("/redirector/")) {return null;}return `${redirector}?url=${encodeURIComponent(target)}`;}const doi = doiUrl(String(window.getSelection() || ""));const url = doi ? openAthensUrl(doi) : openAthensUrl(location.href);if (url) {location.href = url;} else {alert("UTokyo OA: HTTP または HTTPS の論文ページで使用してください");}})();
```

[`bookmarklet/index.html`](bookmarklet/index.html) はコピー用のページです(パソコンではボタンをブックマークバーへドラッグして登録できます。DOI を貼り付けて開く欄もあります)。コードは `urls.js` から `node bookmarklet/build.mjs` で生成しています。`urls.js` を変えたら再生成し、この README のコードも差し替えてください。

UTokyo VPN をオフにし、求められたら UTokyo Account でサインインしてください。リダイレクタ経由でアクセスできない場合は、出版社サイトの機関ログインから「The University of Tokyo (東京大学) - OpenAthens」を選んでください。[東京大学附属図書館の案内](https://www.lib.u-tokyo.ac.jp/ja/library/literacy/user-guide/campus/offcampus)・[出版社別のアクセス手順](https://www.ms.u-tokyo.ac.jp/library/remote.html)
