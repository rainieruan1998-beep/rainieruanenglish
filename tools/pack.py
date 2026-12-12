#!/usr/bin/env python3
"""Nén web: đọc src/index.html (bản đầy đủ, dùng để kiểm tra), rút gọn JS bằng esbuild (nếu có), nén gzip + base64,
ghi ra index.html ở gốc kho (bản đăng lên GitHub Pages / artifact). Trình duyệt giải nén bằng DecompressionStream.
Dùng: cd src && python3 build.py && python3 ../tools/pack.py"""
import re,gzip,base64,subprocess,os,shutil,sys
root=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
src=os.path.join(root,"src","index.html");dst=os.path.join(root,"index.html")
s=open(src,encoding="utf-8").read()
m=re.search(r'<script>([\s\S]*?)</script>',s);js=m.group(1)
eb=shutil.which("esbuild") or next((p for p in ["/home/claude/wishtree/node_modules/.bin/esbuild",os.path.join(root,"node_modules/.bin/esbuild")] if os.path.exists(p)),None)
if eb:
    r=subprocess.run([eb,"--minify-whitespace","--minify-syntax","--target=es2020","--charset=utf8","--log-level=error"],input=js.encode(),capture_output=True)
    if r.returncode==0:js=r.stdout.decode()
    else:print("esbuild lỗi, giữ nguyên JS:",r.stderr.decode()[:300])
else:print("không có esbuild (npm i esbuild), chỉ nén gzip")
css=lambda t:re.sub(r'\s*([{};:,>])\s*',r'\1',re.sub(r'/\*[\s\S]*?\*/','',t)).replace(';}','}')
head=s[:m.start()];tail=s[m.end():]
head=re.sub(r'<style>([\s\S]*?)</style>',lambda x:'<style>'+css(x.group(1))+'</style>',head)
z=base64.b64encode(gzip.compress(js.encode("utf-8"),9)).decode()
boot=('<div id="zload" style="position:fixed;inset:0;display:grid;place-items:center;font:600 15px system-ui;color:#6b5a48;z-index:9999;pointer-events:none">Đang tải… 🌱</div>'
 '<script>(async()=>{const L=document.getElementById("zload");try{if(!("DecompressionStream" in window))throw 0;'
 'const b=Uint8Array.from(atob(document.getElementById("zdata").textContent),c=>c.charCodeAt(0));'
 'const t=await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).text();'
 'const e=document.createElement("script");e.text=t;document.body.appendChild(e);L&&L.remove()}'
 'catch(x){if(L)L.textContent="Trình duyệt quá cũ, hãy cập nhật Chrome / Safari / Edge để mở trang."}})()</script>')
out=head+'<script type="text/plain" id="zdata">'+z+'</script>'+boot+tail
open(dst,"w",encoding="utf-8").write(out)
print("src",len(s.encode()),"→ index.html",len(out.encode()),"bytes")
