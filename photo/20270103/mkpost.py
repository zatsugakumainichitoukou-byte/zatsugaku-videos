import json
M=json.load(open('meta.json'));B='https://raw.githubusercontent.com/zatsugakumainichitoukou-byte/zatsugaku-videos/upload-20270103/20270103_'
def P(k,t,**x):print('##',k,t);print(json.dumps(dict(autoPublish=True,draft=False,shortener=False,mediaAltText=[],descendants=[],hasNotReadNotes=False,publicationDate=dict(dateTime='2027-01-03T'+t+':00',timezone='Asia/Tokyo'),**x),ensure_ascii=False));print()
for k,t,ty in(('long','19:00','video'),('short','19:05','short'),('short2','21:00','short'),('short3','17:30','short')):
    m=M[k];x=dict(videoThumbnailUrl=B+'thumb.jpg') if k=='long' else {}
    P(k,t,text=m['description'],firstCommentText=m['comment'],media=[B+k+'.mp4'],providers=[dict(network='youtube')],youtubeData=dict(title=m['title'],type=ty,privacy='public',tags=m['tags'],category='EDUCATION',madeForKids=False,isAiGeneratedContent=True),**x)
for k,t,f in(('instagram','19:10','short'),('instagram2','21:05','short2')):P(k,t,text=M[k]['text'],firstCommentText=M[k]['comment'],media=[B+f+'.mp4'],providers=[dict(network='instagram')],instagramData=dict(type='REEL',showReelOnFeed=True,isAiGenerated=True))
for k,t,f in(('tiktok','19:10','tiktok'),('tiktok2','21:05','short')):P(k,t,text=M[k]['text'],firstCommentText='',media=[B+f+'.mp4'],providers=[dict(network='tiktok')],tiktokData=dict(privacyOption='PUBLIC_TO_EVERYONE',isAigc=True,title=M[k]['title']))
