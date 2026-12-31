# Taro Explains Japan — 毎日の制作・ストック手順書（スケジュール実行用）

英語チャンネル「Taro Explains Japan」（@TaroExplainsJapan、チャンネルID `UC1uY3Ut5EqQEuFN_VnTG24g`）の動画を、人の確認なしで作って予約する。決まりごとは `en/README.md`。

## 毛糸さんの決定（2026-12-29・最優先）
- **公開は 2027-01-01 から毎日。** 本編1本＋ショート1本。
- **今日からストックを作る**（使用量の上限で作れない日に備える）。1回の実行で1日分を作り、その日の予約まで入れる。
- **見た目は「アイコンの太郎」と映画版のアニメーションで固定。** 平らなアニメや絵文字の画面には下げない。変えるのは、毛糸さんが変えたいと言ったときか、こちらから提案して了承されたときだけ。
- 回らなくなったら（上限で作れない日が続く等）、勝手に本数を減らさず、報告して毛糸さんと決める。

## 0. 準備と「どの日を作るか」
1. リポジトリを add_repo（owner `zatsugakumainichitoukou-byte`, repo `zatsugaku-videos`, access `push`）→ clone。
2. `en/topics.json` を読む（作った日の記録）。Metricool の `getScheduledPosts`（brandId **`9384859`**、timezone `Asia/Tokyo`）で、2027-01-01 から先の予約を見る。
3. **対象日**＝2027-01-01 以降で、まだ本編の予約が入っていない最初の日。
4. 対象日が **今日から8日より先**なら、ストックは十分なので何も作らずに終わる（報告も不要。通知を出さずに終える）。
5. `en/plan.json` に対象日の欄があれば、それに従う（毛糸さんのネタ指定）。

## 1. テーマ選び
- 英語圏の人が「なぜ日本はこうなの？」と思うことを、**1本で1つの問い**として深く答える。例：Why do Japanese trains leave on time to the second? / Why are there vending machines everywhere in Japan? / Why do Japanese people take off their shoes indoors? / Why is the Japanese New Year so important?
- 文化・しくみ・習慣・歴史・言葉・食べ物・季節の行事。**扱わない**：医療・健康のアドバイス、お金・投資、法律の助言、政治の論争、宗教の優劣、特定の国や人を下げる話。
- `en/topics.json` の過去のテーマ・事実と被らないこと。雑学太郎（日本語）で使った事実を英語向けに作り直すのはよい（`topics.json` の facts を参考にしてよい）。
- 季節：公開日に合う行事（正月・成人の日・節分・桜…）があれば優先する。

## 2. 台本（英語）と裏付け
- `pipeline/film/FILM.md` の「良い映画にするための決まり」をそのまま守る（1本の筋、ナレーターと太郎の会話、言葉と同時に動く画面、止まらないカメラ、8〜14場面）。
- **言語**：`film.json` に `"lang": "en"` を必ず入れる（字幕のつなぎ方とロゴが英語になる）。
- **声**：N は `en_w`（女性）と `en_m`（男性）を1日ずつ交互（`en/topics.json` の前日の次）。T は `t2en`（太郎の英語。少し日本語なまりの男の子で、それでよい）。
- `say` は自然な話し言葉の英語。1行 8〜25 語。数字は読みにくいもの（年など）を英単語で書いてよい（"nineteen sixty-four"）。日本語の言葉は、ローマ字＋すぐ英語の説明（"kadomatsu, a pine-and-bamboo decoration"）。
- `cap`（字幕）は正しい表記。横は1行40字くらいまで（長いと自動で2行に分かれる）。縦は `|` で区切って1かたまり 2〜4語。
- 太郎は驚き・聞き返し役（"Wait, really?" "So that's why!"）。1〜2分に3回くらい。
- **事実は1つずつ Web で確かめる**（公的機関・大学・博物館・企業の公式・信頼できる報道）。確かめられないものは使わない。数字は出典どおり。
- 冒頭の決まり：最初の1行（70字程度まで）でいきなり大きな問いを出す。あいさつ・自己紹介・"In this video…" の前置きは入れない。答えは最後に出し、途中で "But that's not the strangest part." のような先を見たくなる一言を入れる。
- 本編は **8分以上**。

