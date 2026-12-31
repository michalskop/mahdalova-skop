"""Přepočet jmenovitých hlasování o válečných pravomocích 2025-2026.
Sněmovna: XML clerk.house.gov. Senát: Voteview (HS119). Použití: python -I overeni_hlasovani.py <pracovní složka>"""
import csv,sys,os,re,collections,urllib.request,xml.etree.ElementTree as ET
sys.stdout.reconfigure(encoding='utf8')
here=os.path.dirname(os.path.abspath(__file__)); w=sys.argv[1]
def get(u,f):
    p=os.path.join(w,f)
    if not os.path.exists(p):
        r=urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}); open(p,'wb').write(urllib.request.urlopen(r,timeout=120).read())
    return p
rows=list(csv.DictReader(open(os.path.join(here,'hlasovani-war-powers.csv'),encoding='utf-8-sig')))
print('hlasování',len(rows),collections.Counter(r['komora'] for r in rows),collections.Counter(r['zeme'][:9] for r in rows))
H=collections.defaultdict(list)
for r in rows:
    if r['komora']!='Sněmovna': continue
    t=ET.parse(get(r['zdroj_url'],r['zdroj_url'].split('evs/')[1].replace('/','_'))).getroot()
    c=collections.Counter()
    for v in t.iter('recorded-vote'):
        l=v.find('legislator');x=v.find('vote').text;c[(l.get('party'),x)]+=1
        if l.get('party')=='R' and x in('Yea','Aye'): H[(l.get('unaccented-name'),l.get('state'))].append((r['datum'],r['zeme'][:9]))
    y=sum(n for (p,x),n in c.items() if x in('Yea','Aye')); n_=sum(n for (p,x),n in c.items() if x in('Nay','No'))
    ry=c[('R','Yea')]+c[('R','Aye')]; dn=c[('D','Nay')]+c[('D','No')]
    ok=(y,n_,ry,dn)==tuple(int(r[k]) for k in('pro','proti','republikani_pro','demokrate_proti'))
    print(r['datum'],t.findtext('.//legis-num'),y,n_,'R',ry,'Dproti',dn,'OK' if ok else 'NESEDÍ')
print('\nSNĚMOVNA republikáni aspoň jednou pro:',len(H))
for k,v in H.items(): print(k,len(v),v)
mem={m['icpsr']:m for m in csv.DictReader(open(get('https://voteview.com/static/data/out/members/S119_members.csv','m.csv'),encoding='utf8'))}
rc={(int(r['session']),int(r['clerk_rollnumber'])):r for r in csv.DictReader(open(get('https://voteview.com/static/data/out/rollcalls/S119_rollcalls.csv','rc.csv'),encoding='utf8'))}
vt=collections.defaultdict(list)
for v in csv.DictReader(open(get('https://voteview.com/static/data/out/votes/S119_votes.csv','v.csv'),encoding='utf8')): vt[v['rollnumber']].append(v)
S=collections.defaultdict(list)
for r in rows:
    if r['komora']!='Senát': continue
    s,n=map(int,re.search(r'vote_119_(\d)_(\d+)',r['zdroj_url']).groups())
    q=rc.get((s,n))
    if not q: print(r['datum'],'NENALEZENO'); continue
    inv='POZOR' in r['vysledek']; c=collections.Counter()
    for v in vt[q['rollnumber']]:
        p=mem[v['icpsr']]['party_code']; x='Y' if v['cast_code'] in'123' else 'N' if v['cast_code'] in'456' else '-'
        c[(p,x)]+=1
        if p=='200' and x==('N' if inv else 'Y'): S[mem[v['icpsr']]['bioname']].append((r['datum'],r['zeme'][:9]))
    y=sum(n for (p,x),n in c.items() if x=='Y'); no=sum(n for (p,x),n in c.items() if x=='N')
    ok=(y,no,c[('200','Y')],c[('100','N')])==tuple(int(r[k]) for k in('pro','proti','republikani_pro','demokrate_proti'))
    print(r['datum'],q['date'],q['bill_number'],y,no,'R',c[('200','Y')],'Dproti',c[('100','N')],'OK' if ok else 'NESEDÍ')
print('\nSENÁT republikáni aspoň jednou na straně rezoluce:',len(S))
for k,v in S.items(): print(k,len(v),v)
