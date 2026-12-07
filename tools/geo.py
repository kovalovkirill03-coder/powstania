import json, os
from shapely.geometry import shape, box, mapping
NE=os.path.expanduser(os.environ.get('NE_SRC', '~/Documents/Komandir/ne-src/'))
B=box(13.5,43.8,40.5,55.6)
def rnd(g):
    def r(c): return [[round(x,2),round(y,2)] for x,y in c]
    out=[]
    gs=[g] if g.geom_type in('Polygon','LineString') else list(g.geoms)
    for p in gs:
        if p.geom_type=='Polygon':
            if p.area<0.02: continue
            out.append(r(p.exterior.coords))
        elif p.geom_type=='LineString': out.append(r(p.coords))
    return out
C={}
for f in json.load(open(NE+'ne_10m_admin_0_countries_ukr.geojson'))['features']:
    g=shape(f['geometry'])
    if not g.intersects(B): continue
    g=g.intersection(B).simplify(0.04)
    if g.is_empty: continue
    iso=f['properties'].get('ADM0_A3') or f['properties'].get('ISO_A3')
    C[iso]=rnd(g)
R=[]
for f in json.load(open(NE+'ne_50m_rivers_lake_centerlines.geojson'))['features']:
    g=shape(f['geometry'])
    if not g.intersects(B): continue
    if f['properties'].get('scalerank',9)>6: continue
    g=g.intersection(B).simplify(0.03)
    if g.is_empty: continue
    for l in rnd(g): R.append(l)
open('web/js/geo.js','w').write('const GEO='+json.dumps({'c':C,'r':R},separators=(',',':'))+';\n')
print(sorted(C), len(R))