## 3. 制作（FILM.md の「作る順番」どおり）
- フォルダは `en/anime/YYYYMMDD/`（YYYYMMDD は対象日）。お手本は `anime/_sample/` と `anime/20261225/src/`。
- `verticals` は **`short` の1本だけ**（いちばん意外な部分を1つ、45〜60秒、`title` は英語2行）。
- `film.js` の `titles`・`labels`・`hud`・`thumb` の文字はすべて英語。和の字（漢字）を見せるのはよい（例：門松の字を板に出して、英語の説明を添える）。
- 順番：台本 → `time` → 裏で `voice` → 場面を書く → 全部の行を `still` で見て直す → `every4` → `cam` → `render long short` → `finish` → `thumb`。メモリ8GBなので重い処理は同時に走らせない。
- できた声は faster-whisper（small、language='en'）で文字に戻して台本と照らし、ずれた行は直す。
- サムネ：英語で4〜6語の大きな文字（例："WHY 1 MINUTE = SORRY?"）。

- **投稿前の検査（必ず。毛糸さんの了承 2026-12-31）**：`python3 pipeline/check_video.py <本編.mp4> <ショート.mp4>`。「要確認」の静止画を Read で見て、RUNBOOK.md 第3.5章の決まりで直すか残すかを決める（この章だけは RUNBOOK.md を読んでよい）。検査が済むまで upload ブランチに置かない。例：2027-01-03 のショートは、書き出した動画で絵が全部消えて背景だけになっていた。
- 報告に1行「検査：問題なし」または「検査：◯◯を直した／残した（理由）」と書く。

## 4. 公開用URL
孤立ブランチ `en-upload-YYYYMMDD` に `long.mp4`・`short.mp4`・`thumb.jpg` だけをコミットして push。URL は `https://raw.githubusercontent.com/zatsugakumainichitoukou-byte/zatsugaku-videos/en-upload-YYYYMMDD/<ファイル名>`。

## 5. 予約（Metricool `createScheduledPost`、blogId **`9384859`**、timezone `Asia/Tokyo`）
- **本編**：対象日の **22:00**（アメリカ東部の冬時間で同じ日の8時。日本時間17:00より前には予約しない）。`providers` `[{"network":"youtube"}]`、`media` 本編URL、`videoThumbnailUrl` サムネURL。
  - `youtubeData`: `{"title": <英語の題名>, "type": "video", "privacy": "public", "tags": [...], "category": "EDUCATION", "madeForKids": false, "isAiGeneratedContent": false}`
  - `text`（説明文・英語）：2〜3文の紹介 → 空行 → "Chapters" の下に `0:00 Intro` から始まる目次 → 空行 → "Sources:" と主な出典（サイト名）→ 最後に "This video was made with the help of AI tools."
- **ショート**：対象日の **23:00**（東部の同じ日の9時）。`type` は `"short"`、サムネなし。説明文の1行目に "Full video ▶ https://www.youtube.com/@TaroExplainsJapan/videos"。
- どちらも `firstCommentText` に、意見が分かれる英語の問いかけ（例："Would this work in your country? Yes or no?" "Which surprised you more — #1 or #2?"）。毎回言い方を変える。
- 題名：答えを言い切るか、強い問い（"Why Japanese Trains Are Never Late (It Started in 1872)"）。ショートの題名は答えを言い切る形、最後に "#shorts"。
- エラーは1回だけ再試行。だめなら止めて報告。

## 6. 記録と報告
- `en/topics.json` に `{"date","theme","question","facts":[...],"voice_preset","long_title","short_title","metricool_uuids":[...]}` を追記。`en/anime/YYYYMMDD/` と一緒に main へ push（`git -c push.negotiate=true push origin main`）。
- 報告（日本語・短く）：作った対象日、題名2本（日本語の意味も添える）、本編の長さ、扱った事実（一行ずつ・日本語）、ストックが何日先まであるか。
