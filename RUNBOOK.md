# 雑学太郎 毎日投稿 手順書（スケジュール実行用）

YouTubeチャンネル「雑学太郎」（チャンネルID: UC5btyvlkpQWNlyMhDj2I6Rg）に、毎日19時ごろ
**横動画（本編）1本＋その一部を切り出したショート3本**（12:00・19:05・21:00、それぞれ別の雑学。12:00は2026-12-27から）を公開する。人の確認なしで最後まで実行する。

## ★★ 2026-12-25の夜から、全部「映画版」・前の晩に作る（毛糸さんの決定・最優先）
- 横の本編・ショート2本・リール・TikTokのすべてを、`pipeline/film/FILM.md` の手順（立体の世界・新しい声・作曲した音楽）で作る。
- **毎日20:11に始めて、「翌日」の分を作る。** この手順書で「今日」とある所は、すべて**対象日＝日本時間の翌日**と読む（plan.json の欄、フォルダ名、ブランチ名、予約の日付、topics.json の日付）。公開時刻は 12:00（ショート3本目）／19:00／19:05／19:10／21:00。作り終わったらその場で対象日の予約まで入れる。
- 始める前に `getScheduledPosts` で対象日の予約を見る。もう入っていれば作らず、そのことを報告して終わる。
- `plan.json` の対象日に `ready` があれば、作り直さず、そのブランチの5ファイルと `anime/YYYYMMDD/meta.json` で予約と記録だけ行う。`old_ready` は控え（間に合わないときだけ使う）。
- 流れ：第0〜2章（準備・組み合わせ・雑学選びと裏付け。台本の形は FILM.md）→ FILM.md で制作 → 第4章 → 第5章 → 第7章 → 第6章。
- 声は日替わり（FILM.md「声」）。`topics.json` の `voice_preset` に `w1`／`w2`／`m1` を書き、`style` は `film`、`"anime": {"long": "film", "short": "film", "short2": "film", "short3": "film", "tiktok": "film"}`（下げた枠は `true`＝平らなアニメ、`false`＝今までの形）。
- 間に合わないときの順番：映画版 → `pipeline/anime/ANIME.md`（平らなアニメ）→ 第3章（絵文字の画面）。午前4時の決まりは FILM.md。

## 0. 準備
1. このリポジトリが無ければ `mcp__claude-code-remote__add_repo`（owner: zatsugakumainichitoukou-byte, repo: zatsugaku-videos, access: push）→ 指示どおり clone。
2. `pip install --break-system-packages -q edge-tts numpy pillow playwright`
3. `topics.json` を読み、過去に扱ったテーマ・雑学を把握する。

## 1. 日替わりの組み合わせを決める（量産型に見せないため）
- **最初に `plan.json`（毛糸さんのネタ表）を見る。** 今日の日付があれば、テーマ・構成（format）・必ず入れる雑学・ショートの雑学（`short_segment_fact` は19:05、`short2_fact` は21:00）はそれに従い、下の日替わりルールより優先する（`style` と `voice_preset` はいつもどおり選ぶ）。指定の雑学に同じテーマの雑学を足して10個にする。`short2_fact` があれば21:00のショート（`short2`）に使う。`avoid_all` に書かれたものは、その期間は使わない。
- `tuning.json` の重み（毎週のデータで自動調整される）に比例して選ぶ。重みの高いものほど多く使うが、下の「前日と同じものを避ける」ルールのほうを優先する。`title_tips` があればタイトル・つかみに反映する。ジャンルも `tuning.json` の `genre` の重みで選ぶ（ここにないジャンルも時々は試してよい）。
`topics.json` の直近の記録を見て、**前日と同じものを避けて**次の3つを選ぶ（同じ組み合わせが直近7日に無いように）。
- **見た目** `style`: `pastel` / `night` / `note` / `pop`
- **声** `voice_preset`: `nanami` / `nanami_calm` / `keita` / `keita_bright`
- **構成** `format`（直近3日と同じものは避ける）:
  - `10選` … 「その1〜その10」。
  - `クイズ` … 「第1問〜第10問」。1シーン目で問題を出し「3秒で考えてみてください」と言い、そのシーンに `"pause": 3` を付ける（captionは問題文だけにする）。2シーン目で「正解は…」と解説。
  - `ランキング` … 「第10位〜第1位」の順に、意外度などの基準を最初に宣言して紹介。
  - `本当？ウソ？` … 「1つ目〜10個目」。それっぽい説を言い、2シーン目で本当かウソかを明かして理由を説明（ウソの説も、世間でよく信じられている誤解に限る。でっち上げはしない）。
  - `深掘り` … 1つの大きなテーマ（例：「なぜ空は青い？」）を8〜10段階で掘り下げる。tagは「ステップ1〜10」。
