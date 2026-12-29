import sys,os,re;sys.path.insert(0,'/home/claude/solo');import splash
from playwright.sync_api import sync_playwright
from PIL import Image
D='/home/claude/solo/site/start/'
with sync_playwright() as p:
    b=p.chromium.launch()
    for f in sorted(os.listdir(D)):
        w,h,d=map(int,re.findall(r'\d+',f)[:3]);g=b.new_page(viewport={'width':w,'height':h},device_scale_factor=d);g.set_content('<style>body{margin:0}'+splash.CSS+'</style><div id="sp"></div>');g.screenshot(path=D+f);Image.open(D+f).convert('RGB').save(D+f,optimize=True);g.close()
    print(sum(os.path.getsize(D+f) for f in os.listdir(D))//1024,'KB')
