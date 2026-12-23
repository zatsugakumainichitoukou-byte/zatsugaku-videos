#!/usr/bin/env python3
"""全アニメの動画（横・縦）を作る。手順は pipeline/anime/ANIME.md
usage:
  python3 pipeline/make_anime.py anime/YYYYMMDD/long.json out --voice          声だけ作り、各行の長さと区切りの時刻を表示
  python3 pipeline/make_anime.py anime/YYYYMMDD out --frames 0 2.5   その秒の静止画を並べた out/anime_check.png を作る（省略時は16枚）
  python3 pipeline/make_anime.py anime/YYYYMMDD out                  out/YYYYMMDD_short2_anime.mp4 を書き出す
失敗したら0以外で終わり、mp4は残さない（その日は通常版の short2 を使う）。
"""
import sys, os, json, glob, base64, re, subprocess, wave, hashlib, shutil, tempfile
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, HERE)
import make_video as mv
S = 48000; FPS = 30

def voices(spec, cache):
    os.makedirs(cache, exist_ok=True)
    v, rate, pitch = mv.VOICES[spec.get("voice_preset", "nanami")]
    for i, l in enumerate(spec["lines"]):
        w = mv.tts_cached(l["say"], v, rate, cache, pitch); q = w[:-4] + "_trim.wav"
        if not os.path.exists(q):
            z = "silenceremove=start_periods=1:start_threshold=-45dB,areverse"
            mv.run(["ffmpeg", "-y", "-i", w, "-af", f"{z},{z}", "-ac", "1", q])
        l["wav"], l["dur"] = q, mv.dur(q)
        r = subprocess.run(["ffmpeg", "-i", q, "-af", "silencedetect=n=-38dB:d=0.09", "-f", "null", "-"], capture_output=True, text=True).stderr
        l["marks"] = [round(l["t"] + float(a), 2) for a in re.findall(r"silence_end: ([\d.]+)", r) if float(a) < l["dur"] - .1]
        print(f"[{i}] {l['t']:.2f}〜{l['t'] + l['dur']:.2f} 区切り{l['marks']} {l['say']}")
    end = spec["end"]; bad = []
    for a, b in zip(spec["lines"], spec["lines"][1:]):
        if a["t"] + a["dur"] > b["t"]: bad.append(f"声が重なる: {b['t']}秒の行は {a['t'] + a['dur'] + .2:.2f} 以降にする")
    last = spec["lines"][-1]
    if last["t"] + last["dur"] + .3 > end: bad.append(f"end は {last['t'] + last['dur'] + .5:.1f} 以上にする")
    if end < 1e8 and not 15 <= end <= 45: bad.append("長さ(end)は15〜45秒にする")
    return bad

def sfx(items, end, out):
    n = int(end * S); m = np.zeros(n + 3 * S); rng = np.random.default_rng(1)
    def whoosh(d):
        k = int(d * S); y = np.fft.rfft(rng.standard_normal(k)); q = np.fft.rfftfreq(k, 1 / S)
        y = np.fft.irfft(y * np.exp(-((np.log(q + 1) - np.log(1100)) / .7) ** 2), k); return y / abs(y).max() * np.sin(np.pi * np.linspace(0, 1, k) ** 1.6) * .3
    def pp(a, b, g):
        t = np.arange(int(.12 * S)) / S; return g * np.sin(2 * np.pi * (a * t + (b - a) * t * t / .24)) * np.exp(-t * 22) * np.minimum(1, t * 600)
    def bell(f):
        t = np.arange(int(1.6 * S)) / S; w = 2 * np.pi * f * t
        return .14 * (np.sin(w) + .5 * np.sin(2.76 * w) * np.exp(-t * 5)) * np.exp(-t * 3.2) * np.minimum(1, t * 500)
    def chop():
        t = np.arange(int(.09 * S)) / S; return .45 * (rng.standard_normal(len(t)) * np.exp(-t * 70) * .6 + np.sin(2 * np.pi * 190 * t) * np.exp(-t * 45))
    def add(t, y):
        i = int(t * S); y = y[:max(0, len(m) - i)]; m[i:i + len(y)] += y
    for it in items:
        t, k = it[0], it[1]
        if k == "whoosh": add(t, whoosh(it[2] if len(it) > 2 else .6))
        elif k == "pop": add(t, pp(450, 950, .28))
        elif k == "poplow": add(t, pp(300, 620, .3))
        elif k == "down": add(t, pp(520, 230, .3))
        elif k == "tick": add(t, pp(900, 1300, .14))
        elif k == "chop": add(t, chop())
        elif k == "bell": add(t, bell(1047))
        elif k == "chime": [add(t + j * .08, bell(f)) for j, f in enumerate((659, 784, 1047))]
        else: raise ValueError(f"知らない効果音: {k}（whoosh pop poplow down tick chop bell chime）")
    w = np.tanh(m[:n]) * .5
    with wave.open(out, "wb") as f: f.setnchannels(1); f.setsampwidth(2); f.setframerate(S); f.writeframes((w * 32767).astype("<i2").tobytes())

