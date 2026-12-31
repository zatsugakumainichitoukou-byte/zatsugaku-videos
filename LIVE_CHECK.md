# 公開後の確認 手順書（スケジュール実行用）

毛糸さんの依頼（2026-12-31）：「YouTube に実際にアップされた動画も確認して、異常があればすぐ見つけられるように」。雑学太郎とTaro Explains Japan の、公開された動画を1本ずつ調べる。

## 手順
1. リポジトリを add_repo（push）→ clone。`pip install --break-system-packages -q numpy`（無ければ）。
2. `python3 pipeline/check_live.py --out /tmp/live` を実行する（直近26時間に公開時刻が来て、まだOKになっていない枠を全部見る。本編があると数分かかる）。「新しく調べる動画はない」なら、何もせず終わる。
3. **YouTube本体の状態**：出てきた動画IDを、Zapier の `youtube_make_api_get_request` で `https://www.googleapis.com/youtube/v3/videos`（`part=snippet,contentDetails,status`、`id=` カンマ区切り）から取り、次を確かめる。
   - `uploadStatus` が `processed`、`privacyStatus` が `public`（`failureReason`・`rejectionReason` が無い）
   - 長さ（`duration`）が投稿元と2秒以内で同じ
   - `contentDetails.regionRestriction` が無い（権利の申し立てなどで見られない国が無い）、`contentRating` が空（年齢制限なし）、`definition` が `hd`、`madeForKids` が `false`
4. **見くらべる画像**（`…_cmp.jpg`。左＝YouTube、右＝投稿元）を Read で見る。絵が出ているか、文字化け・はみ出しがないか。
5. 「要確認」は目で見て決める。広い空・星空・図を読ませる静止など正常なものは、`stats/live_check.json` のその枠を `"result":"OK"` にして `"note"` に理由を書く。本当の異常は `"result":"NG"` と `"problems"`。前の回にすでに知らせたNGは、もう一度知らせない（`"notified": true` を付けておく）。
6. `stats/live_check.json` だけを main に push する（`git pull --rebase` してから。ほかのファイルは変えない）。

## 異常のとき
- 種類：公開されていない／処理に失敗・非公開／長さが違う／投稿元と違う絵／絵が空っぽ・真っ黒・固まる・無音／見られない国や年齢制限がある。
- **公開時刻を過ぎて一覧に無いとき**は、先に Metricool の `getScheduledPosts`（雑学太郎 brandId 8198074、英語 9384859）で、その枠の `status` とエラーを見る。一覧の反映が遅いだけのこともあるので、投稿済み（PUBLISHED）で `providers[].id` があれば、そのIDを 3 で調べる。その枠に初めから予約が無かった日は「予約が無い」と書く。
- **すぐ知らせる**：チャンネル名、題名、URL、何がおかしいか、直し方の案（作り直して出し直す、非公開にする、など）。
- **動画の削除・非公開・出し直し・予約の変更は、毛糸さんの了承をもらってから。** 自分ではしない。

## できないこと
- YouTubeの画面での再生は、クラウドからだと「botではない確認」で止まる。回避しない。動画のダウンロードもしない。
- YouTube側で見られる絵は、YouTubeが公開動画から切り出した静止画3枚（全体の約1/4・半分・3/4の所）。全編の黒い画面・固まり・無音は、投稿元の動画（予約に使ったファイル）で調べる。YouTubeの中だけで起きた音の不具合は、これでは分からない。
