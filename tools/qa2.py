from playwright.sync_api import sync_playwright
import json
res={}
with sync_playwright() as p:
    b=p.chromium.launch(executable_path="/usr/bin/google-chrome")
    for w,h,n in [(1366,900,"desktop"),(390,844,"mobile")]:
        pg=b.new_page(viewport={"width":w,"height":h});errs=[]
        pg.on("pageerror",lambda e:errs.append("PAGE:"+str(e)))
        pg.on("console",lambda m:errs.append("CON:"+m.text) if m.type=="error" and "ERR_TUNNEL" not in m.text and "Failed to load resource" not in m.text else None)
        pg.goto("file://"+__import__("os").path.abspath(__import__("sys").argv[1] if len(__import__("sys").argv)>1 else "index.html"));pg.wait_for_timeout(800)
        visited=[];wide=[]
        def chk(tag):
            sw=pg.evaluate("document.documentElement.scrollWidth")
            if sw>w+2: wide.append((tag,sw))
        for trk in ["life","ielts"]:
            if trk=="ielts":
                pg.locator('.trk button').nth(1).click();pg.wait_for_timeout(400)
            # sidebar items
            n_items=pg.locator('#side .nv').count()
            for k in range(n_items):
                if n=="mobile": pg.click('.mmenu');pg.wait_for_timeout(350)
                el=pg.locator('#side .nv').nth(k);label=el.get_attribute('aria-label')
                el.click();pg.wait_for_timeout(450);visited.append(trk+":side:"+label);chk(label)
                # interact a bit
                for sel in ['.tab >> nth=1','.gtopt >> nth=0','.grc >> nth=0','.kc >> nth=0']:
                    try:
                        if pg.locator(sel).count(): pg.locator(sel).first.click(timeout=800);pg.wait_for_timeout(200)
                    except Exception as e: pass
                try:
                    if pg.locator('#sheet .x, .x').count(): pg.keyboard.press("Escape")
                except: pass
            # home cards
            if n=="mobile":pg.click('.mmenu');pg.wait_for_timeout(300)
            pg.locator('#side .nv[data-v=home]').click();pg.wait_for_timeout(400)
            for k in range(pg.locator('.hqc').count()):
                pg.locator('#side .nv[data-v=home]').click(force=True) if n=="desktop" else (pg.click('.mmenu'),pg.wait_for_timeout(300),pg.locator('#side .nv[data-v=home]').click())
                pg.wait_for_timeout(350)
                c=pg.locator('.hqc').nth(k);lab=c.locator('b').inner_text()
                c.click();pg.wait_for_timeout(500);visited.append(trk+":card:"+lab);chk(lab)
                for sel in ['.tab >> nth=1','.gtopt >> nth=0','.gtc >> nth=0','.kc >> nth=0','.grc >> nth=0','[data-act=gwater]']:
                    try:
                        if pg.locator(sel).count(): pg.locator(sel).first.click(timeout=800);pg.wait_for_timeout(200)
                    except Exception: pass
        # roadmap open a lesson
        if n=="mobile":pg.click('.mmenu');pg.wait_for_timeout(300)
        pg.locator('#side .nv[data-v=road]').click();pg.wait_for_timeout(500)
        try:
            pg.locator('[data-act=lesson], .lesson, .ul button').first.click(timeout=1500);pg.wait_for_timeout(500);visited.append("lesson")
        except Exception as e: visited.append("lesson-skip")
        if n=="desktop":
            pg.click('.stog');pg.wait_for_timeout(400);chk("mini");pg.click('.mexp');pg.wait_for_timeout(400)
        res[n]={"visited":len(visited),"errors":errs[:10],"overflow":wide[:10]}
        pg.close()
    b.close()
print(json.dumps(res,ensure_ascii=False,indent=1))