- tag の文言は構成に合わせて変える。`short.segment` はそのtagの値を指定する。

## 2. 台本づくり（毎回いちばん手をかける工程）
- テーマを1つ決める（食べ物／動物／人体／宇宙／日本語／歴史／生活用品／地理 など。直近7日と同じジャンルは避け、過去と同じ雑学は使わない）。
- **雑学を決める前に、被りチェックをする（毎日）。**
  1. `topics.json` の全日付の `facts`・`long_title`・`short_title`・`short2_title`・`short3_title` と、`scripts/*.json` の `say` を、候補の雑学のキーワードで検索する。
  2. Metricoolの過去の本編の目次も見る：`getScheduledPosts`（brandId 8198074、timezone Asia/Tokyo）を**7日ずつ**区切って開設日（2026-11-18）から昨日まで、`_save_result_to_file: true` で取り、`youtubeData.type == "video"` の `text` の「■目次」以降を jq で抜き出して照合する。
  3. すでに扱った雑学（同じ事実。言い方が違っても中身が同じものを含む）は、同じテーマの別の雑学に替える。ネタ表の指定の雑学が被っていた場合も同じ。替えたものは報告に書く。
- **本編は10分前後を目標**にする（YouTubeの再生時間を稼ぎ、8分以上で動画の途中に広告を入れられるようにするため）。**8分未満は不可**（下の第3章の WARNING が出たら台本を足して作り直す）。**上限はない**ので、12分などになっても削らずそのまま使ってよい。雑学は**10個**選ぶ。**1つずつWebSearchで裏付けを取る**。確認できないもの・俗説・諸説あるものは使わない（使うなら「〜という説があります」と明示）。
- 医療・お金・事件など繊細な話題、実在の人物の噂話、ネガティブで不快な内容は扱わない。
- 毎回、冒頭のつかみ・言い回し・タイトルの型を変える。前日までと同じ構成文を使い回さない（YouTubeの「量産型コンテンツ」判定を避けるため）。
- `scripts/YYYYMMDD.json` を作る。形式は `scripts/food5.json` と同じ:
  - `slug`: `YYYYMMDD`、`channel`: `雑学太郎`、`style`、`voice_preset`、`format`（上で決めたもの）
  - **冒頭のルール（本編の離脱対策。守らないと make_video.py がエラーで止まる）**
    - 導入は**1シーンだけ**。ナレーションは**70字以内**で、最初の5秒で問いかける。
    - あいさつ・自己紹介・「今日は〜を紹介します」のような前置きは入れない。1文目から、今日いちばん意外な雑学の**問い**を言い切る（例：「クレオパトラの時代に近いのは、ピラミッドと月面着陸、どっち？」）。
    - 2文目で「答えは◯番目で」「最後まで見ればわかります」のように、**答えを後に引っぱる**。
    - いちばん意外な雑学（`short2.segment`）は**後半**に置く。ランキングなら1位。
    - 途中、3〜4個ごとに「次はさらに意外です」「残り3つ、ここからが本番です」のような**先を見たくなる一言**を、各ネタの最後のシーンに入れる（毎回同じ言い方にしない）。
  - `scenes`: 導入1＋各ネタ3〜4シーン×10＋まとめ1。各ネタは「つかみ（問いかけ）→答え→理由・しくみ→意外な補足や身近な例」の流れで、ただの言い換えで水増ししない。各シーンに `tag`（構成に合わせた文言／"まとめ"）、`theme`（同じtagは同じ番号。0〜5を順に繰り返す）、`heading`（15字前後）、`emoji`（1文字。シーンごとに変えてよい）、`say`（ナレーション。1シーン80〜130字）。
  - `tiktok`（TikTok版。**雑学1つだけ・1分ちょっと**）: `{"segment": <short2.segmentと同じtag>, "hook": {...}, "outro": {...}, "extra": [ ]}`。`segment` を省くと `short2.segment`（21時のショートと同じ、いちばん意外な雑学）を使う。`hook` を省くと `short2.hook`。`outro` はYouTubeやSNSの名前を出さない締め（例：「毎日ひとつ、人に話したくなる雑学をお届けしています。」）。61秒に届かないときだけ `extra` に補足シーン（heading/emoji/say）を1〜2個足す。95秒を超えたら言い回しを短くする（どちらもWARNINGが出る）。`tiktok_tags` はもう使わない。
  - `chapter_names`（任意）: チャプター名を変えたいときだけ `{"その1": "バナナはベリー"}` のように書く。
  - `thumbnail`: text（20字以内）, sub, emoji, tag
  - **ショートの割り当て（毎日）**：その回で**いちばん意外で、一文で言い切れる雑学を21:00の `short2`** に、**2番目の雑学を19:05の `short`** に、**3番目の雑学を12:00の `short3`** に使う（3本とも別の雑学）。
  - `short`: 10個のうち**2番目に意外な雑学**を `segment` に指定。`hook`（「〜って知ってましたか？」型のつかみ）と `outro`（続きは本編へ誘導）を書く。切り出すパートの1シーン目が「ふたつめは〜」等で始まる場合は `say_short` を付ける。
  - `short2`（2本目のショート・21:00公開）: `short` と同じ形式（segment / tag / title / description / tags / hook / outro）。`segment` には `short` と**別の**、**いちばん意外で一文で言い切れる雑学**を指定する（同じだとエラーになる）。`hook` は `short` と違う型にする（例：1本目が「知ってましたか？」なら2本目は「◯◯と△△、どっちだと思いますか？」や言い切り型）。タイトル・説明文・最初のコメントも1本目と別の文にする。パートの1シーン目を言い換えるときは `say_short2` を付ける。
  - `short3`（3本目のショート・12:00公開、2026-12-27から）: `short` と同じ形式。`segment` には `short`・`short2` と**別の**、**3番目に意外な雑学**を指定する。**量産型に見せないため、3本で型をそろえない**：`hook` の型（問いかけ／二択／言い切り／数字から入る など）、題名の書き出し、最初のコメントを、`short`・`short2` のどれとも違うものにする。昼に見る人向けに、短く軽い言い方にする。
  - **ショート2本の冒頭のルール（離脱対策。毛糸さんの了承済み・2026-12-24）**：伸び悩んだショートは、最初の5〜10秒で大きく離脱していた。
    - `hook` の次のシーンで、**つかみと同じ問い・同じ内容を繰り返さない**。すぐに新しい情報（答え、理由、具体的な数や場面）に入る。
    - 「9つ目の説」「第2位は」「第8問」「最後は」「お待たせしました」など、**本編用の順番の前置きはショートでは削る**。
    - どちらも、切り出すパートの1シーン目に `say_short`（`short`）・`say_short2`（`short2`）・`say_short3`（`short3`）を必ず付けて、ショート用に言い換える（本編の `say` はそのままでよい）。
    - 例：つかみ「クリスマスにフライドチキン。これ、世界中でやっていると思いますか？」→ ×「9つ目の説。クリスマスにフライドチキンを食べるのは、世界共通の習慣」→ ○「アメリカの定番は、七面鳥やハム。日本でチキンが広まったきっかけは、1974年の広告でした」
  - 「まとめ」シーンの呼びかけはYouTube・TikTok共通で使うので、「チャンネル登録」「フォロー」など特定のSNSの言葉は使わない（例：「毎日ひとつ雑学をお届けしています。また明日！」）。
  - タイトル・説明文・タグ（long と short それぞれ）。説明文の最後に必ず「※この動画はAIツールを使って制作しています。」を入れる。ショートのタイトル末尾に `#雑学 #shorts`。**ショートのタイトルは答えを言い切る形**にする（例：「デンマークでは大みそかに椅子から飛び降りて新年を迎える #雑学 #shorts」）。「本当？」「ウソ？」「〜って知ってた？」などの問いかけや「？」は使わない（`？` が入っていると make_video.py がエラーで止まる）。

