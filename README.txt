46-YONROKU 公開用フォルダ

このフォルダの中身を Netlify または Vercel にアップロードすると、
スマホからURLで開ける小学生用の学習アプリとして使えます。

中身:
- index.html
- assets/styles.css
- assets/app.js

今回の修正内容:
- アプリ名を 46-YONROKU に変更
- 1〜6年、5教科すべてで学年・教科を切り替え可能
- 数字や文章を自動で変える生成問題を追加
- 合計3,638問、各学年・各教科に最低121問
- 「答え合わせ・次へ」は、今選んでいる教科の中だけで次へ進む
- 正解した時だけ記録して褒める
- 間違えた時は答えを出さず、ヒントを開いて同じ問題に残る

Netlifyで一番かんたんに公開する場合:
1. この 46-YONROKU フォルダをZIPにする、またはフォルダごとアップロードします。
2. Netlifyの管理画面で「Deploy manually」またはドラッグ&ドロップの公開画面を開きます。
3. このフォルダ、またはZIPをアップロードします。
4. 発行されたURLをスマホへ送ります。

Vercelで公開する場合:
1. GitHubに 46-YONROKU というリポジトリを作ります。
2. index.html をリポジトリ直下に置きます。
3. VercelでそのGitHubリポジトリをImportします。
4. Framework PresetはOther、Build Commandは空欄、Output Directoryも空欄のまま公開します。

公開後は file:// ではなく https:// で始まるURLを使ってください。
