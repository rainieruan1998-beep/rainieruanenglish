set -e
npx esbuild src/main.jsx --bundle --minify --format=iife --jsx=automatic --define:process.env.NODE_ENV='"production"' --outfile=dist/app.js --log-level=warning
npx tailwindcss -i src/index.css -o dist/app.css --minify 2>/dev/null
python3 - <<'P'
js=open('dist/app.js').read().replace('</script','<\\/script');css=open('dist/app.css').read()
html=f'''<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Cây Điều Ước · Rainie's English Journey</title><meta name="claude:search" content="An animated anime-style wishing tree drawn in SVG that grows from a seed through five stages on a grassy mound. Switch between a galaxy night sky with shooting stars and a blue daytime sky with drifting clouds. Read motivational English-learning quotes and hang red wish tags on the tree."><style>{css}</style></head><body><div id="root"></div><script>{js}</script></body></html>'''
open('dist/index.html','w').write(html);print(len(html))
P
