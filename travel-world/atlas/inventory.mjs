import {readFileSync, writeFileSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import {fileURLToPath} from 'node:url'

export function inventory(){
  const window = {}
  runInNewContext(readFileSync(new URL('../../js/europeData.js',import.meta.url),'utf8'),{window})
  const maps = {}
  for(const [id,{travel,cities,routes}] of Object.entries(window.ERM.Data.MAPS)){
    maps[id]={travel,cities:cities.map(({id,name,code,country,lat,lon,monument})=>
      ({id,name,code,country,lat,lon,monument})), routes}
  }
  return JSON.parse(JSON.stringify(maps))
}

if(process.argv[1]===fileURLToPath(import.meta.url)){
  const maps=inventory()
  const lines=items=>items.map(x=>'      '+JSON.stringify(x)).join(',\n')
  writeFileSync(new URL('network.json',import.meta.url),'{\n'+Object.entries(maps).map(([id,m])=>
    '  '+JSON.stringify(id)+': {\n    "travel": '+JSON.stringify(m.travel)+',\n    "cities": [\n'+lines(m.cities)+'\n    ],\n    "routes": [\n'+lines(m.routes)+'\n    ]\n  }').join(',\n')+'\n}\n')
}
