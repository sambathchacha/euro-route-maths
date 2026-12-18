import manifest from './manifest.json' with {type:'json'}

// Aucun chargement de modèle ici. baseURL pointe sur le répertoire v77 déployé.
export function regionalTree(id, lod, baseURL) {
  if (!Object.hasOwn(manifest.trees,id) || ![0,1,2].includes(lod)) return null
  const level = manifest.trees[id].levels[lod]
  if (!level) return null
  return {...level, url:new URL(level.file,baseURL).href}
}
