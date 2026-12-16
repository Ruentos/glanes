import json,glob,sys,re
def k(m):
  m=re.sub(r"^(se |s')","",m.lower()).strip()
  return m[:-1] if m.endswith(("s","x")) and len(m)>4 else m
ex={k(e['mot']) for f in glob.glob('contenu/riches/*.json') for e in json.load(open(f,encoding='utf-8'))}
f=sys.argv[1]; d=json.load(open(f,encoding='utf-8'))
keep=[e for e in d if k(e['mot']) not in ex]
for e in d:
  if e not in keep: print('doublon retiré:',e['mot'])
open(f,'w',encoding='utf-8',newline='\n').write(json.dumps(keep,ensure_ascii=False,indent=2)+'\n')
