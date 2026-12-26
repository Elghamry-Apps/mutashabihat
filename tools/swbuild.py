#!/usr/bin/env python3
"""يحدّث sw.js: رقم الإصدار + بصمة كل ملف، حتى يحمّل التحديث الملفات المتغيرة فقط.
الاستخدام: python3 tools/swbuild.py 3.27.0"""
import hashlib,os,re,sys,json
os.chdir(os.path.dirname(os.path.abspath(__file__))+"/..")
ver=sys.argv[1]
s=open("sw.js",encoding="utf-8").read()
PRE=json.loads(re.search(r"const PRE=(\[.*?\]);",s).group(1))
h=lambda f:hashlib.md5(open(f,"rb").read()).hexdigest()[:10]
lazy=[f for f in sorted(os.listdir(".")) if re.search(r"\.(js|json|svg|png|woff2|html)$",f) and f not in PRE and f!="sw.js" and not f.startswith(".")]
H={"./":h("index.html")}
for f in PRE+lazy:
    if f!="./":H[f]=h(f)
s=re.sub(r'const CACHE="[^"]*";',f'const CACHE="dabt-mutashabihat-v{ver}";',s)
s=re.sub(r"const H=\{.*?\};","const H="+json.dumps(H,ensure_ascii=False,separators=(",",":"))+";",s,flags=re.S)
open("sw.js","w",encoding="utf-8").write(s)
print("v"+ver,len(H),"files")
