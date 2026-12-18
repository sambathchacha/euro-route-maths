// [essences, cultures, palette des façades]
export const regions = {
  scandinavia:['épicéa, bouleau','orge, prés',['#be6044','#efc575','#e6e1d7']],
  temperate:['chêne, tilleul','blé, colza',['#e8d8ba','#ae735a','#bcb7ad']],
  central:['hêtre, sapin','seigle, vergers',['#e2ccaa','#b45b47','#dfdfd5']],
  mediterranean:['pin parasol, cyprès','oliviers, vignes',['#f2dbac','#d68a64','#fff5dc']],
  alpine:['mélèze, sapin','pâturages',['#eae2d4','#9d7356','#a79c91']],
  steppe:['peuplier, chêne','tournesol, céréales',['#dbb67b','#bd6948','#e6dac4']],
  atlantic:['chêne, pin maritime','prairies, maïs',['#bdb6ad','#dedacf','#99604b']]
}

const styles = {
  stone:['H1','H3','C1'], brick:['H2','H1','C2'], port:['C3','C2','H2'],
  south:['H3','H1','R2'], modern:['C1','C2','C3'], village:['H2','R3','H1']
}

// id, biome, style, densité %, altitude indicative (m), repère de paysage
export const identities = {}
for(const row of `
paris temperate stone 98 35 Seine et bassin parisien
bruxelles temperate brick 86 55 vallée de la Senne
amsterdam temperate brick 92 0 canaux et IJ
strasbourg central brick 83 140 Ill et Grande Île
berlin central modern 88 35 Spree et lacs
prague central stone 88 200 méandres de la Vltava
vienne central stone 91 170 Danube et contreforts boisés
zurich alpine modern 82 410 lac de Zurich et Limmat
milan temperate stone 94 120 Navigli et plaine du Pô
lyon temperate stone 90 170 confluence Rhône Saône
barcelone mediterranean south 96 15 littoral et Montjuïc
madrid steppe stone 94 660 plateau et Manzanares
londres atlantic brick 96 15 Tamise
lisbonne mediterranean south 88 40 collines de l’estuaire du Tage
bordeaux atlantic stone 82 10 méandre de la Garonne
marseille mediterranean port 88 20 Vieux-Port et massifs calcaires
geneve alpine stone 85 375 Rhône et Léman
rome mediterranean south 92 25 Tibre et collines
naples mediterranean south 96 20 baie et Vésuve
munich central stone 86 520 Isar et horizon alpin
francfort central modern 92 110 Main et tours
hambourg central port 84 10 port sur l’Elbe
copenhague scandinavia brick 84 10 détroit de l’Øresund
varsovie central modern 86 100 Vistule
budapest steppe stone 88 105 Danube et collines de Buda
athenes mediterranean south 98 90 bassin de l’Attique
oslo scandinavia modern 82 15 fjord et collines
stockholm scandinavia brick 86 20 archipel et Mälar
dublin atlantic brick 80 10 Liffey et baie
edimbourg atlantic stone 78 65 rocher du château et Forth
porto atlantic south 85 60 coteaux du Douro
seville mediterranean south 88 10 Guadalquivir
nice mediterranean south 90 15 baie des Anges
palerme mediterranean south 89 20 Conca d’Oro et port
zagreb central stone 77 120 Save et massif de Medvednica
belgrade steppe modern 84 115 confluence Save Danube
bucarest steppe modern 90 75 plaine de la Dâmbovița
luxembourg central stone 71 300 gorges de l’Alzette
kehl central village 48 140 Rhin
lille temperate brick 86 25 Deûle
rennes atlantic stone 76 35 Vilaine
nantes atlantic port 81 15 îles de Loire
toulouse mediterranean brick 82 145 Garonne et briques roses
montpellier mediterranean south 81 45 Lez et lagunes
dijon temperate stone 73 245 pied de la Côte
clermont temperate stone 73 390 chaîne des Puys
reims temperate stone 72 85 Vesle et vignobles
metz central stone 71 170 îles de la Moselle
nancy central stone 75 210 Meurthe
besancon central stone 68 250 boucle du Doubs
grenoble alpine modern 80 215 cuvette de l’Isère
annecy alpine village 69 450 lac et montagnes
rouen atlantic brick 78 15 Seine et coteaux
caen atlantic stone 68 15 Orne
brest atlantic port 72 50 rade et Penfeld
orleans temperate stone 70 105 Loire
tours temperate stone 74 50 Loire et Cher
limoges temperate stone 67 290 Vienne et collines
biarritz atlantic village 66 40 falaises du golfe de Gascogne
perpignan mediterranean south 73 40 Têt et Canigou
sxb-centre central brick 94 140 Grande Île
sxb-gare central modern 83 140 Fossé du Rempart
orangerie central village 48 140 parc et canal
illkirch central village 52 145 Ill et gravières
molsheim central village 49 175 vallée de la Bruche
saverne central village 48 190 seuil des Vosges
haguenau central village 53 150 Moder et forêt
obernai central village 49 185 piémont viticole
selestat central village 53 175 Ried et Ill
colmar central brick 66 195 Lauch et canaux
`.trim().split('\n')){
  const [id,region,style,density,height,...place]=row.split(' ')
  if(identities[id]) throw Error(id)
  identities[id]={region,style,density:+density/100,elevation:+height,landscape:place.join(' ')}
}

export function describe(city){
  const cfg=identities[city.id]
  const [trees,,colors]=regions[cfg.region]
  const palette=[...colors]
  if(cfg.style==='brick') palette.unshift('#a85339')
  if(cfg.style==='modern') palette.unshift('#889da7')
  const districts=[
    ['Z4',0,80,1,styles[cfg.style]],
    ['Z3',80,160,.8,['R1','R2','R3']],
    ['Z2',160,250,.55,['M1','I1']],
    ['Z1',250,340,.22,['I1','R3']]
  ]
  return {...city,...cfg,trees,palette,
    zones:districts.map(([id,start,end,factor,templates])=>({
      id,start,end,density:factor*cfg.density,templates:[...templates]})),
    reserved:[{name:city.monument,start:15,end:45,side:-1}],
    serviceOnly:['M2']}
}