## 3. 動画の生成
```
python3 pipeline/make_video.py scripts/YYYYMMDD.json out --frames   # 静止画チェック
```
`out/work_long/`・`out/work_short/`・`out/work_short2/` のJPGを数枚 Read で目視し、文字のはみ出し・不自然な改行（行頭の「」」「ゃ」、行末の「「」など）や、見出しが単語の途中で折り返していないか確認。気になる場合は見出しを短くする。問題があれば台本の文言を直す。
```
python3 pipeline/make_video.py scripts/YYYYMMDD.json out
```
出力: `out/YYYYMMDD_long.mp4`, `out/YYYYMMDD_short.mp4`, `out/YYYYMMDD_short2.mp4`, `out/YYYYMMDD_short3.mp4`, `out/YYYYMMDD_tiktok.mp4`（雑学1つの縦型・TikTok用、1分ちょっと）, `out/YYYYMMDD_thumb.png`
- 本編は**8分以上**（目標10分前後・上限なし。長くても削らない）、TikTok版は**61秒以上**にする（どちらも短いとWARNINGが出る）。出たら台本を足して作り直す。
- 本編の作成には20分ほどかかる。

## 4. 公開用URLの用意
動画ファイルは main に入れない。別ディレクトリで孤立ブランチ `upload-YYYYMMDD` を作り、6ファイル（long / short / short2 / short3 / tiktok / thumb）だけをコミットして push する。
URL: `https://raw.githubusercontent.com/zatsugakumainichitoukou-byte/zatsugaku-videos/upload-YYYYMMDD/<ファイル名>`

