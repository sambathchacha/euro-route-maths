// Sens de référence du jeu. Sections de voies, relief haut (m), biomes,
// ouvrages (p pont, t tunnel), eau et caractère régional.
const rows=`
paris bruxelles 333 150 T p Escaut et cultures de Picardie
bruxelles amsterdam 333 60 T p delta Rhin-Meuse et polders
bruxelles luxembourg 322 550 TC p Meuse et plateau ardennais
luxembourg strasbourg 222 410 C p Moselle et col de Saverne
luxembourg francfort 222 480 C p Moselle et Hunsrück
paris lyon 323 570 T p Yonne et vignobles bourguignons
strasbourg zurich 222 580 CA p Rhin et Jura
berlin prague 322 590 C pt Elbe et monts Métallifères
prague vienne 212 650 C p hauts plateaux de Vysočina et Morava
zurich milan 212 1160 A pt lac des Quatre-Cantons et Saint-Gothard
barcelone madrid 322 1230 MS p Èbre et plateau castillan
paris londres 222 190 TO p Somme et Manche
bruxelles londres 322 160 TO - plaine flamande et Manche
paris bordeaux 323 180 TO p Loire et Charente
bordeaux madrid 222 1450 OAS pt Adour et Sierra de Guadarrama
bordeaux lyon 222 980 T pt Dordogne et Massif central
lyon marseille 333 210 TM p vallée du Rhône
marseille barcelone 233 320 M p étangs languedociens et col du Perthus
lyon geneve 222 640 TA pt Ain et cluse de Nantua
geneve milan 212 1380 A pt Arve et Mont-Blanc
geneve zurich 222 850 A p Léman et plateau suisse
strasbourg francfort 233 180 C p plaine du Rhin
strasbourg kehl 222 145 C p Rhin et Deux Rives
kehl munich 232 800 C p Neckar et Jura souabe
amsterdam francfort 333 350 TC p Rhin inférieur et Ruhr
amsterdam hambourg 322 120 TC p IJssel et Weser
francfort hambourg 232 580 C p Fulda et landes de Lunebourg
francfort munich 333 540 C p Main et Danube
hambourg copenhague 322 110 CN p Petit et Grand Belt
hambourg berlin 222 120 C p lacs du Mecklembourg
berlin varsovie 222 180 C p Oder et Warta
prague varsovie 212 620 C p Sudètes et Oder
zurich munich 222 750 AC pt lac de Constance et Allgäu
munich vienne 223 680 AC p Inn et vallée du Danube
vienne budapest 322 290 CS p Leitha et plaine pannonienne
varsovie budapest 212 970 CAS pt Tatras et vallée du Váh
milan rome 333 760 TAM pt Pô et Apennins
rome naples 333 390 M p Liri et Campanie
lisbonne porto 323 360 MO p Mondego et pinèdes
porto madrid 222 1100 OS pt Douro et Meseta
lisbonne seville 222 310 M p Guadiana et chênes-lièges
seville madrid 223 820 MS t Sierra Morena et Manche espagnole
marseille nice 332 390 M pt massif de l’Estérel et Var
nice milan 222 540 MT pt côte ligure et Apennins
naples palerme 222 1060 M pt Calabre et détroit de Messine
rome palerme 222 140 M - mer Tyrrhénienne
naples athenes 222 740 M pt Adriatique et golfe de Corinthe
vienne zagreb 222 940 CAC pt Semmering et Mur
budapest zagreb 222 330 SC p lac Balaton et Drave
zagreb belgrade 222 170 CS p plaine de la Save
budapest belgrade 222 180 S p Danube et champs de Voïvodine
belgrade athenes 222 790 SM pt Morava et Vardar
belgrade bucarest 111 500 S p Danube et Banat
bucarest athenes 112 1150 SAM pt Danube et Balkans
londres edimbourg 321 340 O p Tyne et côte du Northumberland
londres dublin 332 350 O pt côte galloise et mer d’Irlande
dublin edimbourg 213 380 O p mer d’Irlande et collines écossaises
copenhague oslo 222 210 N pt Øresund et côte du Kattegat
copenhague stockholm 222 340 N pt Øresund et lac Vättern
oslo stockholm 2+3 250 N pt Vänern et forêts du Värmland
paris lille 333 160 T p Somme et Artois
paris reims 322 260 T p Marne et Champagne
reims metz 222 350 TC p Meuse et Argonne
metz strasbourg 222 410 C p Sarre et Vosges du Nord
lille reims 322 210 T p canal du Nord et champs de betteraves
luxembourg metz 222 330 C p Moselle et bassin sidérurgique
metz nancy 222 260 C p Moselle et Meurthe
nancy dijon 222 510 CT p plateau de Langres et Vingeanne
strasbourg besancon 222 420 C p plaine d’Alsace et Doubs
besancon dijon 222 330 CT p Saône et plaine dijonnaise
paris rouen 332 180 TO p boucles de la Seine
rouen caen 222 170 O p Risle et bocage normand
caen rennes 222 310 O p Sélune et baie du Mont-Saint-Michel
rennes brest 222 300 O p vallée du Gouët et rade de Brest
brest nantes 222 210 O p rade de Lorient et Vilaine
rennes nantes 222 100 O p vallée de la Vilaine et bocage
nantes bordeaux 222 150 O p marais poitevin et Charente
tours nantes 222 110 TO p vallée de la Loire
paris orleans 333 180 T - Beauce céréalière
orleans tours 333 145 T p Loire et forêt de Blois
tours bordeaux 323 170 TO p Vienne et vignobles charentais
orleans clermont 222 420 T p Sologne et Allier
orleans limoges 222 450 T p Creuse et bocage limousin
limoges toulouse 222 490 TM pt Dordogne et causses du Quercy
limoges clermont 122 990 T p plateau de Millevaches et Sioule
bordeaux toulouse 222 180 OM p Garonne et vergers
bordeaux biarritz 333 90 O p pinèdes des Landes et Adour
biarritz toulouse 222 650 OM p Gave de Pau et piémont pyrénéen
toulouse perpignan 223 220 M p canal du Midi et étangs littoraux
montpellier perpignan 333 120 M p Aude et lagunes
montpellier marseille 323 170 M p Camargue et Rhône
montpellier clermont 222 1120 MT pt viaduc de Millau sur le Tarn et Aubrac
marseille lyon 333 210 MT p vallée du Rhône
nice lyon 333 390 MT pt Estérel et vallée du Rhône
lyon dijon 333 350 T p Saône et vignobles du Mâconnais
lyon clermont 222 900 T pt Loire et monts du Lyonnais
lyon grenoble 322 620 TA p Isère et seuil de Rives
grenoble annecy 222 560 A pt Grésivaudan et lac du Bourget
annecy dijon 222 750 ACT pt cluse de Nantua et plaine de Bresse
sxb-centre sxb-gare ... 145 C p bras de l’Ill
sxb-centre orangerie ... 145 C p Ill et parc
sxb-gare orangerie ... 145 C p anciens remparts et canal
sxb-centre illkirch ... 150 C p canal du Rhône au Rhin
orangerie kehl ... 145 C p passerelle du Rhin
sxb-centre kehl ... 145 C p Rhin et bassin Vauban
sxb-gare illkirch ... 150 C p berges de l’Ill
sxb-gare molsheim ... 185 C - canal de la Bruche
orangerie saverne ... 210 C - canal de la Marne au Rhin
orangerie haguenau ... 165 C p Zorn et forêt
haguenau saverne ... 245 C p Moder et collines
saverne molsheim ... 300 C - piémont des Vosges
molsheim obernai ... 260 C - coteaux viticoles
obernai selestat ... 310 C p vignobles et Giessen
selestat colmar ... 260 C p Fecht et vignes
colmar illkirch ... 200 C - canaux et Ried
`
export const corridors={}
for(const row of rows.trim().split('\n')){
  const [a,b,lanes,peak,regions,works,...text]=row.split(' ')
  const key=a+'/'+b
  if(corridors[key]) throw Error(key)
  corridors[key]={lanes,peak:+peak,regions,works,landscape:text.join(' ')}
}

