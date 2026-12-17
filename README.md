# [Ignite UI for Angular 10.2 新機能] igxGrid(IgxTreeGrid,IgxHierarchicalGrid)に新規追加用の行を表示する

IgxGrid の任意の行の下に、新規追加用の行を表示するサンプルです。
ボタンをクリックすると、インデックス 0 の行の下に新規追加用の行が表示されます。
行編集 (`rowEditable`) を有効にした IgxGrid で、コードから新規追加用の行を開始する仕組みを使っています。

詳しい解説は、KB 記事「[[Ignite UI for Angular 10.2 新機能] igxGrid(IgxTreeGrid,IgxHierarchicalGrid)に新規追加用の行を表示する](https://kb.jp.infragistics.com/?p=4599)」を参照してください。

## ポイント

- [src/app/home/home.ts](src/app/home/home.ts): ボタンのクリックで `beginAddRowByIndex(1)` を呼び、インデックス 0 の行の下に新規追加用の行を表示しています。記事の `IgxGridRow.beginAddRow()` は、最新版では取得した行から呼べないため、IgxGrid のメソッドに置き換えています。
- [src/app/home/home.html](src/app/home/home.html): `rowEditable` を有効にした IgxGrid と、新規追加用の行を表示するボタンを配置しています。

## 実行方法

Node.js と npm が必要です。以下のコマンドで実行できます。

```powershell
npm ci
npm run dev
```

## ライセンス

このリポジトリは Unlicense で公開されています。詳細は [LICENSE](LICENSE) を参照してください。