## 5. YouTubeへ投稿予約（Metricool。blogId `8198074`、`createScheduledPost`）
Metricoolは予約時に動画を自社サーバーへコピーするので、GitHubのURLは予約の時点で読めればよい。Zapierはもう使わない。
1. **横動画**：公開日時は今日の **19:00**（timezone `Asia/Tokyo`。すでに過ぎていたら今から5分後）。
   - `providers`: `[{"network":"youtube"}]`、`media`: 横動画のraw URL、`videoThumbnailUrl`: サムネのraw URL
   - `text`: 説明文。`out/YYYYMMDD_meta.json` の `long.chapters` を「■目次」の見出しの下にそのまま貼る（YouTubeが自動で目次にする）。最後に「※この動画はAIツールを使って制作しています。」
   - `youtubeData`: `{"title": "<タイトル>", "type": "video", "privacy": "public", "tags": [...], "category": "EDUCATION", "madeForKids": false, "isAiGeneratedContent": false}`
2. **ショート**：公開日時は今日の **19:05**。`media`: ショートのraw URL。`youtubeData` の `type` は `"short"`、ほかは同じ（サムネは付けない）。説明文の1行目付近に「▶本編（フル版）はこちら https://www.youtube.com/channel/UC5btyvlkpQWNlyMhDj2I6Rg/videos」を入れる。
3. **ショート2本目**：公開日時は今日の **21:00**。`media`: `YYYYMMDD_short2.mp4` のraw URL。タイトル・説明文・タグは `out/YYYYMMDD_meta.json` の `short2`。ほかは1本目のショートと同じ（本編への誘導行も入れる、サムネは付けない）。
3b. **ショート3本目**：公開日時は今日の **12:00**（本編より先に出るので、説明文の誘導行は「▶本編（フル版）は今夜19時公開 https://www.youtube.com/channel/UC5btyvlkpQWNlyMhDj2I6Rg/videos」にする）。`media`: `YYYYMMDD_short3.mp4` のraw URL。タイトル・説明文・タグは meta の `short3`。ほかは1本目と同じ。間に合わない控えの形（平らなアニメ・第3章）で作った日も、作れれば出す。どうしても作れない日は12:00を出さずに、そのことを報告に書く（19:00〜21:00の枠を優先する）。
4. 横動画・ショート3本とも `firstCommentText` に、チャンネルからの最初のコメントを入れる（あとで毛糸さんが手で「固定」する）。どちらも**意見が分かれて、ちょっとした議論が起きそうな問いかけ**にする（参考動画の方針）。二択や「どっち派？」で、どちらを選んでも間違いではないもの。横動画の例：「この中で一番『知っても役に立たない』のは何番？」「正直、◯番はウソだと思った人いる？」。ショートは、その雑学に合わせた問いかけ（例：ピラミッドとクレオパトラの話なら「タイムスリップできるなら、ピラミッドを作ってる時代とクレオパトラの時代、どっちに行く？」）。政治・宗教・特定の人や地域を下げる話題、炎上を狙う言い方は避ける。1〜2行、絵文字1つ程度、URLは入れない（本編へは毛糸さんが手で「関連動画」を設定している）。毎日同じ文にならないよう、ネタに合わせて変える。もし `firstCommentText` 付きでエラーになったら、外して予約し直し、報告に書く。
5. 返ってきた `uuid` と `plannerUrl` を控える。エラーが出たら1回だけ再試行し、それでも失敗したらそこで止めて報告する。
6. 予約したら作業を終えてよい（公開はMetricoolが行う）。翌日のレポートで公開を確認する。

