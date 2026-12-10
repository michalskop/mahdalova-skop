import csv,collections,glob,statistics,os,sys
import xml.etree.ElementTree as ET
sys.stdout.reconfigure(encoding='utf-8')
D=sys.argv[1]; ns={'v':'http://www.volby.cz/ps/'}
r=list(csv.DictReader(open(os.path.join(D,'csu_OBY02E_vytah_vsechny-obce_2025-12-31_celkem-a-0-14.csv'),encoding='utf-8-sig')))
tot={};ch={}
for x in r: (tot if x['VekSkupZakl']=='VEKC' else ch)[x['UZ01234596C']]=float(x['Hodnota'] or 0)
o=list(csv.DictReader(open(os.path.join(D,'ekcr_exekuce-obce_stav-2026-10-01.csv'),encoding='utf-8-sig')))
n=collections.Counter();p=collections.Counter()
for x in o:
    k=x['kod_obce_zuj']
    if k in tot: n[x['okres']]+=int(x['pocet_osob']); p[x['okres']]+=tot[k]-ch.get(k,0)
res={}
for f in glob.glob(os.path.join(D,'volby-PS2025_okresy','*.xml')):
    for ok in ET.parse(f).getroot().findall('v:OKRES',ns):
        u=ok.find('v:UCAST',ns)
        s={h.get('KSTRANA'):int(h.get('HLASY')) for h in ok.findall('v:HLASY_STRANA',ns)}
        pl=int(u.get('PLATNE_HLASY'))
        res[ok.get('NAZ_OKRES')]=dict(ano=s['22'],spd=s['6'],pl=pl,ucast=float(u.get('UCAST_PROC')),obalky=int(u.get('VYDANE_OBALKY')),z=int(u.get('ZAPSANI_VOLICI')))
# Praha nema okresni soubor, bereme radek za kraj 1 z celostatniho XML
cr=ET.parse(os.path.join(D,'volby-PS2025_vysledky-CR-kraje.xml')).getroot()
for kr in cr.findall('v:KRAJ',ns):
    if kr.get('CIS_KRAJ')=='1':
        u=kr.find('v:UCAST',ns)
        s={h.get('KSTRANA'):int(h.find('v:HODNOTY_STRANA',ns).get('HLASY')) for h in kr.findall('v:STRANA',ns)}
        res['Praha']=dict(ano=s['22'],spd=s['6'],pl=int(u.get('PLATNE_HLASY')),ucast=float(u.get('UCAST_PROC')),obalky=int(u.get('VYDANE_OBALKY')),z=int(u.get('ZAPSANI_VOLICI')))
m=sorted((k for k in res if k in p),key=lambda k:-n[k]/p[k])
print('okresu',len(m),'chybi', [k for k in p if k not in res])
ex=[n[k]/p[k]*100 for k in m]
ab=[(res[k]['ano']+res[k]['spd'])/res[k]['pl']*100 for k in m]
print('korelace ANO+SPD',round(statistics.correlation(ex,ab),2),'ANO',round(statistics.correlation(ex,[res[k]['ano']/res[k]['pl'] for k in m]),2),'ucast',round(statistics.correlation(ex,[res[k]['ucast'] for k in m]),2))
for name,g in [('10 nejvyssich',m[:10]),('10 nejnizsich',m[-10:])]:
    pl=sum(res[k]['pl'] for k in g)
    print(name, 'exekuce %.1f'%(sum(n[k] for k in g)/sum(p[k] for k in g)*100),'ANO %.1f SPD %.1f soucet %.1f'%(sum(res[k]['ano'] for k in g)/pl*100,sum(res[k]['spd'] for k in g)/pl*100,sum(res[k]['ano']+res[k]['spd'] for k in g)/pl*100),'ucast %.1f'%(sum(res[k]['obalky'] for k in g)/sum(res[k]['z'] for k in g)*100))
    print('  ',[(k,round(n[k]/p[k]*100,1),round((res[k]['ano']+res[k]['spd'])/res[k]['pl']*100,1),res[k]['ucast']) for k in g])

print('exekuce 1.10.2026: osob',sum(int(x['pocet_osob']) for x in o),'exekuci',sum(int(x['pocet_exekuci']) for x in o))
for name in ('Obrnice','Vřesová','Most'):
    for x in o:
        if x['nazev_obce']==name:
            k=x['kod_obce_zuj']; print(name,x['pocet_osob'],tot[k]-ch.get(k,0),'%.1f'%(int(x['pocet_osob'])/(tot[k]-ch.get(k,0))*100))
# podily v krajich: jmenovatel = obyvatele 15+ k 31. 12. 2025 z OBY02D (vsechny obce kraje)
K=list(csv.DictReader(open(os.path.join(D,'csu_OBY02D_obyvatele-5lete-skupiny-kraje.csv'),encoding='utf-8-sig')))
pop=collections.Counter()
for x in K:
    if x['Rok']=='2025' and x['Pohlaví']=='Celkem' and x['Ukazatel'].startswith('Počet obyvatel k 31. 12.'):
        v=x['Věkové skupiny (pětileté)']; h=float(x['Hodnota'])
        if v=='Celkem': pop[x['ČR, kraje']]+=h
        elif v in ('0','1 - 4','5 - 9','10 - 14'): pop[x['ČR, kraje']]-=h
for kraj in sorted(pop):
    a=sum(int(x['pocet_osob']) for x in o if kraj in ('Česko',) or x['kraj']==kraj)
    print(kraj,a,int(pop[kraj]),'%.2f'%(a/pop[kraj]*100))
P=list(csv.DictReader(open(os.path.join(D,'ekcr_exekuce-povinni_stav-2026-10-01.csv'),encoding='utf-8-sig')))
print('povinni',len(P),'2+ %.1f'%(sum(int(r['exekuci'])>=2 for r in P)/len(P)*100),'prumer %.2f'%(sum(int(r['exekuci']) for r in P)/len(P)))
