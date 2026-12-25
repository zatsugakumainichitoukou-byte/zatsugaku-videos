# 映画版の meta.json を、前に作った文面（old_meta.json）と時刻表から作る
import json,os
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
old=json.load(open(D+'/src/old_meta.json'));tl=json.load(open(D+'/work/tl.json'));T={l['id']:l['t'] for l in tl['lines']}
ch=[('o1','オープニング'),('q1a','第1問 田作り'),('q2a','第2問 おせちの始まり'),('q3a','第3問 数の子'),('q4a','第4問 海老'),('q5a','第5問 祝い箸'),('q6a','第6問 重箱の四段目'),('q7a','第7問 あんこ餅のお雑煮'),('q8a','第8問 伊達巻'),('q9a','第9問 きんとん'),('q10a','第10問 お餅の境目'),('e1','まとめ')]
f=lambda s:f"{int(s)//60}:{int(s)%60:02d}"
chap='\n'.join(f"{'0:00' if i==0 else f(T[k]-.3)} {n}" for i,(k,n) in enumerate(ch))
m=dict(old);m['style']='film';m['voice_preset']='w2';m['format']='クイズ'
L=dict(old['long']);L['chapters']=chap;L['seconds']=round(tl['end'],2)
L['description']=("丸いお餅と四角いお餅、日本のどこで分かれるか知っていますか？ 答えは最後の10問目で。\n"
 "大みそかの夜のおばあちゃんの台所から、元日のお雑煮まで。田作り、数の子、祝い箸、重箱、伊達巻、栗きんとん…おせちとお雑煮の「なぜ？」を、太郎といっしょに10問のクイズで解いていきます。\n\n"
 "■目次\n"+chap+"\n\n何問わかったか、コメントで教えてください！\n\n"
 "※由来やいわれには諸説あり、地域や家庭によっても違います。角餅と丸餅は、高知や鹿児島など、ほかにも例外があります。\n"
 "※見やすさのため、一部の物は実物より大きく描いています。\n※地図：国土地理院「地球地図日本」を加工して作成\n※参考：農林水産省のおせち・お雑煮に関するページ ほか\n\n"
 "※この動画はAIツールを使って制作しています。\n#雑学 #豆知識 #おせち #お雑煮 #お正月")
m['long']=L
json.dump(m,open(D+'/meta.json','w'),ensure_ascii=False,indent=1);print(chap,'\n',f(tl['end']))
