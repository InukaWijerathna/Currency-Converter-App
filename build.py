import base64,glob,json
s=open('index.html').read()
flags={p[6:9]:'data:image/svg+xml;base64,'+base64.b64encode(open(p,'rb').read()).decode() for p in glob.glob('flags/*.svg')}
js='const flags='+json.dumps(flags)+';\n'+open('app.js').read().replace("flags/'+c+'.svg","'+flags[c]+'")
open('Converter.html','w').write(s.replace(' src="rates.js">','>'+open('rates.js').read()).replace(' src="app.js">','>'+js)+'<!--'+open('flags/LICENSE').read()+'-->')
