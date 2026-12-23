(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,23981,a=>{a.s(["f",0,[{id:"conquete",label:"Conquête et rucks",desc:"Mêlée, touche, rucks, puissance au contact.",attrs:["melee","touche","ruck","percussion"]},{id:"attaque",label:"Attaque",desc:"Passes, course, crochets, soutien.",attrs:["passe","course","agilite","percussion"]},{id:"defense",label:"Défense",desc:"Plaquage, montée en ligne, courage.",attrs:["plaquage","defense","courage","concentration"]},{id:"pied",label:"Jeu au pied",desc:"Dégagements, tirs au but, ballons hauts.",attrs:["pied","precision","aerien"]},{id:"physique",label:"Physique",desc:"Force, vitesse, endurance. Fatigue davantage.",attrs:["force","vitesse","acceleration","endurance","puissance","explosivite","detente"]},{id:"strategie",label:"Stratégie",desc:"Maîtrise du plan de jeu, vision, collectif.",attrs:["vision","collectif","concentration","sangfroid"]},{id:"recuperation",label:"Récupération",desc:"Soins et repos : indispensable pour durer une saison.",attrs:[]}]])},66237,a=>{a.s(["$",0,[{id:"feliciter",label:"Le féliciter",desc:"Efficace s’il est réellement performant."},{id:"motiver",label:"Le motiver",desc:"Relance un joueur en manque de confiance."},{id:"recadrer",label:"Le recadrer",desc:"Un professionnel réagit, un tempérament fragile se braque."},{id:"promettre",label:"Lui promettre plus de temps de jeu",desc:"Relève son statut : il attendra que vous teniez parole."},{id:"reduire",label:"Lui annoncer un rôle réduit",desc:"Il le vivra mal, mais ne réclamera plus une place qu’il n’a pas."},{id:"convaincre",label:"Le convaincre de rester",desc:"Pour un joueur qui demande à partir."}],"A",0,[{id:"calme",label:"Rester calme"},{id:"encourager",label:"Encourager"},{id:"exiger",label:"Exiger une réaction"},{id:"feliciter",label:"Féliciter"}]])},22598,a=>{let b=(a,b,c)=>Math.round(Date.UTC(a,b-1,c)/864e5);function c(a){let b=new Date(864e5*a);return{y:b.getUTCFullYear(),m:b.getUTCMonth()+1,d:b.getUTCDate(),wd:b.getUTCDay()}}let d=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],e=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],f=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];a.s(["$",0,a=>b(a+1,6,30),"A",0,a=>b(a,7,1),"D",0,(a,b=!1)=>(b?e:d)[a-1],"_",0,function(a,b="long"){let{y:g,m:h,d:i,wd:j}=c(a),k=1===i?"1er":String(i);return"numeric"===b?`${String(i).padStart(2,"0")}/${String(h).padStart(2,"0")}/${g}`:"short"===b?`${k} ${e[h-1]}`:"full"===b?`${f[j]} ${k} ${d[h-1]} ${g}`:`${k} ${d[h-1]} ${g}`},"d",0,(a,b)=>a+(b-((a+4)%7+7)%7+7)%7,"j",0,b,"n",0,function(a,b){let d=(b-a)/365.2425,e=Math.floor(d),f=d-e;if(f>.006&&f<.994)return e;let g=c(a),h=c(b);return h.y-g.y-(h.m<g.m||h.m===g.m&&h.d<g.d)},"o",0,c,"x",0,a=>`${a}-${String((a+1)%100).padStart(2,"0")}`])},85502,a=>{let b=/(^|[\s(])([Dd])e (?=(?!ou|onz|oui)[aeiouàâäéèêëîïôöœæ])/gi,c=(a,b)=>a.toLocaleString("fr-FR",b).replace(/\u202f/g," ");a.s(["S",0,a=>a.replace(/\u202f/g," ").replace(b,"$1$2’").replace(/\s*([!?;:»])(?=\s|$)/g," $1").replace(/«\s*/g,"« ").replace(/(\d)[ ](?=[€%])/g,"$1 "),"_",0,a=>Math.abs(a)>=1e6?`${c(a/1e6,{maximumFractionDigits:1})}\xa0M€`:`${c(Math.round(a/1e3))}\xa0k€`,"c",0,a=>`${a} jour${a>1?"s":""}`,"l",0,c])},22977,a=>{let b=`
Leicester Soar|LES|Leicester|Soar Lane|VR|losange
Bath Abbey|BAB|Bath|Pulteney Ground|BW|pont
London Thames|LTH|Londres|Thames Reach|MR|navire
Northampton Nene|NNE|Northampton|Cobblers Green|VN|croix
Exeter Moor|EMO|Exeter|Haldon Park|NW|lune
Barnet Heath|BHE|Londres|Heath Stadium|NR|etoile
Twickenham Eights|TEI|Londres|River Lane|CK|roue
Gloucester Severn|GSE|Gloucester|Kingsway Shed|RW|vague
Bristol Harbour|BHA|Bristol|Harbourside|BW|ancre
Salford Quays|SAQ|Salford|Quays Arena|BN|marteau
Newcastle Keelmen|NKE|Newcastle|Gateshead Bank|NW|navire
Worcester Malvern|WMA|Worcester|Malvern View|MD|montagne
Coventry Spires|CSP|Coventry|Three Spires Park|BW|tour
Bedford Ouse|BOU|Bedford|Riverside Meadow|BM|vague
Nottingham Sherwood|NSH|Nottingham|Sherwood Lane|VW|arbre
Doncaster Don|DDO|Doncaster|Castle Meadow|BR|roue
Penzance Mounts|PMO|Penzance|Mounts Bay Field|ND|croix
Plymouth Hoe|PHO|Plymouth|Hoe Park|RW|ancre
Leeds Aire|LAI|Leeds|Airedale Road|BD|plume
Cambridge Fens|CFE|Cambridge|Fenland Ground|RN|livre
Richmond Deer|RDE|Londres|Old Deer Meadow|RY|feuille
Birmingham Forge|BFO|Birmingham|Foundry Lane|RN|marteau
Hull Humber|HHU|Hull|Humber Dock|NR|navire
Wycombe Chiltern|WCH|High Wycombe|Chiltern Bowl|NY|eclair
York Minster|YMI|York|Minster Fields|VN|tour
Rotherham Steel|RST|Rotherham|Clifton Grove|RB|marteau
Oxford Isis|OIS|Oxford|Isis Meadow|MW|livre
Chester Walls|CWA|Chester|Roman Walls Ground|RW|tour
Preston Ribble|PRI|Preston|Ribbleside|NW|roue
Darlington Rail|DRA|Darlington|Locomotion Park|NW|roue
Canterbury Pilgrims|CPI|Canterbury|Pilgrims Way|NY|croix
Taunton Vale|TVA|Taunton|Orchard Vale|RN|arbre
Guildford Downs|GDO|Guildford|Hogs Back|NG|feuille
Rugby Avon|RAV|Rugby|Webb Meadow|OW|plume
Lincoln Cathedral|LIC|Lincoln|Steep Hill Ground|VY|tour
Norwich Broads|NBR|Norwich|Broadland Park|VR|vague
`,c=`
Dublin Liffey|DLI|Dublin|Liffey Bank|BY|roue
Limerick Shannon|LSH|Limerick|Shannon Fields|RN|fleche
Belfast Lagan|BLA|Belfast|Lagan Park|WR|navire
Galway Corrib|GCO|Galway|Corrib Ground|VW|trefle
Cork Lee|CLE|Cork|Lee Road|RW|navire
Waterford Suir|WSU|Waterford|Suirside|BW|losange
Kilkenny Nore|KNO|Kilkenny|Nore Meadow|NY|tour
Derry Walls|DWA|Derry|City Walls Park|NW|croix
Wexford Slaney|WSL|Wexford|Slaney Bridge|VY|pont
Sligo Garavogue|SGA|Sligo|Benbulben View|NB|montagne
Athlone Lough|ALO|Athlone|Lough Ree Park|BC|vague
Drogheda Boyne|DBO|Drogheda|Boyne Valley Ground|GC|pont
Dundalk Cooley|DCO|Dundalk|Cooley Road|WN|montagne
Ennis Fergus|EFE|Ennis|Fergus Field|YB|epi
Tralee Dingle|TDI|Tralee|Dingle Way|VD|soleil
Killarney Lakes|KLA|Killarney|Lakeside|BD|feuille
Newry Mourne|NMO|Newry|Mourne View|CN|montagne
Bray Head|BRH|Bray|Seafront Park|VW|vague
Navan Tara|NTA|Navan|Tara Hill Ground|RB|couronne
Clonmel Comeragh|CCO|Clonmel|Comeragh Park|NW|arbre
Naas Curragh|NCU|Naas|Curragh Plain|BW|fleche
Carlow Barrow|CBA|Carlow|Barrowside|RY|epi
Letterkenny Swilly|LSW|Letterkenny|Swilly Park|VY|ancre
Castlebar Moy|CMO|Castlebar|Moy Road|RV|plume
Mullingar Ennell|MEN|Mullingar|Ennell Shore|GW|vague
Tullamore Canal|TCA|Tullamore|Canal Bank|MW|pont
Portlaoise Rock|PRO|Portlaoise|Dunamase Ground|BW|tour
Thurles Abbey|THA|Thurles|Abbey Road|BY|croix
Ballymena Braid|BBR|Ballymena|Braid Valley|NW|trefle
Armagh Orchard|AOR|Armagh|Orchard Park|OW|arbre
`,d=`
Treviso Sile|TSI|Treviso|Stadio del Sile|VW|feuille
Parma Ducale|PDU|Parma|Stadio della Pilotta|NW|couronne
Roma Urbe|RUR|Rome|Stadio dei Fori|GD|tour
Padova Santo|PSA|Padoue|Stadio del Santo|NW|croix
Rovigo Polesine|RPO|Rovigo|Stadio dei Due Fiumi|RB|vague
Brescia Leonessa XV|BLX|Brescia|Stadio del Cidneo|BW|tour
Viadana Po|VPO|Viadana|Stadio dell’Argine|YN|pont
Firenze Arno|FAR|Florence|Stadio delle Cascine|RW|lys
Milano Duomo XV|MDX|Milan|Arena del Duomo|RW|croix
L’Aquila Gran Sasso|LGS|L’Aquila|Stadio del Gran Sasso|NV|montagne
Venezia Laguna|VLA|Venise|Stadio della Laguna|OV|navire
Torino Mole|TMO|Turin|Stadio della Mole|YB|tour
Genova Lanterna|GLA|G\xeanes|Stadio della Lanterna|RW|ancre
Bologna Torri|BTO|Bologne|Stadio delle Torri|RB|tour
Catania Etna XV|CEX|Catane|Stadio dell’Etna|RC|flamme
Napoli Golfo|NGO|Naples|Stadio del Golfo|CW|vague
Piacenza Trebbia|PTR|Plaisance|Stadio della Trebbia|RW|epee
Reggio Tricolore|RTR|Reggio d’\xc9milie|Stadio del Crostolo|VR|etoile
Verona Adige|VAD|V\xe9rone|Stadio dell’Adige|YB|pont
Livorno Darsena|LDA|Livourne|Stadio della Darsena|GV|navire
Udine Friuli|UFR|Udine|Stadio del Castello|NW|fleche
Perugia Etrusca|PET|P\xe9rouse|Stadio dell’Etrusco|RW|arbre
Pesaro Adriatica|PAD|Pesaro|Stadio dell’Adriatico|RY|vague
Benevento Sannio XV|BSX|B\xe9n\xe9vent|Stadio dell’Arco|YR|lune
Prato Bisenzio|PBI|Prato|Stadio dei Lanaioli|CW|roue
Modena Secchia|MSE|Mod\xe8ne|Stadio della Ghirlandina|YB|cle
Vicenza Berica|VBE|Vicence|Stadio dei Colli Berici|RW|etoile
Palermo Conca|PCO|Palerme|Stadio della Conca|KN|soleil
Cagliari Sella|CSE|Cagliari|Stadio della Sella|RB|etoile
Frascati Colli|FCO|Frascati|Stadio dei Castelli|OR|feuille
`,e=`
Cardiff Taff|CTA|Cardiff|Taff Embankment|CN|vague
Swansea Bay|SBA|Swansea|Mumbles Road|NW|ancre
Llanelli Loughor|LLO|Llanelli|Tinplate Park|RW|marteau
Newport Usk|NUS|Newport|Transporter Ground|NY|pont
Pontypridd Rhondda|PRH|Pontypridd|Old Bridge Park|NW|pont
Wrexham Dee|WDE|Wrexham|Maelor Field|RV|feuille
Bridgend Ogmore|BOG|Bridgend|Ogmore Vale|BW|losange
Neath Valley|NVA|Neath|Gnoll Woods|NW|croix
Ebbw Vale Steel|EVS|Ebbw Vale|Steelworks Ground|RV|marteau
Merthyr Ironworks|MIR|Merthyr Tydfil|Cyfarthfa Park|NB|flamme
Carmarthen Towy|CTO|Carmarthen|Towy Banks|RN|arbre
Aberavon Sands|ABS|Port Talbot|Sandfields|RN|soleil
Pontypool Torfaen|PTO|Pontypool|Torfaen Bank|RN|marteau
Aberystwyth Ceredigion|ACE|Aberystwyth|Promenade Field|VN|livre
Caerphilly Moat|CMT|Caerphilly|Moat Ground|VW|tour
Llandovery Bran|LBR|Llandovery|Bran Valley|NW|plume
Bangor Menai|BME|Bangor|Menai Straits|YB|pont
Haverfordwest Cleddau|HCL|Haverfordwest|Cleddau Side|BW|navire
Barry Docks|BDO|Barry|Dockside|YB|ancre
Crosskeys Sirhowy|CSI|Crosskeys|Sirhowy Park|NW|cle
Tredegar Vale|TVL|Tredegar|Bedwellty Ground|RN|roue
Maesteg Llynfi|MLL|Maesteg|Llynfi Road|NY|marteau
Ammanford Amman|AAM|Ammanford|Amman Side|BN|feuille
Rhyl Coast|RCO|Rhyl|Marine Drive|RW|vague
Brecon Beacons XV|BBX|Brecon|Beacons View|MY|montagne
Newtown Severnside|NSE|Newtown|Severnside|RC|vague
Cardigan Teifi|CTE|Cardigan|Teifi Mouth|VW|navire
Holyhead Harbour|HOH|Holyhead|Breakwater Park|BN|ancre
Colwyn Bay Sands|CBS|Colwyn Bay|Eirias Hill|CW|soleil
Abergavenny Sugarloaf|ASU|Abergavenny|Sugarloaf View|GW|montagne
`,f={R:"#d3303a",B:"#2460d2",V:"#17955a",W:"#f2f5f3",N:"#1c2023",Y:"#f4c220",P:"#6f3fc0",O:"#ee7a28",G:"#84203a",C:"#6fbcf0",M:"#1d2f5e",D:"#c9a03a",K:"#ee84b1",T:"#16a9a4",S:"#a9b4b8",L:"#a2ce34",E:"#0f6341",A:"#80502f"},g=a=>a.trim().split("\n").map(a=>{let[b,c,d,e,g,h]=a.split("|");return{name:b,abbr:c,city:d,stadium:e,symbol:h,colors:[f[g[0]],f[g[1]]]}}),h={FRA:g(`
Toulouse Garonne|TGA|Toulouse|Stade des Briques Roses|RN|croix
Bordeaux Atlantique|BAT|Bordeaux|Stade de la Lune|MW|lune
Paris Lut\xe8ce XV|PLX|Paris|Stade des Ar\xe8nes|KM|eclair
Clermont Puys|CPU|Clermont-Ferrand|Stade des Volcans|YB|montagne
Toulon Rade|TRA|Toulon|Stade du Mourillon|RN|ancre
La Rochelle Aunis|LRA|La Rochelle|Stade des Deux Tours|YN|navire
Montpellier Garrigues|MGA|Montpellier|Stade des Cigales|MC|soleil
Castres Agout|CAG|Castres|Stade du Sidobre|BW|roue
Nanterre Arche|NAR|Nanterre|Arena de la Grande Arche|CW|pont
Lyon Confluence XV|LCX|Lyon|Stade des Canuts|RN|vague
Bayonne Nive|BNI|Bayonne|Stade des Remparts|CW|tour
Pau Gaves|PGA|Pau|Stade du Ch\xe2teau|VW|couronne
Perpignan Canigou|PCA|Perpignan|Stade des Sangs et Or|YR|montagne
Biarritz Phare|BPH|Biarritz|Stade de la Grande Plage|RW|vague
Brive V\xe9z\xe8re|BVE|Brive|Stade de la Corr\xe8ze|NW|feuille
Grenoble Cimes|GCI|Grenoble|Stade de Belledonne|RB|montagne
Oyonnax Bugey|OBU|Oyonnax|Stade de la Plastics|RN|marteau
Agen Confluent|ACO|Agen|Stade du Pruneau|BW|arbre
Vannes Morbihan|VMO|Vannes|Stade de la Rabine Bleue|BW|trefle
B\xe9ziers Orb|BOR|B\xe9ziers|Stade des Neuf \xc9cluses|RB|pont
Mont-de-Marsan Pins|MMP|Mont-de-Marsan|Stade des Landes|YN|arbre
Dax Adour|DAD|Dax|Stade des Thermes|RW|flamme
Aix Sainte-Victoire|ASV|Aix-en-Provence|Stade C\xe9zanne|CR|montagne
Nevers Loire|NLO|Nevers|Stade de la Fa\xefence|YB|plume
Colomiers C\xe8dres|CCE|Colomiers|Stade des C\xe8dres|BW|arbre
Aurillac Cantal|AUC|Aurillac|Stade du Parapluie|RB|montagne
Narbonne Robine|NRO|Narbonne|Stade de la Voie Domitienne|OB|roue
Rouen Seine XV|RSX|Rouen|Stade des Cent Clochers|NW|navire
Tarbes Bigorre|TBI|Tarbes|Stade des Haras|RW|fleche
Albi Cathare|ALC|Albi|Stade de la Brique|YN|croix
Carcassonne Cit\xe9|CCI|Carcassonne|Stade des Remparts d’Aude|YN|tour
Bourgoin Tisserands|BTI|Bourgoin-Jallieu|Stade de la Soie|CG|losange
Massy Hurepoix|MHU|Massy|Stade du Plateau|BN|eclair
Angoul\xeame Bulles|ABU|Angoul\xeame|Stade de la Charente|PW|livre
Chamb\xe9ry \xc9l\xe9phants|CEL|Chamb\xe9ry|Stade des Ducs|YN|couronne
P\xe9rigueux Dordogne|PDO|P\xe9rigueux|Stade de V\xe9sone|WG|tour
Auch Gascogne|AUG|Auch|Stade du Moulias|RW|epee
Limoges \xc9mail|LEM|Limoges|Stade de la Porcelaine|RY|flamme
Valence Dr\xf4me|VDR|Valence|Stade du Vercors|BR|fleche
Nice Baie XV|NBX|Nice|Stade des Galets|RN|soleil
Lannemezan Plateau|LPL|Lannemezan|Stade de la Barousse|VW|epi
Dijon Bourgogne XV|DBX|Dijon|Stade de la Moutarde|YR|feuille
`),ENG:g(b),IRL:g(c),WAL:g(e),ITA:g(d)};a.s(["T",0,{R:"Rouge",B:"Bleu",V:"Vert",W:"Blanc",N:"Noir",Y:"Jaune",P:"Violet",O:"Orange",G:"Grenat",C:"Bleu ciel",M:"Bleu marine",D:"Or",K:"Rose",T:"Turquoise",S:"Argent",L:"Citron vert",E:"Émeraude",A:"Brun"},"V",0,6,"h",0,h,"j",0,["etoile","ancre","tour","montagne","vague","couronne","arbre","eclair","roue","lys","soleil","cle","pont","marteau","navire","croix","flamme","feuille","epi","trefle","losange","fleche","lune","plume","livre","epee"],"l",0,f,"z",0,8],22977)},43774,a=>{let b={win:4,draw:2,loss:0,attack:{mode:"essais",count:4,onlyWinner:!1},defence:7,bonus:1};a.s(["A",0,b,"C",0,{E1:{name:"Coupe des Géants",short:"Géants"},E2:{name:"Bouclier Européen",short:"Bouclier"}},"D",0,(a,b)=>`F-${a}-${b}`,"J",0,(a,b)=>`A-${a}-${b}`,"R",0,{FRA:{code:"FRA",name:"France",in:"en France",econ:1.2,cup:"Challenge des Provinces",rules:{win:4,draw:2,loss:0,attack:{mode:"ecart",count:3,onlyWinner:!0},defence:5,bonus:1},finals:6,format:"acces",leagues:[{name:"Division Élite",short:"Élite",size:14},{name:"Division Honneur",short:"Honneur",size:14},{name:"Division Fédérale",short:"Fédérale",size:14}],strength:[[85,75],[71.5,64],[61.5,54]],local:[.58,.68,.82],mix:[["ARG",8],["RSA",9],["NZL",7],["AUS",5],["FIJ",9],["GEO",9],["SAM",4],["TON",4],["ENG",4],["ITA",3],["ROU",3],["ESP",2],["POR",2],["SCO",2],["WAL",2],["IRL",1],["NAM",1],["URU",1],["BEL",1],["CIV",1],["CMR",1]]},ENG:{code:"ENG",name:"Angleterre",in:"en Angleterre",econ:1.05,cup:"Old Boot Cup",rules:b,finals:4,format:"acces",leagues:[{name:"Rose League",short:"Rose",size:12},{name:"Shires League",short:"Shires",size:12},{name:"Counties League",short:"Counties",size:12}],strength:[[84,74.5],[70.5,63],[60.5,53.5]],local:[.62,.74,.86],mix:[["RSA",9],["SCO",7],["WAL",7],["NZL",6],["AUS",5],["IRL",5],["ARG",5],["FIJ",5],["SAM",4],["TON",4],["ITA",3],["GEO",3],["USA",3],["FRA",2],["NAM",1],["CAN",2],["POR",1]]},IRL:{code:"IRL",name:"Irlande",in:"en Irlande",econ:.92,cup:"Emerald Shield",rules:b,finals:4,format:"direct",leagues:[{name:"Harp League",short:"Harp",size:10},{name:"Shamrock League",short:"Shamrock",size:10},{name:"Clover League",short:"Clover",size:10}],strength:[[84,73],[68.5,61],[58.5,52]],local:[.76,.86,.94],mix:[["NZL",8],["RSA",8],["AUS",6],["ENG",5],["SCO",3],["ARG",4],["SAM",3],["TON",3],["FIJ",2],["WAL",2],["USA",3],["FRA",1]]},WAL:{code:"WAL",name:"Pays de Galles",in:"au pays de Galles",econ:.74,cup:"Dragon Cup",rules:b,finals:4,format:"direct",leagues:[{name:"Daffodil League",short:"Daffodil",size:10},{name:"Valleys League",short:"Valleys",size:10},{name:"Coast League",short:"Coast",size:10}],strength:[[79.5,69],[65.5,58.5],[57,50.5]],local:[.74,.86,.94],mix:[["ENG",9],["NZL",6],["RSA",7],["TON",4],["SAM",4],["FIJ",4],["AUS",4],["ARG",3],["SCO",2],["IRL",2],["CAN",2],["GEO",1]]},ITA:{code:"ITA",name:"Italie",in:"en Italie",econ:.8,cup:"Coppa dei Giganti",rules:b,finals:4,format:"direct",leagues:[{name:"Lega Suprema",short:"Suprema",size:10},{name:"Lega Azzurra",short:"Azzurra",size:10},{name:"Lega Regionale",short:"Regionale",size:10}],strength:[[78.5,68],[64.5,57.5],[56,49.5]],local:[.64,.8,.92],mix:[["ARG",12],["RSA",7],["NZL",5],["AUS",4],["FIJ",4],["GEO",4],["ROU",4],["TON",3],["SAM",3],["FRA",4],["ENG",3],["ESP",2],["NAM",2],["URU",2]]}},"S",0,a=>`C-${a}`,"v",0,["FRA","ENG","IRL","WAL","ITA"],"x",0,{FRA:"France",ENG:"Angleterre",IRL:"Irlande",WAL:"Pays de Galles",ITA:"Italie",SCO:"Écosse",NZL:"Nouvelle-Zélande",AUS:"Australie",RSA:"Afrique du Sud",ARG:"Argentine",FIJ:"Fidji",SAM:"Samoa",TON:"Tonga",GEO:"Géorgie",ROU:"Roumanie",ESP:"Espagne",POR:"Portugal",URU:"Uruguay",USA:"États-Unis",CAN:"Canada",NAM:"Namibie",JPN:"Japon",BEL:"Belgique",CIV:"Côte d’Ivoire",CMR:"Cameroun"},"y",0,(a,b)=>`L-${a}-${b}`])},85008,a=>{a.s(["B",0,{outsider:{label:"Outsider",desc:"Un des plus faibles effectifs de la division.",pos:.92},milieu:{label:"Milieu de tableau",desc:"Un effectif dans la moyenne.",pos:.5},favori:{label:"Favori",desc:"Une équipe taillée pour jouer les premiers rôles.",pos:.08}},"r",0,{modeste:{label:"Modeste",desc:"Moitié moins de trésorerie que vos concurrents : chaque euro compte.",k:.5},normal:{label:"Dans la moyenne",desc:"Les moyens d’un club comparable de la division.",k:1},confortable:{label:"Confortable",desc:"De quoi recruter deux ou trois titulaires dès le premier été.",k:2.5},mecene:{label:"Mécène",desc:"Un propriétaire fortuné. La direction attendra des résultats à la hauteur.",k:7}}])},8555,a=>{let b=["force","vitesse","acceleration","endurance","puissance","explosivite","agilite","detente","plaquage","passe","pied","precision","melee","touche","ruck","percussion","course","defense","aerien","discipline","leadership","vision","courage","concentration","collectif","sangfroid"],c=Object.fromEntries(b.map((a,b)=>[a,b])),d=new Set([c.vitesse,c.acceleration,c.endurance,c.explosivite,c.agilite,c.detente,c.puissance,c.force]),e=new Set([c.discipline,c.leadership,c.vision,c.courage,c.concentration,c.collectif,c.sangfroid]),f=new Set([c.melee,c.touche,c.pied,c.precision]),g=["PG","TAL","PD","DL","TLA","N8","DM","DO","CE","AI","AR"],h={PG:"PL",TAL:"PL",PD:"PL",DL:"AV",TLA:"AV",N8:"AV",DM:"CH",DO:"CH",CE:"TQ",AI:"TQ",AR:"TQ"},i=a=>"PL"===h[a]||"AV"===h[a],j={melee:27,force:15,puissance:11,ruck:9,plaquage:9,percussion:7,endurance:6,courage:5,collectif:4,concentration:4,discipline:3},k={PG:j,PD:{...j,melee:31,force:16,percussion:5},TAL:{touche:19,melee:16,plaquage:11,ruck:10,percussion:9,force:8,puissance:7,endurance:6,courage:5,concentration:5,collectif:4},DL:{touche:19,detente:10,melee:11,ruck:10,plaquage:11,force:10,puissance:9,endurance:7,courage:5,percussion:4,collectif:4},TLA:{plaquage:17,ruck:15,endurance:11,defense:9,puissance:8,percussion:8,explosivite:7,courage:7,touche:7,collectif:6,vitesse:5},N8:{percussion:17,puissance:13,plaquage:11,ruck:10,force:9,explosivite:8,course:6,touche:6,melee:5,vision:5,endurance:6,collectif:4},DM:{passe:23,vision:14,pied:12,acceleration:9,agilite:8,collectif:7,sangfroid:7,course:6,plaquage:5,endurance:5,concentration:4},DO:{vision:18,passe:16,pied:17,precision:13,sangfroid:10,defense:5,plaquage:5,course:5,collectif:6,agilite:5},CE:{defense:14,plaquage:13,course:12,percussion:10,passe:10,vitesse:8,puissance:8,acceleration:7,vision:7,collectif:6,force:5},AI:{vitesse:20,acceleration:14,course:15,agilite:11,explosivite:9,aerien:9,defense:7,plaquage:6,sangfroid:4,puissance:5},AR:{aerien:16,course:14,pied:12,vitesse:12,vision:9,sangfroid:8,defense:8,acceleration:7,agilite:6,plaquage:5,passe:5}},l=Object.fromEntries(g.map(a=>{let c=b.map(b=>k[a][b]??0),d=c.reduce((a,b)=>a+b,0);return[a,c.map(a=>a/d)]})),m={PG:{PD:.88,TAL:.72,DL:.62},PD:{PG:.88,TAL:.7,DL:.64},TAL:{PG:.74,PD:.7,TLA:.7},DL:{TLA:.86,N8:.82},TLA:{N8:.93,DL:.8,CE:.62,TAL:.5},N8:{TLA:.94,DL:.82,CE:.62},DM:{DO:.76,AI:.68,AR:.66},DO:{AR:.86,CE:.86,DM:.72},CE:{AI:.9,DO:.82,AR:.84},AI:{AR:.9,CE:.86},AR:{AI:.93,DO:.84,CE:.85}},n=new Set(["PG","TAL","PD"]);a.s(["A",0,c,"K",0,l,"M",0,h,"P",0,["PL","AV","CH","TQ"],"U",0,b,"_",0,function(a,b,c){if(a===c)return 1;if(b.includes(c))return .97;let d=m[a]?.[c];return d||(n.has(c)?.35:i(a)===i(c)?.66:.52)},"l",0,f,"p",0,d,"q",0,{PG:["PD","TAL"],TAL:["PG"],PD:["PG"],DL:["TLA","N8"],TLA:["N8","DL"],N8:["TLA","DL"],DM:["DO","AI"],DO:["AR","CE","DM"],CE:["AI","AR","DO"],AI:["AR","CE"],AR:["AI","DO","CE"]},"r",0,{PG:"Pilier gauche",TAL:"Talonneur",PD:"Pilier droit",DL:"Deuxième ligne",TLA:"Troisième ligne aile",N8:"Numéro 8",DM:"Demi de mêlée",DO:"Demi d’ouverture",CE:"Centre",AI:"Ailier",AR:"Arrière"},"s",0,{force:"Force",vitesse:"Vitesse",acceleration:"Accélération",endurance:"Endurance",puissance:"Puissance",explosivite:"Explosivité",agilite:"Agilité",detente:"Détente",plaquage:"Plaquage",passe:"Passe",pied:"Jeu au pied",precision:"Précision au pied",melee:"Mêlée",touche:"Touche",ruck:"Ruck",percussion:"Percussion",course:"Course",defense:"Défense",aerien:"Jeu aérien",discipline:"Discipline",leadership:"Leadership",vision:"Vision du jeu",courage:"Courage",concentration:"Concentration",collectif:"Collectif",sangfroid:"Sang-froid"},"t",0,i,"w",0,[{key:"technique",label:"Technique",attrs:["plaquage","passe","pied","precision","melee","touche","ruck","percussion","course","defense","aerien"]},{key:"physique",label:"Physique",attrs:["force","vitesse","acceleration","endurance","puissance","explosivite","agilite","detente"]},{key:"mental",label:"Mental",attrs:["discipline","leadership","vision","courage","concentration","collectif","sangfroid"]}],"x",0,{PL:"Première ligne",AV:"Deuxième et troisième lignes",CH:"Charnière",TQ:"Trois-quarts"},"y",0,e,"z",0,g])},73621,a=>{a.s(["K",0,["billetterie","sponsors","tv","primes","ventes","commercial","divers","salaires","achats","staff","stade","formation","medical","infrastructures","fonctionnement","dette","impots"],"N",0,{attaque:"Jeu offensif",defense:"Défense",conquete:"Mêlée et touche",pied:"Jeu au pied",strategie:"Stratégie",physique:"Préparation physique",motivation:"Motivation",jeunes:"Travail avec les jeunes",evaluation:"Évaluation du niveau",potentiel:"Évaluation du potentiel",medecine:"Médecine du sport",reeducation:"Rééducation"},"X",0,["attaque","defense","conquete","pied","strategie","physique","motivation","jeunes","evaluation","potentiel","medecine","reeducation"],"j",0,["entraineur","avants","arrieres","physique","formation","medecin","kine","recruteur"],"n",0,7,"q",0,{entraineur:"Entraîneur principal",avants:"Entraîneur des avants",arrieres:"Entraîneur des arrières",physique:"Préparateur physique",formation:"Responsable de formation",medecin:"Médecin",kine:"Kinésithérapeute",recruteur:"Recruteur"},"z",0,{billetterie:"Billetterie",sponsors:"Sponsors",tv:"Droits TV",primes:"Primes",ventes:"Ventes de joueurs",commercial:"Revenus commerciaux",divers:"Divers",salaires:"Salaires des joueurs",achats:"Transferts",staff:"Staff",stade:"Entretien du stade",formation:"Formation",medical:"Dépenses médicales",infrastructures:"Travaux",fonctionnement:"Fonctionnement",dette:"Remboursements",impots:"Impôts"}])},24419,a=>{a.s(["I",0,["essai","transformation","penalite","drop","essai-penalite"],"W",0,{essai:5,transformation:2,penalite:3,drop:3,"essai-penalite":7},"h",0,["au-large","au-pres","maul","percee","contre","pied","interception","melee"],"j",0,{sec:"Temps sec",pluie:"Pluie",vent:"Vent fort",boue:"Terrain gras",froid:"Froid sec"}])},70900,a=>{let b=["1-3-3-1","2-4-2","1-3-2-2","4-4","3-3-2"],c=(a,b,c)=>({pos:a,x:b,y:c}),d=[c("PG",.3,.93),c("TAL",.5,.95),c("PD",.7,.93),c("DL",.39,.79),c("DL",.61,.79),c("TLA",.2,.72),c("TLA",.8,.72),c("N8",.5,.65),c("DM",.36,.52),c("DO",.56,.42),c("AI",.09,.2),c("CE",.38,.3),c("CE",.66,.27),c("AI",.91,.2),c("AR",.5,.09)],e=d.length,f=Object.fromEntries(b.map(a=>[a,d])),g={carry:0,kick:0,offload:0,jackal:0},h=[{id:"equilibre",label:"Équilibré",desc:"Alterne pied et main, sans excès. S’adapte à tout.",t:{kicking:3,width:2,tempo:2,offloads:2,defence:2,ruck:2,scrum:2,lineout:2,penalty:"equilibre"}},{id:"possession",label:"Possession",desc:"Garder le ballon et enchaîner les temps de jeu. Use l’adversaire, craint les grands gratteurs.",t:{kicking:1,width:2,tempo:1,offloads:1,defence:1,ruck:1,scrum:2,lineout:1,penalty:"equilibre"}},{id:"mouvement",label:"Jeu de mouvement",desc:"Vitesse, largeur et passes après contact. Spectaculaire, mais les fautes de main coûtent cher sous la pluie.",t:{kicking:2,width:3,tempo:3,offloads:3,defence:2,ruck:2,scrum:1,lineout:2,penalty:"touche"}},{id:"puissance",label:"Jeu de puissance",desc:"Avancer au près, mêlée et ballons portés. Exige un pack dominateur.",t:{kicking:3,width:1,tempo:1,offloads:1,defence:2,ruck:1,scrum:3,lineout:3,penalty:"melee"}},{id:"occupation",label:"Occupation",desc:"Jouer chez l’adversaire grâce au pied et prendre les points. Idéal par mauvais temps, avec un bon buteur.",t:{kicking:5,width:2,tempo:2,offloads:1,defence:3,ruck:2,scrum:2,lineout:2,penalty:"points"}},{id:"pression",label:"Pression totale",desc:"Montée défensive rapide et rucks disputés. Provoque des erreurs, laisse de l’espace derrière.",t:{kicking:4,width:2,tempo:3,offloads:2,defence:3,ruck:3,scrum:3,lineout:2,penalty:"equilibre"}},{id:"contre",label:"Défendre et contrer",desc:"Laisser le ballon, tenir la ligne et punir chaque perte. Efficace contre le jeu de mouvement.",t:{kicking:3,width:3,tempo:2,offloads:2,defence:2,ruck:3,scrum:2,lineout:2,penalty:"equilibre"}}],i=a=>h.find(b=>b.id===a)??h[0];a.s(["B",0,{1:"Court et sûr",2:"Varier",3:"Ballon porté"},"C",0,{1:"Rares",2:"Normales",3:"Fréquentes"},"D",0,h,"E",0,e,"F",0,d,"H",0,g,"I",0,i,"J",0,{1:"Contrôlé",2:"Normal",3:"Effréné"},"L",0,f,"M",0,function(a,b="equilibre"){return{formation:a,...i(b).t,orders:Array.from({length:e},()=>({...g}))}},"P",0,{points:"Prendre les points",equilibre:"Selon le score",touche:"Pénaltouche",melee:"Mêlée"},"U",0,function(a){let b=h.find(b=>Object.keys(b.t).every(c=>b.t[c]===a[c]));return b?b.id:null},"Y",0,{1:"À la main",2:"Peu",3:"Alterné",4:"Souvent",5:"Occupation"},"a",0,{1:"En ligne",2:"Mixte",3:"Agressive"},"c",0,{"1-3-3-1":{tight:0,wide:.4,support:.6},"2-4-2":{tight:-1.3,wide:2.2,support:-.4},"1-3-2-2":{tight:-.6,wide:1.8,support:-1.1},"4-4":{tight:2.6,wide:-2.4,support:1.2},"3-3-2":{tight:1.3,wide:-.9,support:.5}},"g",0,{1:"Garder la ligne",2:"Choisir",3:"Tout contester"},"l",0,b,"p",0,{"1-3-3-1":"La référence : deux blocs de trois avants au centre, un sur chaque aile. Équilibré partout.","2-4-2":"Deux avants sur chaque aile et un gros bloc au milieu. Étire la défense, demande des avants mobiles.","1-3-2-2":"Deux avants pour finir sur les extérieurs. Dangereux au large, plus léger dans les rucks.","4-4":"Deux blocs massifs près des rucks. Écrase et use l’adversaire, mais laisse peu de solutions au large.","3-3-2":"Avance vite au centre puis bascule. Bon soutien, les ailes restent seules."},"u",0,{1:"Au près",2:"Mélangé",3:"Au large"},"z",0,{1:"Sortie rapide",2:"Stabiliser",3:"Pousser"}])}]);})()