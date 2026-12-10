set -e
npx esbuild src/embed.jsx --bundle --minify --format=iife --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=dist/embed.js --log-level=warning
npx tailwindcss -c tailwind.embed.js -i src/index.css -o dist/embed.css --minify 2>/dev/null
python3 - <<'P'
import re
css=open('dist/embed.css').read();js=open('dist/embed.js').read()
# đổi tên keyframes để không đụng web chính
names=set(re.findall(r'@keyframes ([\w-]+)',css))
for n in sorted(names,key=len,reverse=True):
    css=re.sub(r'(@keyframes )'+n+r'\b',r'\1wt-'+n,css)
    css=re.sub(r'(animation(?:-name)?:[^;}]*?)\b'+n+r'\b',lambda m:m.group(1)+'wt-'+n,css)
# phạm vi các lớp tự viết (không phải utility) vào #wtroot
out=[];i=0
def scope(sel):
    parts=[]
    for x in sel.split(','):
        x=x.strip()
        if x.startswith('#wtroot') or x.startswith('@') or x in('html','body','#root') or x.startswith(('from','to')) or re.match(r'^\d',x): parts.append(x)
        elif x.startswith(('html','body','#root')): parts.append('#wtroot')
        else: parts.append('#wtroot '+x)
    return ','.join(parts)
res='';depth_kf=False
for m in re.finditer(r'([^{}]+)\{([^{}]*)\}|(@[^{]+\{)|(\})',css):
    if m.group(3):
        res+=m.group(3);depth_kf=m.group(3).startswith('@keyframes');continue
    if m.group(4): res+='}';depth_kf=False;continue
    sel,body=m.group(1),m.group(2)
    if depth_kf: res+=sel+'{'+body+'}'
    else: res+=scope(sel)+'{'+body+'}'
open('dist/wtembed.js','w').write('/* Cây Điều Ước (React) — bundle nhúng */\nconst WTCSS='+repr(res).replace('</','<\\/')+';\n'+js+'\n')
print(len(res),len(js))
P
