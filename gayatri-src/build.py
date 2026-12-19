# Builds ../gayatri.html from part*.txt (run: python3 gayatri-src/build.py)
import glob, json, re, os
d=os.path.dirname(os.path.abspath(__file__))
verses=[]; last=0
for f in sorted(glob.glob(d+'/part*.txt'), key=lambda x:int(re.findall(r'part(\d+)',x)[0])):
    for ln in open(f,encoding='utf-8').read().splitlines():
        if not ln.strip(): continue
        if ln.startswith('# '): verses.append({"h":ln[2:].strip()}); continue
        n,lab,l1,l2=ln.split('|'); last=int(n)
        dd={"n": n+(' · '+lab if lab else ''), "t": l1.strip()+'\n'+l2.strip()}
        if lab: dd["m"]=lab
        verses.append(dd)
note="இதுவரை சேர்க்கப்பட்டவை: 1–%d / 704"%last
html='''<!DOCTYPE html>
<html lang="ta"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><link rel="manifest" href="manifest.json"><meta name="theme-color" content="#7a1020"><link rel="apple-touch-icon" href="apple-touch-icon.png"><meta name="apple-mobile-web-app-capable" content="yes">
<title>சகல தேவதா காயத்ரி மந்திரங்கள்</title><link rel="stylesheet" href="style.css?v=27"></head>
<body><header><a class="btn" href="index.html">←</a><h1>ॐ சகல தேவதா காயத்ரி மந்திரங்கள்</h1><div class="fs"><button id="dec" aria-label="Smaller">A−</button><button id="rst" aria-label="Reset">A</button><button id="inc" aria-label="Larger">A+</button></div></header>
<main id="out"></main>
<script>window.PAGE={menu:"h",note:%s,link:"",verses:%s};</script>
<script src="app.js?v=27"></script></body></html>
''' % (json.dumps(note,ensure_ascii=False), json.dumps(verses,ensure_ascii=False,indent=0))
open(d+'/../gayatri.html','w',encoding='utf-8').write(html)
print(len(verses),'entries; last verse',last)
