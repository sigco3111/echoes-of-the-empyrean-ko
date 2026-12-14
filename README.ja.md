# 天穹の残響 | Echoes of the Empyrean

[ブラウザで遊ぶ](https://azuret.me/echoes/play/index.html) · [作品紹介](https://azuret.me/echoes) · [操作ガイド](PLAY.md) · [素材と利用条件](ASSET_LICENSES.md)

翼を失った星騎士リュシアが、雲海に浮かぶ六つの島を巡る 3D アクション RPG です。PC ブラウザで動く一人用のプロトタイプを、OpenAI の GPT-6.3 Astra を使って制作しました。

個人でゲームを作っていると、ジャンプの手触りやカメラの動きなど、小さな調整に時間がかかります。この作品で試したことを、実際に動くコードとテストでたどれるようにしました。ご自身の制作で迷ったときの参考になればうれしいです。

[![星騎士リュシアが翼を広げて空中都市へ向かうゲーム画面](docs/flight.webp)](https://azuret.me/echoes)

## 手元で動かす

Node.js 22.12 以上と npm を使います。通常の起動に API キーや Python、追加の素材ダウンロードは不要です。

```sh
git clone https://github.com/Azuretier/echoes-of-the-empyrean.git
cd echoes-of-the-empyrean
npm ci
npm run dev
```

[開発サーバー](http://127.0.0.1:5173/) を開きます。WebGL 2 が有効な PC 版 Chrome または Edge とキーボード、マウスを推奨します。キャラクターの表示を確認するときは [星装の間](http://127.0.0.1:5173/?view=character) に直接入れます。

## 最初の橋で、ジャンプと滑空を比べる

「旅を始める」から外見を選び、W で石橋へ。金色の星が見えたら、Space を一度だけ押した場合と、着地するまで長押しした場合を比べてみてください。

1. [入力を受け取る](src/main.ts) — `Adventure.update` が押した瞬間のキーと押し続けているキーを分けて `Game.tick` に渡します。
2. [動きを計算する](src/sim/index.ts) — 1 回の更新が長いとき、`tick` は時間を最大 1/60 秒ずつに分けます。最初の小さな更新で受け取ったキー入力を、次の更新で重ねて処理しないようにしています。
3. [滑空に切り替える](src/sim/hero.ts) — `gliding` と `vel.y` を探してみてください。頂点付近まで来たときに Space を押し続けていれば、下向きの速度を毎秒 1.72 m に近づけます。
4. [着地を判定する](src/sim/geometry.ts) — `floorAt` が [島と橋の配置](src/level.ts) から足元の高さを返します。足場のない場所では `-Infinity` を返します。

手触りを調整したら、次のコマンドで踏み切り位置を 25 cm ずつ変え、短押しと長押しの結果を比較できます。出力の `succeeded` は着地できた試行数、`failures` は失敗した踏み切りの指定位置です。

```sh
npx tsx tests/quest/departure.ts
```

## ほかの実装を読む

| 試したいこと | 読み始める場所 |
| --- | --- |
| カメラを壁の手前に寄せる | [追従カメラ](src/render/director.ts) と [画角のテスト](tests/visual/framing.ts) |
| 島までの距離で建物や装飾を描き分ける | [島の組み立てと表示切替](src/world/index.ts) と [島の形状](src/world/islands.ts) |
| 顎や目の形とまばたきを組み合わせる | [顔の形状差分](src/hero/head.ts) と [まぶたのテスト](tests/visual/lids.ts) |
| 飛ぶ速さや滝までの距離で風音と水音を変える | [効果音と環境音](src/audio/README.md) |
| セーブデータを別のブラウザに移す | [進行状況](src/sim/journey.ts)、[ファイルの読み書き](src/archive.ts)、[異常時のテスト](tests/quest/archive.ts) |

## テストとビルド

| コマンド | 内容 |
| --- | --- |
| `npm run check` | ゲーム本体の型チェック |
| `npm test` | テストの型チェックと進行・セーブ・足運びの 24 件のテスト |
| `npm run test:routes` | 島を巡る順番や操作間隔を変えた 32 通りのクリア判定。3D 描画を伴わないシミュレーション |
| `npm run build` | 型チェック、静的配信用の `dist/`、単体版 `Echoes.html`、計測用 `Echoes-Benchmark.html` の作成 |
| `npm run preview` | ビルド後の配信版を [ローカルで確認](http://127.0.0.1:3000/) |

進行状況と外見はブラウザ内に保存します。公開サイトと開発サーバーでは保存先が異なります。記録を移すには「環境設定 → セーブの移行」を使ってください。

### マウス視点のブラウザテスト

Chrome が入った PC で、ビルド後に `npm run preview` を起動します。別のターミナルで以下を実行すると、[視点操作のテスト](tests/browser/pointer-lock.cjs) が一時的なプロフィールでゲームを開きます。Esc 直後にブラウザが固定を拒否した状況を再現し、方位計の変化からカメラの動きを確認します。各メニューや別タブからの復帰、固定オフ時の中ボタンドラッグも検査します。

```sh
npm install --no-save --package-lock=false playwright-core
node tests/browser/pointer-lock.cjs
```

[進行テスト](tests/quest/README.md) · [姿勢と接地の検証](tests/visual/README.md) · [GLB の書き出し](tests/model/README.md) · [美術設計](ART_DIRECTION.md)

## 公開範囲と利用条件

このリポジトリにはゲーム本体、ビルドに必要な素材、生成ツールの一部、テストを収録しています。音声は効果音と環境音のみです。BGM と演奏データ、紹介映像、検証用の連続画像、書き出し済みの GLB は含みません。

個人開発の参考としてソースを公開しています。本作固有のコードや素材に、改変・再配布・商用利用を一括で許諾するライセンスは設定していません。Three.js、fflate、フォント、単音素材にはそれぞれの利用条件があります。[素材の出典](ASSET_LICENSES.md) と [第三者の権利表示](NOTICE.txt) をご確認ください。
