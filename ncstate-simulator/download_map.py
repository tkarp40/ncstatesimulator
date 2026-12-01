import json, urllib.request, urllib.parse, pathlib, time
p=pathlib.Path(__file__).resolve().parent
bbox='35.755,-78.735,35.812,-78.625'
q=f'[out:json][timeout:180];(way[building]({bbox});way[highway]({bbox});way[natural=water]({bbox});way[leisure=park]({bbox}););out geom;'
for endpoint in ['https://overpass.private.coffee/api/interpreter','https://overpass.kumi.systems/api/interpreter']:
 try:
  print('Downloading Raleigh map from',endpoint,flush=True)
  req=urllib.request.Request(endpoint,data=urllib.parse.urlencode({'data':q}).encode(),headers={'User-Agent':'NCStateSimulatorPrototype/0.3'})
  with urllib.request.urlopen(req,timeout=240) as r: d=json.load(r)
  if not d.get('elements') or d.get('remark'): raise ValueError('Incomplete map')
  (p/'world.json').write_text(json.dumps(d,separators=(',',':')))
  print('Saved',len(d['elements']),'features');break
 except Exception as e: print(e)
else: raise SystemExit('Map download failed. Try again later.')
# Elevation samples, optional; Open-Meteo uses Copernicus DEM.
try:
 n=15; lat=[35.755+i*.057/(n-1) for i in range(n) for j in range(n)]; lon=[-78.735+j*.110/(n-1) for i in range(n) for j in range(n)]; vals=[]
 for k in range(0,len(lat),75):
  url='https://api.open-meteo.com/v1/elevation?'+urllib.parse.urlencode({'latitude':','.join(map(str,lat[k:k+75])),'longitude':','.join(map(str,lon[k:k+75]))})
  with urllib.request.urlopen(url,timeout=60) as r: vals.extend(json.load(r)['elevation'])
 if len(vals)!=n*n or any(v is None for v in vals): raise ValueError('Incomplete elevation')
 (p/'elevation.json').write_text(json.dumps({'n':n,'values':vals}));print('Elevation saved')
except Exception as e: print('Elevation unavailable; procedural fallback:',e)