## 6. 記録
- `topics.json` に `{"date", "theme", "format", "style", "voice_preset", "facts":[...], "long_title", "short_title", "short2_title", "short3_title", "metricool_uuids":[...]}（uuidは本編・ショート・ショート2・ショート3の順）（YouTubeの動画IDは予約時点では分からないので、タイトルで記録する）` を追記。
- `anime/YYYYMMDD/`（今までの形で作った日は `scripts/YYYYMMDD.json`）と `topics.json` を main にコミットして push（`git -c push.negotiate=true push origin main`）。
- 最後に、タイトル4本・動画URL4本・扱った雑学の一覧を短く報告する。

## 7. Instagramリール・TikTokへの投稿予約（Metricool、毎日）
有料プラン（Starter）なので投稿数の上限はない。**毎日**両方に出す。
1. `getBrandSettings` で instagram と tiktok が接続済みか確認。未接続のネットワークは飛ばす。
2. 使う動画は、**Instagramは今日のショート**（`YYYYMMDD_short.mp4`）、**TikTokは今日のTikTok版**（`YYYYMMDD_tiktok.mp4`、雑学1つの縦型・1分ちょっと）。どちらも `upload-YYYYMMDD` ブランチの raw URL。
3. `createScheduledPost` を**ネットワークごとに1件ずつ**作る。公開日時は今日の **19:10**（YouTubeのショートの直後。timezone `Asia/Tokyo`。すでに過ぎていたら今から5分後）。
   - Instagram: providers `[{"network":"instagram"}]`、`instagramData`: `{"type":"REEL","showReelOnFeed":true,"isAiGenerated":true}`。キャプションは2〜3行＋改行＋ハッシュタグ5〜8個（#雑学 #豆知識 ほか内容に合うもの）＋「YouTubeで本編公開中」。
   - TikTok: providers `[{"network":"tiktok"}]`、`tiktokData`: `{"privacyOption":"PUBLIC_TO_EVERYONE","isAigc":true,"title":"<短いタイトル>"}`。キャプションは1〜2行（その1つの雑学の答えを言い切る形）＋ハッシュタグ3〜5個。
   - Instagramは `firstCommentText` にYouTubeと同じく意見が分かれそうな問いかけを入れる（あとで毛糸さんが手で固定する）。エラーになったら外して予約し直し、**報告の最後に「Instagramに投稿するコメント」としてその文面を書く**（毛糸さんが手で投稿・固定する）。
   - TikTokは外部からコメントを付けられないので、**毛糸さんが手で投稿・固定する**。その日のTikTok版に合ったコメント文（意見が分かれそうな問いかけ。1〜2行、絵文字1つ程度、URLは入れない）を作り、**報告の最後に「TikTokに投稿するコメント」としてそのまま貼れる形で書く**。
   - 文面はYouTubeのコピペにせず、各SNS向けに書き分ける。
4. エラーが出たら1回だけ再試行し、それでも失敗したら記録して報告する。
5. `sns_log.json` に `{"date","instagram":true/false,"tiktok":true/false}` を追記して main に push。
