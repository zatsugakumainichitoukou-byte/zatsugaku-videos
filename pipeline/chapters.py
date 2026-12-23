#!/usr/bin/env python3
"""anime/YYYYMMDD/meta.json の {CHAPTERS} を、書き出しで出来た out/YYYYMMDD_long_time.json の時刻で埋める
usage: python3 pipeline/chapters.py anime/YYYYMMDD out "名前1|名前2|…"（折り返し(mid)と締め(outro)を除いた区間の数だけ。最初はオープニング）"""
import sys, json
d, out, names = sys.argv[1].rstrip("/"), sys.argv[2], sys.argv[3].split("|"); slug = d.split("/")[-1]
T = json.load(open(f"{out}/{slug}_long_time.json")); seg = [g for g in T["segments"] if g["kata"] not in ("mid", "free", "outro")]
assert len(seg) == len(names), f"区間{len(seg)}個に対して名前{len(names)}個"
f = lambda s: f"{int(s) // 60}:{int(s) % 60:02d}"; L = []
last = None
for i, (g, n) in enumerate(zip(seg, names)):
    t = 0 if i == 0 else max(g["a"], 10) if i == 1 else g["a"]
    if last is not None and t - last < 10: sys.exit(f"ERROR 「{n}」が前の章から10秒未満")
    L.append(f"{f(t)} {n}"); last = t
o = [g for g in T["segments"] if g["kata"] == "outro"]
if o and T["end"] - o[0]["a"] >= 10: L.append(f"{f(o[0]['a'])} まとめ")
p = f"{d}/meta.json"; m = json.load(open(p)); m["long"]["description"] = m["long"]["description"].replace("{CHAPTERS}", "\n".join(L)); m["long"]["seconds"] = T["end"]
json.dump(m, open(p, "w"), ensure_ascii=False, indent=1); print("\n".join(L))