def mix(spec, work, slug):
    end = spec["end"]; seed = spec.get("bgm_seed") or int(hashlib.md5((slug + "anime").encode()).hexdigest()[:6], 16)
    mv.make_bgm(end, seed, f"{work}/bgm.wav"); sfx(spec.get("sfx", []), end, f"{work}/sfx.wav")
    cmd = ["ffmpeg", "-y"]; ls = spec["lines"]; n = len(ls)
    for l in ls: cmd += ["-i", l["wav"]]
    cmd += ["-i", f"{work}/bgm.wav", "-i", f"{work}/sfx.wav"]
    f = "".join(f"[{i}:a]adelay={int(l['t'] * 1000)}:all=1[v{i}];" for i, l in enumerate(ls)) + "".join(f"[v{i}]" for i in range(n))
    f += (f"amix=inputs={n}:normalize=0,apad=whole_dur={end},asplit[a][k];[{n}:a]aformat=channel_layouts=mono,volume=0.3[b];"
          f"[b][k]sidechaincompress=threshold=0.03:ratio=5:attack=20:release=350[bd];"
          f"[a][bd][{n + 1}:a]amix=inputs=3:normalize=0:duration=first,atrim=0:{end},loudnorm=I=-14:TP=-1.5[o]")
    mv.run(cmd + ["-filter_complex", f, "-map", "[o]", "-ar", "48000", "-ac", "2", f"{work}/mix.wav"])

def layout(spec, cache):
    """声の長さから、全部の行と区間の時刻を自動で決める"""
    t = 0.0; flat = []; segs = []
    for g in spec["segments"]:
        a = t; t += .45 if segs else .25; V = []
        for l in g["lines"]: l["t"] = 0; flat.append(l)
        voices({"voice_preset": spec.get("voice_preset"), "lines": g["lines"], "end": 1e9}, cache)
        for l in g["lines"]:
            m = [q for q in l["marks"]]; l["t"] = round(t, 3)
            V.append({"t": round(t - a, 3), "dur": l["dur"], "marks": [round(t - a + q, 2) for q in m], "cap": l.get("cap", l["say"]), **{q: l[q] for q in ("b", "fx") if q in l}})
            t += l["dur"] + l.get("after", .3) + .15
        t += .4; segs.append({**{k: v for k, v in g.items() if k != "lines"}, "a": round(a, 3), "len": round(t - a, 3), "V": V})
    spec["lines"] = flat; spec["end"] = round(t + .3, 2); return segs