// Indices inclusifs des secteurs de transfert, dans le sens de référence.
export const transfers={
  'paris/londres':[8,9], 'bruxelles/londres':[7,8],
  'naples/palerme':[9,9], 'rome/palerme':[3,11], 'naples/athenes':[5,9],
  'londres/dublin':[11,12], 'dublin/edimbourg':[6,7]
}

export const lakes={
  'zurich/milan':'Quatre-Cantons','geneve/zurich':'Léman',
  'lyon/geneve':'Léman','zurich/munich':'Constance','budapest/zagreb':'Balaton',
  'grenoble/annecy':'Bourget','annecy/dijon':'Annecy',
  'copenhague/stockholm':'Vättern','oslo/stockholm':'Vänern'
}
export const coasts=new Set(`marseille/barcelone marseille/nice nice/lyon nice/milan
lisbonne/porto londres/edimbourg copenhague/oslo copenhague/stockholm hambourg/copenhague
caen/rennes rennes/brest brest/nantes bordeaux/biarritz toulouse/perpignan
montpellier/perpignan montpellier/marseille belgrade/athenes bucarest/athenes`.split(/\s+/))

// Cours d’eau repères, sans prétendre inventorier tous les franchissements.
export const rivers={}
for(const row of `
Escaut paris/bruxelles
Rhin bruxelles/amsterdam strasbourg/zurich strasbourg/francfort strasbourg/kehl amsterdam/francfort orangerie/kehl sxb-centre/kehl
Meuse bruxelles/luxembourg reims/metz
Moselle luxembourg/strasbourg luxembourg/francfort luxembourg/metz metz/nancy
Yonne paris/lyon
Elbe berlin/prague
Morava prague/vienne belgrade/athenes
Èbre barcelone/madrid
Somme paris/londres paris/lille
Loire paris/bordeaux tours/nantes orleans/tours orleans/clermont lyon/clermont
Adour bordeaux/madrid bordeaux/biarritz
Dordogne bordeaux/lyon limoges/toulouse
Rhône lyon/marseille marseille/lyon nice/lyon montpellier/marseille
Ain lyon/geneve annecy/dijon
Arve geneve/milan
Neckar kehl/munich
Weser amsterdam/hambourg
Fulda francfort/hambourg
Main francfort/munich
Oder berlin/varsovie prague/varsovie
Danube munich/vienne budapest/belgrade belgrade/bucarest bucarest/athenes
Leitha vienne/budapest
Váh varsovie/budapest
Pô milan/rome nice/milan
Liri rome/naples
Mondego lisbonne/porto
Douro porto/madrid
Guadiana lisbonne/seville
Var marseille/nice
Mur vienne/zagreb
Drave budapest/zagreb
Save zagreb/belgrade
Tyne londres/edimbourg
Glomma oslo/stockholm
Marne paris/reims
Sarre metz/strasbourg
Vingeanne nancy/dijon
Doubs strasbourg/besancon
Saône besancon/dijon lyon/dijon
Seine paris/rouen
Risle rouen/caen
Sélune caen/rennes
Gouët rennes/brest
Vilaine brest/nantes rennes/nantes
Charente nantes/bordeaux
Vienne tours/bordeaux
Creuse orleans/limoges
Sioule limoges/clermont
Garonne bordeaux/toulouse
Gave-de-Pau biarritz/toulouse
Aude toulouse/perpignan montpellier/perpignan
Tarn montpellier/clermont
Isère lyon/grenoble grenoble/annecy
Ill sxb-centre/sxb-gare sxb-centre/orangerie sxb-gare/illkirch selestat/colmar colmar/illkirch
Bruche sxb-gare/molsheim
Zorn orangerie/saverne orangerie/haguenau
Moder haguenau/saverne
Giessen obernai/selestat
`.trim().split('\n')){
  const [river,...keys]=row.split(' ')
  for(const key of keys)rivers[key]=river
}

export const bridgeSector={'paris/londres':6,'naples/athenes':11,'montpellier/clermont':7,
  'oslo/stockholm':2,'bucarest/athenes':2,'sxb-centre/kehl':10,'orangerie/kehl':9}
export const tunnelSector={'naples/athenes':3,'londres/dublin':9,'copenhague/oslo':1,
  'copenhague/stockholm':1,'geneve/milan':5,'zurich/milan':7,'nice/milan':4}
