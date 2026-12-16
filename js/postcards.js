// Une ligne par image locale : identifiant, auteur, licence et source.
(() => {
const root = new URL('../assets/postcards/',document.currentScript.src);
const photos = {
  "berlin": ["Pierre-Selim Huard", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Berlin_-_0266_-_16052015_-_Brandenburger_Tor.jpg"],
  "biarritz": ["Vorlod", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Rocher_de_la_Vierge_-_Biarritz.jpg"],
  "bordeaux": ["Blaue Max", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Bordeaux_-_Juillet_2012_%2885%29.JPG"],
  "colmar": ["Xiyang Xing", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:ColmarFrance.jpg"],
  "haguenau": ["Camgrbr", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Parcours_de_sant%C3%A9_gros_ch%C3%AAne_%283%29.jpg"],
  "hambourg": ["Evgenii Salganik", "CC BY 4.0", "https://commons.wikimedia.org/wiki/File:Elbphilharmonie_2025.jpg"],
  "kehl": ["Remi.leblond", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:PasserelleMimram-J2R-RemiLEBLOND.jpg"],
  "lille": ["PIERRE ANDRE LECLERCQ", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Lille%2C_la_Vieille_Bourse_%28PA00107639%29.jpg"],
  "londres": ["Christian David", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Elizabeth_Tower_and_the_north_front_of_the_Palace_of_Westminster%2C_London.jpg"],
  "lyon": ["Sergey Ashmarin", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Church_of_Notre_Dame_de_Fourviere_-_Lyon%2C_France_-_panoramio.jpg"],
  "metz": ["Patrick", "CC BY-SA 2.0", "https://commons.wikimedia.org/wiki/File:Metz_%28Moselle%29_-_Cath%C3%A9drale_Saint-%C3%89tienne_%2832283913217%29.jpg"],
  "montpellier": ["Wolfgang Staudt", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Place_de_la_Com%C3%A9die_%282377437375%29.jpg"],
  "nancy": ["Berthold Werner", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Nancy_Place_Stanislas_BW_2015-07-18_14-00-16.jpg"],
  "nantes": ["Guilhem Vellut", "CC BY 2.0", "https://commons.wikimedia.org/wiki/File:Les_Machines_de_l%27Ile_%40_Nantes_%287929839186%29.jpg"],
  "orangerie": ["Jonathan M", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Absolute_Pavillon_Jos%C3%A9phine_01.jpg"],
  "paris": ["Benh LIEU SONG", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Tour_Eiffel_Wikimedia_Commons.jpg"],
  "reims": ["Gennadii Saus i Segura", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Exterior_view_of_the_west_facade_of_Notre-Dame_Cathedral_in_Reims.jpg"],
  "rennes": ["Eusebius", "CC BY 3.0", "https://commons.wikimedia.org/wiki/File:Rennes_-_Parlement_de_Bretagne.jpg"],
  "rome": ["FeaturedPics", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"],
  "saverne": ["Mickaël Schauli", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Fa%C3%A7ade_c%C3%B4t%C3%A9_ville_du_ch%C3%A2teau_des_Rohan_%C3%A0_Saverne.jpg"],
  "selestat": ["Selestat", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Biblioth%C3%A8que_Humaniste_de_nuit.jpg"],
  "strasbourg": ["David Iliff", "CC BY-SA 3.0", "https://commons.wikimedia.org/wiki/File:Strasbourg_Cathedral_Exterior_-_Diliff.jpg"],
  "zurich": ["Diego Delso, delso.photo", "CC BY-SA 4.0", "https://commons.wikimedia.org/wiki/File:Iglesia_de_San_Pedro%2C_Z%C3%BArich%2C_Suiza%2C_2023-03-05%2C_DD_19.jpg"],
};
window.ERM.Postcards = {
  titles: {
    "sxb-gare": "Gare de Strasbourg-Ville",
    "toulouse": "Cité de l'espace",
    "marseille": "Basilique Notre-Dame-de-la-Garde",
    "nice": "Promenade des Anglais",
    "clermont": "Puy de Dôme",
    "besancon": "Citadelle de Besançon",
    "grenoble": "Téléphérique de Grenoble Bastille",
    "annecy": "Palais de l'Isle",
    "rouen": "Gros-Horloge",
    "caen": "Château de Caen",
    "brest": "Océanopolis",
    "orleans": "Cathédrale Sainte-Croix d'Orléans",
    "tours": "Place Plumereau",
    "limoges": "Gare de Limoges-Bénédictins",
    "perpignan": "Castillet",
    "luxembourg": "Pont Adolphe",
    "amsterdam": "Canaux d'Amsterdam",
    "prague": "Horloge astronomique de Prague",
    "vienne": "Château de Schönbrunn",
    "milan": "Dôme de Milan",
    "barcelone": "Sagrada Família",
    "madrid": "Palais royal de Madrid",
    "lisbonne": "Tour de Belém",
    "geneve": "Jet d'eau de Genève",
    "naples": "Vésuve",
    "munich": "Nouvel hôtel de ville de Munich",
    "varsovie": "Vieille ville de Varsovie",
    "budapest": "Parlement hongrois",
    "athenes": "Parthénon",
    "oslo": "Opéra d'Oslo",
    "stockholm": "Musée Vasa",
    "dublin": "Trinity College (Dublin)",
    "edimbourg": "Château d'Édimbourg",
    "porto": "Pont Dom-Luís",
    "seville": "Giralda",
    "palerme": "Cathédrale de Palerme",
    "zagreb": "Église Saint-Marc de Zagreb",
    "belgrade": "Forteresse de Belgrade",
    "bucarest": "Palais du Parlement"
},
  get(id) {
    const key = id === 'sxb-centre' ? 'strasbourg' : id;
    if (!Object.hasOwn(photos,key)) return null;
    const [author,label,source] = photos[key];
    const license = 'https://creativecommons.org/licenses/' + label.slice(3).toLowerCase().replace(' ','/') + '/';
    return {src:new URL(key+'.webp',root).href,author,source,license,label};
  }
};
})();