def main():
    path, out = sys.argv[1], sys.argv[2]; d = os.path.dirname(path); slug = os.path.basename(d) + "_" + os.path.basename(path)[:-5]; os.makedirs(out, exist_ok=True)
    spec = json.load(open(path)); W, H = spec.get("size", [1920, 1080]); work = f"{out}/work_{slug}"; os.makedirs(work, exist_ok=True)
    segs = layout(spec, f"{out}/tts"); print("end", spec["end"], [(g["kata"], g["a"]) for g in segs])
    json.dump({"end": spec["end"], "segments": [{"kata": g["kata"], "a": g["a"], "tag": g.get("tag") or g.get("no") or "", "name": g.get("name", "")} for g in segs]}, open(f"{out}/{slug}_time.json", "w"), ensure_ascii=False)
    rd = lambda q: open(q, encoding="utf-8").read()
    if "--voice" in sys.argv: return
    days = [f"{d}/{q}" for q in spec.get("js", ["beats.js"]) if os.path.exists(f"{d}/{q}")]
    code = "\n".join(rd(q) for q in [f"{HERE}/anime/{n}.js" for n in ("map", "world", "parts", "mochi", "kata", "art", "beats")] + days); page = f"{work}/page.html"
    open(page, "w").write("<meta charset=utf-8><canvas id=c width=" + str(W) + " height=" + str(H) + "></canvas>" + "".join(f"<script>{q}</script>" for q in (
        "const SEGS=" + json.dumps(segs, ensure_ascii=False), code)))
    from playwright.sync_api import sync_playwright
    with sync_playwright() as pw:
        b = pw.chromium.launch(executable_path=shutil.which("google-chrome"), args=["--no-sandbox"]); g = b.new_page(); errs = []
        g.on("pageerror", lambda e: errs.append(str(e))); g.goto("file://" + os.path.abspath(page))
        if errs: sys.exit(errs[0])
        g.evaluate("document.fonts.load('900 40px \"Noto Sans CJK JP\"')")
        fr = lambda t: base64.b64decode(g.evaluate("t=>{x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;x.setLineDash([]);render(t);return c.toDataURL('image/jpeg',.92)}", t).split(",")[1])
        if "--still" in sys.argv:  # --still 秒 ファイル.png … 1枚だけ1280×720で書き出す（サムネ用）
            k = sys.argv.index("--still"); open(f"{work}/still.jpg", "wb").write(fr(float(sys.argv[k + 1])))
            mv.run(["ffmpeg", "-y", "-i", f"{work}/still.jpg", "-vf", "scale=1280:720:flags=lanczos", sys.argv[k + 2]]); return
        if "--frames" in sys.argv:
            ts = []
            for a in sys.argv[sys.argv.index("--frames") + 1:]:
                i, q = a.split(":"); g0 = segs[int(i)]; ts.append(g0["a"] + (g0["V"][int(q[1:].split("+")[0])]["t"] + float(q.split("+")[1]) if q[0] == "v" else float(q)))
            for q in glob.glob(f"{work}/c*.jpg"): os.remove(q)
            for i, t in enumerate(ts): open(f"{work}/c{i:02d}.jpg", "wb").write(fr(t))
            mv.run(["ffmpeg", "-y", "-i", f"{work}/c%02d.jpg", "-vf", f"scale={640 if W > H else 270}:-1,tile={4 if W > H else 9}x{-(-len(ts) // (4 if W > H else 9))}", "-frames:v", "1", f"{out}/check.png"]); return
        spec["sfx"] = g.evaluate("SFX()")
        # 区間ごとに書き出す（2つ並行。中身が同じ区間は作り直さない）
        cuts = [round(q["a"] * 30) for q in segs] + [round(spec["end"] * 30)]
        files = [f"{work}/s{i:02d}_{hashlib.md5((code + json.dumps(segs[max(0, i - 1):i + 2], ensure_ascii=False) + str(cuts[i:i + 2])).encode()).hexdigest()[:8]}.mp4" for i in range(len(segs))]
        if "--worker" in sys.argv:
            k = int(sys.argv[sys.argv.index("--worker") + 1]); load = [0, 0]; mine = []
            for i in sorted(range(len(segs)), key=lambda i: cuts[i] - cuts[i + 1]):
                w = load.index(min(load)); load[w] += cuts[i + 1] - cuts[i]
                if w == k: mine.append(i)
            for i in mine:
                if os.path.exists(files[i]): continue
                tmp = files[i][:-4] + ".part.mp4"
                e = subprocess.Popen(["ffmpeg", "-y", "-v", "error", "-f", "image2pipe", "-framerate", "30", "-c:v", "mjpeg", "-i", "-", "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-threads", "1",
                    "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-c:v", "libx264", "-crf", "25", "-preset", "veryfast", tmp], stdin=subprocess.PIPE)
                for f in range(cuts[i], cuts[i + 1]): e.stdin.write(fr(f / 30))
                e.stdin.close(); assert e.wait() == 0; os.replace(tmp, files[i]); print("区間", i, "OK", flush=True)
            return
    ps = [subprocess.Popen([sys.executable, *sys.argv, "--worker", str(k)]) for k in (0, 1)]
    if any([q.wait() for q in ps]): sys.exit("ERROR 書き出し失敗")
    open(f"{work}/v.txt", "w").writelines(f"file '{os.path.abspath(q)}'\n" for q in files)
    mv.run(["ffmpeg", "-y", "-f", "concat", "-safe", "0", "-i", f"{work}/v.txt", "-c", "copy", f"{work}/v.mp4"])
    mix(spec, work, slug)
    mv.run(["ffmpeg", "-y", "-i", f"{work}/v.mp4", "-i", f"{work}/mix.wav", "-map", "0:v", "-map", "1:a", "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-t", str(spec["end"]), "-movflags", "+faststart", f"{out}/{slug}.mp4"])

if __name__ == "__main__": main()
