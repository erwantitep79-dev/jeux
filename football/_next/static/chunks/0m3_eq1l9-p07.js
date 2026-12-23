(()=>{"use strict";(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,23981,a=>{a.s(["f",0,[{id:"attaque",label:"Jeu offensif",desc:"Finition, dribbles, centres, sang-froid devant le but.",attrs:["finition","dribbles","centres","sangfroid"]},{id:"defense",label:"Jeu défensif",desc:"Tacles, marquage, jeu de tête, concentration.",attrs:["tacles","marquage","tete","concentration"]},{id:"technique",label:"Technique",desc:"Passes, contrôle, vision, technique pure.",attrs:["passes","controle","technique","vision"]},{id:"physique",label:"Physique",desc:"Vitesse, endurance, force. Fatigue davantage.",attrs:["vitesse","acceleration","endurance","force","detente"]},{id:"tactique",label:"Tactique",desc:"Automatismes et maîtrise du système de jeu, collectif.",attrs:["collectif","vision","concentration"]},{id:"recuperation",label:"Récupération",desc:"Soins et repos : moins de fatigue et de blessures.",attrs:[]}]])},66237,a=>{a.s(["$",0,[{id:"feliciter",label:"Le féliciter",desc:"Efficace s’il est réellement performant."},{id:"motiver",label:"Le motiver",desc:"Relance un joueur en manque de confiance."},{id:"recadrer",label:"Le recadrer",desc:"Un professionnel réagit, un tempérament fragile se braque."},{id:"promettre",label:"Lui promettre plus de temps de jeu",desc:"Relève son statut : il attendra que vous teniez parole."},{id:"reduire",label:"Lui annoncer un rôle réduit",desc:"Il le vivra mal, mais ne réclamera plus une place qu’il n’a pas."},{id:"convaincre",label:"Le convaincre de rester",desc:"Pour un joueur qui demande à partir."}],"A",0,[{id:"calme",label:"Rester calme"},{id:"encourager",label:"Encourager"},{id:"exiger",label:"Exiger une réaction"},{id:"feliciter",label:"Féliciter"}]])},22598,a=>{let b=(a,b,c)=>Math.round(Date.UTC(a,b-1,c)/864e5);function c(a){let b=new Date(864e5*a);return{y:b.getUTCFullYear(),m:b.getUTCMonth()+1,d:b.getUTCDate(),wd:b.getUTCDay()}}let d=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"],e=["janv.","févr.","mars","avr.","mai","juin","juil.","août","sept.","oct.","nov.","déc."],f=["dimanche","lundi","mardi","mercredi","jeudi","vendredi","samedi"];a.s(["$",0,a=>b(a+1,6,30),"A",0,a=>b(a,7,1),"D",0,(a,b=!1)=>(b?e:d)[a-1],"_",0,function(a,b="long"){let{y:g,m:h,d:i,wd:j}=c(a),k=1===i?"1er":String(i);return"numeric"===b?`${String(i).padStart(2,"0")}/${String(h).padStart(2,"0")}/${g}`:"short"===b?`${k} ${e[h-1]}`:"full"===b?`${f[j]} ${k} ${d[h-1]} ${g}`:`${k} ${d[h-1]} ${g}`},"d",0,(a,b)=>a+(b-((a+4)%7+7)%7+7)%7,"j",0,b,"n",0,function(a,b){let d=(b-a)/365.2425,e=Math.floor(d),f=d-e;if(f>.006&&f<.994)return e;let g=c(a),h=c(b);return h.y-g.y-(h.m<g.m||h.m===g.m&&h.d<g.d)},"o",0,c,"x",0,a=>`${a}-${String((a+1)%100).padStart(2,"0")}`])},85502,a=>{let b=/(^|[\s(])([Dd])e (?=(?!ou|onz|oui)[aeiouàâäéèêëîïôöœæ])/gi,c=(a,b)=>a.toLocaleString("fr-FR",b).replace(/\u202f/g," ");a.s(["S",0,a=>a.replace(/\u202f/g," ").replace(b,"$1$2’").replace(/\s*([!?;:»])(?=\s|$)/g," $1").replace(/«\s*/g,"« ").replace(/(\d)[ ](?=[€%])/g,"$1 "),"_",0,a=>Math.abs(a)>=1e6?`${c(a/1e6,{maximumFractionDigits:1})}\xa0M€`:`${c(Math.round(a/1e3))}\xa0k€`,"c",0,a=>`${a} jour${a>1?"s":""}`,"l",0,c])},22977,a=>{let b=`
Manchester Athletic|MAT|Manchester|Irwell Park|NR|roue
London Albion|LAL|Londres|Thames Park|WM|pont
Liverpool Wanderers|LWA|Liverpool|Albert Road|RD|navire
Westminster Rovers|WRO|Londres|Victoria Gate|BW|couronne
Tyneside Rovers|TRO|Newcastle|Keelman Park|NW|pont
Birmingham Athletic|BAT|Birmingham|Foundry Lane|GC|marteau
Camden Town|CAM|Londres|Regent’s Lock|RW|cle
Leeds Albion|LEA|Leeds|Aire Road|WY|etoile
Bristol Wanderers|BWA|Bristol|Harbourside|RW|navire
Nottingham Rovers|NRO|Nottingham|Castle Meadow|RW|arbre
Leicester Albion|LES|Leicester|Soar Park|BW|flamme
Southampton Athletic|SAT|Southampton|Dockside|RW|ancre
Greenwich Athletic|GAT|Londres|Meridian Park|RB|lune
Sheffield Rangers|SRA|Sheffield|Crucible Road|RW|marteau
Brighton Rovers|BRR|Brighton|Pavilion Park|CW|vague
Wolverhampton Albion|WOL|Wolverhampton|Locks Lane|ON|cle
Stratford Athletic|STA|Londres|Lea Bank|GC|plume
Norwich Rovers|NOR|Norwich|Flint Lane|YV|plume
Derby Athletic|DAT|Derby|Silk Mill|WN|roue
Hull Mariners|HMA|Hull|Humber Quay|ON|ancre
Wearside Athletic|WEA|Sunderland|Shipyard Lane|RW|navire
Teesport Rovers|TPR|Middlesbrough|Transporter Park|RW|pont
Stoke Rangers|SRG|Stoke-on-Trent|Kiln Street|RW|flamme
Coventry Albion|COV|Coventry|Spires Park|CW|tour
Portsmouth Rovers|PRV|Portsmouth|Spinnaker Road|BW|ancre
Blackburn Athletic|BLA|Blackburn|Weavers Road|BW|losange
Plymouth Mariners|PMA|Plymouth|Barbican Road|EW|navire
Ipswich Albion|IAL|Ipswich|Orwell Bank|BW|epi
Reading Wanderers|RWA|Reading|Kennet Park|BW|couronne
Preston Rangers|PRA|Preston|Lamb Lane|WM|croix
Bolton Athletic|BOA|Bolton|Spindle Lane|WR|roue
Croydon Rovers|CRO|Londres|Beacon Hill|RB|flamme
Huddersfield Albion|HAL|Huddersfield|Woolpack Road|CW|losange
Bradford Rovers|BRO|Bradford|Worsted Road|GY|roue
Luton Wanderers|LUW|Luton|Straw Plait Lane|OW|epi
Watford Albion|WTA|Watford|Cassio Lane|YN|arbre
Oxford Rangers|OXR|Oxford|Spire Meadow|YM|livre
Cambridge Athletic|CAA|Cambridge|Backs Lane|YN|livre
Exeter Rovers|EXR|Exeter|Quay Road|RW|tour
Barnsley Wanderers|BAW|Barnsley|Colliers Way|RW|marteau
Wigan Albion|WIA|Wigan|Pier Street|BW|pont
Doncaster Athletic|DOA|Doncaster|Racecourse Lane|RW|fleche
Rotherham Rangers|RRA|Rotherham|Forge Island|RW|flamme
Blackpool Mariners|BMA|Blackpool|Promenade Park|OW|tour
Northampton Rovers|NRV|Northampton|Last Lane|GW|couronne
Peterborough Albion|PAL|Peterborough|Fen Road|BW|cle
Medway Rovers|MRO|Gillingham|Anchor Wharf|BN|ancre
Swindon Athletic|SWA|Swindon|Railway Park|RW|roue
Colchester Rangers|COR|Colchester|Roman Road|BW|tour
Shrewsbury Albion|SHA|Shrewsbury|Severn Loop|BY|feuille
Lincoln Rovers|LRO|Lincoln|Cathedral Road|RW|lys
Carlisle Wanderers|CWA|Carlisle|Border Park|BR|tour
York Athletic|YAT|York|Minster Lane|RM|croix
Bournemouth Rangers|BOR|Bournemouth|Cliff Park|NR|vague
Cheltenham Albion|CHA|Cheltenham|Spa Road|RN|vague
Crewe Rangers|CRR|Crewe|Junction Road|RW|roue
Grimsby Albion|GRA|Grimsby|Fish Dock Road|NW|ancre
Scarborough Rovers|SCR|Scarborough|Castle Bay|RW|vague
Torquay Mariners|TOM|Torquay|Riviera Park|YB|soleil
Durham Rangers|DUR|Durham|Viaduct Park|PY|croix
`,c=`
Isar M\xfcnchen|ISM|Munich|Isarstadion|RW|tour
Westfalen Dortmund|WDO|Dortmund|Stadion am Zechenturm|YN|marteau
Spree Berlin|SPB|Berlin|Spreebogen-Arena|BW|pont
Messe Leipzig|MLE|Leipzig|Stadion der Messe|WR|livre
Hanse Hamburg|HHA|Hambourg|Elbstadion|WB|navire
Mainufer Frankfurt|MFR|Francfort|Stadion am Mainufer|NR|pont
Neckar Stuttgart|NEC|Stuttgart|Stadion am Rosenstein|WR|roue
Rheinland K\xf6ln|RKO|Cologne|Domstadion|RW|tour
Revier Gelsenkirchen|RGE|Gelsenkirchen|Stadion am F\xf6rderturm|BW|marteau
Roland Bremen|ROB|Br\xeame|Rolandstadion|VW|cle
Rhein D\xfcsseldorf|RDU|D\xfcsseldorf|Stadion am Rheinturm|RW|vague
Leine Hannover|LHA|Hanovre|Leinestadion|NV|trefle
Franken N\xfcrnberg|FNU|Nuremberg|Burgstadion|GN|tour
Elbflorenz Dresden|ELD|Dresde|Stadion am Zwinger|YN|couronne
Schwarzwald Freiburg|SFR|Fribourg|Tannenstadion|RN|arbre
Niederrhein Gladbach|NGL|M\xf6nchengladbach|Stadion am Abteiberg|VN|losange
Gutenberg Mainz|GMA|Mayence|Stadion der Druckkunst|RW|livre
Fugger Augsburg|FAU|Augsbourg|Fuggerstadion|WV|cle
Bergbau Bochum|BBO|Bochum|Stadion an der Ruhr|BW|marteau
Hafen Duisburg|HDU|Duisbourg|Hafenstadion|BW|ancre
Ruhrpott Essen|RES|Essen|Stadion am Baldeneysee|RW|flamme
F\xe4cher Karlsruhe|FKA|Karlsruhe|F\xe4cherstadion|BW|etoile
Pfalz Kaiserslautern|PKA|Kaiserslautern|Stadion am Pf\xe4lzerwald|RW|arbre
Sparrenburg Bielefeld|SBI|Bielefeld|Sparrenstadion|NB|tour
B\xf6rde Magdeburg|BOM|Magdebourg|Stadion am Domfelsen|BW|epi
Ostsee Rostock|ORO|Rostock|Stadion am Leuchtturm|BR|navire
F\xf6rde Kiel|FKI|Kiel|Stadion an der F\xf6rde|BW|ancre
Welfen Braunschweig|WEB|Brunswick|Burgl\xf6wen-Stadion|YB|epee
Kaiserstadt Aachen|KAA|Aix-la-Chapelle|Stadion der Quellen|YN|couronne
Friedensstadt M\xfcnster|FMU|M\xfcnster|Stadion am Aasee|EW|plume
Sachsen Chemnitz|SCH|Chemnitz|Stadion am K\xfcchwald|CW|roue
Th\xfcringen Erfurt|TER|Erfurt|Stadion der Kr\xe4mer|RW|croix
Donau Regensburg|DRE|Ratisbonne|Stadion der Steinernen Br\xfccke|RW|pont
Kurpfalz Heidelberg|KHE|Heidelberg|Schlossblick-Stadion|RD|livre
Kurstadt Wiesbaden|KWI|Wiesbaden|Stadion am Neroberg|RN|lys
Herkules Kassel|HKA|Cassel|Stadion am Bergpark|RW|epee
Saarland Saarbr\xfccken|SSA|Sarrebruck|Stadion an der Saar|BN|marteau
Albrand Ulm|AUL|Ulm|Stadion am Donauufer|NW|plume
Residenz W\xfcrzburg|RWU|Wurtzbourg|Stadion der Residenz|RW|feuille
Festung Ingolstadt|FIN|Ingolstadt|Stadion an der Festung|RN|tour
Saale Halle|SHL|Halle|Stadion der Salzwirker|RW|losange
Saaletal Jena|SJE|I\xe9na|Stadion im Saaletal|BY|etoile
Lausitz Cottbus|LCB|Cottbus|Stadion der Energie|RW|eclair
Holstentor L\xfcbeck|HLU|L\xfcbeck|Stadion am Holstentor|VW|tour
Ammerland Oldenburg|AOL|Oldenbourg|Stadion am Schlossgarten|BW|arbre
Hasetal Osnabr\xfcck|HOS|Osnabr\xfcck|Stadion am Haseufer|PW|roue
Quelle Paderborn|QPA|Paderborn|Stadion der Quelle|BN|vague
Moseleck Koblenz|MKO|Coblence|Stadion am Deutschen Eck|BR|pont
Porta Trier|PTR|Tr\xe8ves|Stadion an der Porta|NB|tour
Jugendstil Darmstadt|JDA|Darmstadt|Stadion am Hochzeitsturm|BW|lys
Nordlicht Flensburg|NFL|Flensbourg|Stadion am Nordertor|BY|etoile
Schlosssee Schwerin|SSC|Schwerin|Stadion am Schlosssee|BD|couronne
Sanssouci Potsdam|SPO|Potsdam|Stadion am Weinberg|WC|soleil
Bodensee Konstanz|BKO|Constance|Bodenseestadion|CW|vague
`,d=`
Milano Navigli|MNA|Milan|Stadio dei Navigli|RN|pont
Torino Sabauda|TSA|Turin|Stadio della Mole|NW|couronne
Lombarda Milano|LMI|Milan|Arena Lombarda|BN|croix
Napoli Vesuvio|NVE|Naples|Stadio del Golfo|CW|montagne
Roma Capitolina|RCA|Rome|Stadio dei Sette Colli|GO|tour
Aurelia Roma|AUR|Rome|Stadio Aurelio|CD|plume
Firenze Medicea|FME|Florence|Stadio dell’Arno|PW|lys
Bergamo Orobica|BOR|Bergame|Stadio delle Mura|NB|montagne
Bologna Felsinea|BFE|Bologne|Stadio dei Portici|RB|livre
Genova Lanterna|GLA|G\xeanes|Stadio della Lanterna|GM|flamme
Verona Adige|VAD|V\xe9rone|Stadio dell’Adige|YB|pont
Palermo Normanna|PNO|Palerme|Stadio di Mondello|KN|soleil
Bari Levante|BLE|Bari|Stadio del Levante|WR|navire
Udine Friuli|UFR|Udine|Stadio del Castello|WN|epee
Cagliari Nuraghe|CNU|Cagliari|Stadio del Poetto|RB|tour
Parma Ducale|PDU|Parme|Stadio della Pilotta|YB|croix
Lecce Barocca|LBC|Lecce|Stadio della Pietra|YR|soleil
Catania Etnea|CET|Catane|Stadio dell’Elefante|RC|flamme
Brescia Mella|BME|Brescia|Stadio del Cidneo|BW|fleche
Venezia Laguna|VLA|Venise|Stadio della Laguna|ON|navire
Modena Estense|MES|Mod\xe8ne|Stadio della Ghirlandina|YM|roue
Reggio Tricolore|RTR|Reggio d’\xc9milie|Stadio della Bandiera|VR|etoile
Perugia Etrusca|PET|P\xe9rouse|Stadio del Grifo|RW|plume
Ancona Conero|ACO|Anc\xf4ne|Stadio del Passetto|RW|ancre
Pescara Adriatica|PAD|Pescara|Stadio della Pineta|CW|vague
Salerno Arechi|SAR|Salerne|Stadio della Costiera|GW|navire
Stretto Reggio|STR|Reggio de Calabre|Stadio dello Stretto|GN|pont
Messina Faro|MFA|Messine|Stadio del Faro|YR|flamme
Padova Euganea|PEU|Padoue|Stadio del Santo|WR|livre
Vicenza Palladiana|VPA|Vicence|Stadio Palladio|RW|tour
Trieste Alabarda|TAL|Trieste|Stadio della Bora|RW|epee
Como Lago|CLA|C\xf4me|Stadio del Lago|BW|vague
Pisa Torre|PTO|Pise|Stadio della Torre|NB|tour
Livorno Mediceo|LMC|Livourne|Stadio dei Fossi|GW|ancre
Siena Palio|SPA|Sienne|Stadio delle Contrade|NW|fleche
Empoli Vetro|EVE|Empoli|Stadio del Vetro|BW|losange
Cremona Stradivari|CST|Cr\xe9mone|Stadio dei Violini|RS|plume
Novara Risaia|NRI|Novare|Stadio delle Risaie|BW|epi
Taranto Jonica|TJO|Tarente|Stadio dei Due Mari|RB|ancre
Foggia Dauna|FDA|Foggia|Stadio del Tavoliere|RN|epi
Ravenna Mosaico|RMO|Ravenne|Stadio dei Mosaici|YR|losange
Rimini Riviera|RRI|Rimini|Stadio della Riviera|RW|soleil
Ferrara Este|FES|Ferrare|Stadio del Diamante|CW|losange
Piacenza Farnese|PFA|Plaisance|Stadio del Trebbia|RW|lys
Mantova Gonzaga|MGO|Mantoue|Stadio dei Laghi|RW|couronne
Lucca Mura|LMU|Lucques|Stadio delle Mura|RN|tour
Arezzo Chimera|ACH|Arezzo|Stadio della Chimera|GW|flamme
Terni Acciaio|TAC|Terni|Stadio dell’Acciaio|RV|marteau
Avellino Irpina|AIR|Avellino|Stadio del Partenio|VW|arbre
Benevento Sannita|BSA|B\xe9n\xe9vent|Stadio del Sannio|YR|lune
Caserta Reale|CRE|Caserte|Stadio della Reggia|RN|couronne
Cosenza Bruzia|CBR|Cosenza|Stadio della Sila|BR|arbre
Catanzaro Tre Colli|CTC|Catanzaro|Stadio dei Tre Colli|YR|montagne
Siracusa Aretusa|SIA|Syracuse|Stadio di Ortigia|CW|vague
Trapani Saline|TRS|Trapani|Stadio delle Saline|GW|navire
Sassari Candelieri|SCN|Sassari|Stadio dei Candelieri|RB|flamme
Bolzano Dolomiti|BDO|Bolzano|Stadio delle Dolomiti|WR|montagne
Trento Adamello|TAD|Trente|Stadio dell’Adamello|YB|montagne
Varese Prealpi|VPR|Var\xe8se|Stadio dei Giardini|RW|arbre
Alessandria Marengo|AMA|Alexandrie|Stadio Marengo|SN|epee
`,e=`
Capital Madrid|CMA|Madrid|Estadio de la Corte|WP|couronne
Litoral Barcelona|LBA|Barcelone|Estadi del Port|BG|vague
Castellana Madrid|CAS|Madrid|Estadio de los Austrias|RB|etoile
Guadalquivir Sevilla|GSE|S\xe9ville|Estadio del Azahar|WR|navire
Valencia Turia|VTU|Valence|Estadio de los Naranjos|WO|soleil
Bilbao Nervi\xf3n|BNE|Bilbao|Estadio de la R\xeda|RW|marteau
Donosti Bah\xeda|DBA|Saint-S\xe9bastien|Estadio de la Bah\xeda|BW|vague
Zaragoza Ebro|ZEB|Saragosse|Estadio del Cierzo|WB|pont
Vigo R\xedas|VRI|Vigo|Estadio de las Islas|CW|ancre
M\xe1laga Costa|MCO|Malaga|Estadio del Sol|CW|soleil
Castell\xf3n Plana|CPL|Castell\xf3n|Estadio del Mijares|YN|feuille
Palma Insular|PIN|Palma|Estadio de la Seu|RN|croix
Pamplona Navarra|PNA|Pampelune|Estadio de la Ciudadela|RM|tour
Granada Nevada|GNE|Grenade|Estadio de la Vega|RW|montagne
Coru\xf1a Faro|CFA|La Corogne|Estadio de la Torre|BW|tour
Murcia Huerta|MHU|Murcie|Estadio del Segura|GW|feuille
Las Palmas Canteras|LPC|Las Palmas|Estadio de las Canteras|YB|vague
Valladolid Pisuerga|VPI|Valladolid|Estadio del Pisuerga|PW|epi
Gij\xf3n Cant\xe1brico|GCA|Gij\xf3n|Estadio del Muelle|RW|ancre
Vitoria Llanada|VLL|Vitoria|Estadio de la Almendra|BW|losange
Oviedo Naranco|ONA|Oviedo|Estadio del Naranco|BD|croix
Alicante Blanca|ABL|Alicante|Estadio del Postiguet|BW|soleil
Elche Palmeral|EPA|Elche|Estadio del Palmeral|VW|arbre
Santander Cantabria|SCA|Santander|Estadio de la Magdalena|VN|navire
C\xf3rdoba Califal|COR|Cordoue|Estadio del Califa|VW|lune
C\xe1diz Caleta|CCL|Cadix|Estadio de la Caleta|YB|ancre
Tenerife Teide|TTE|Tenerife|Estadio del Teide|BW|montagne
Almer\xeda Alcazaba|AAL|Almer\xeda|Estadio de la Alcazaba|RW|tour
Huelva Onuba|HON|Huelva|Estadio del Odiel|BW|navire
Salamanca Dorada|SDO|Salamanque|Estadio del Tormes|DN|livre
Le\xf3n Legio|LLE|Le\xf3n|Estadio del Bernesga|WG|epee
Burgos Cid|BUR|Burgos|Estadio del Arlanz\xf3n|WN|epee
Logro\xf1o Rioja|LRI|Logro\xf1o|Estadio de las Vi\xf1as|GW|feuille
Badajoz Guadiana|BGU|Badajoz|Estadio del Guadiana|NW|pont
Girona Onyar|GON|G\xe9rone|Estadi de l’Onyar|RW|pont
Tarragona Tarraco|TTA|Tarragone|Estadi de Tarraco|GD|tour
Lleida Segre|LSE|L\xe9rida|Estadi del Segre|BR|lys
Albacete Llanos|ALL|Albacete|Estadio de los Molinos|WN|epee
Huesca Pirineo|HPI|Huesca|Estadio del Pirineo|BG|montagne
Cartagena Naval|CNA|Carthag\xe8ne|Estadio del Arsenal|NW|navire
Ja\xe9n Olivar|JOL|Ja\xe9n|Estadio del Olivar|PW|arbre
Toledo Imperial|TIM|Tol\xe8de|Estadio del Tajo|EW|epee
C\xe1ceres Monumental|CMO|C\xe1ceres|Estadio de las Cig\xfce\xf1as|VW|tour
Segovia Acueducto|SAC|S\xe9govie|Estadio del Acueducto|MW|pont
\xc1vila Murallas|AMU|\xc1vila|Estadio de las Murallas|RY|tour
Zamora Duero|ZDU|Zamora|Estadio de la Ribera|RW|vague
Palencia Carri\xf3n|PCA|Palencia|Estadio del Carri\xf3n|PN|epi
Soria Urbi\xf3n|SUR|Soria|Estadio de los Pinares|RB|arbre
Pontevedra L\xe9rez|PLE|Pontevedra|Estadio del L\xe9rez|GW|feuille
Lugo Muralla|LMU|Lugo|Estadio de la Muralla|RW|tour
Ourense Termal|OTE|Orense|Estadio de las Burgas|BR|flamme
Marbella Dorada|MDO|Marbella|Estadio de la Milla|WD|soleil
Jerez Bodega|JBO|Jerez|Estadio de los Caballos|BW|feuille
Algeciras Estrecho|AES|Alg\xe9siras|Estadio del Estrecho|RW|navire
Sabadell Textil|STE|Sabadell|Estadi dels Telers|BC|losange
Reus Modernista|RMO|Reus|Estadi Modernista|RN|plume
Ibiza Dalt Vila|IDV|Ibiza|Estadio de Poniente|CW|lune
Guadalajara Alcarria|GAL|Guadalajara|Estadio del Henares|PY|epi
Cuenca Colgadas|CCO|Cuenca|Estadio del J\xfacar|NW|montagne
M\xe9rida Augusta|MAU|M\xe9rida|Estadio Augusto|WN|couronne
`,f={R:"#d3303a",B:"#2460d2",V:"#17955a",W:"#f2f5f3",N:"#1c2023",Y:"#f4c220",P:"#6f3fc0",O:"#ee7a28",G:"#84203a",C:"#6fbcf0",M:"#1d2f5e",D:"#c9a03a",K:"#ee84b1",T:"#16a9a4",S:"#a9b4b8",L:"#a2ce34",E:"#0f6341",A:"#80502f"},g=a=>a.trim().split("\n").map(a=>{let[b,c,d,e,g,h]=a.split("|");return{name:b,abbr:c,city:d,stadium:e,symbol:h,colors:[f[g[0]],f[g[1]]]}}),h={FRA:g(`
Paris Lut\xe8ce|PLU|Paris|Arena Rive Gauche|MR|navire
Phoc\xe9e Marseille|PHM|Marseille|Stade du Grand Large|CW|ancre
Lyon Confluence|LCO|Lyon|Stade de la Presqu’\xeele|WR|vague
Lille Flandres|LFL|Lille|Stade de la Citadelle|RY|tour
Nice Riviera|NRI|Nice|Stade de la Baie|KN|soleil
Bordeaux Garonne|BGA|Bordeaux|Stade du Miroir|MD|pont
Rennes Armorique|RAR|Rennes|Stade de la Vilaine|NR|trefle
Strasbourg Rhin|SRH|Strasbourg|Stade de l’Ill|BW|tour
Artois Lens|ARL|Lens|Stade des Terrils|YR|marteau
Nantes Estuaire|NES|Nantes|Stade de l’Erdre|VY|navire
Toulouse Capitole|TCA|Toulouse|Stade des Violettes|PW|croix
Montpellier Languedoc|MLA|Montpellier|Stade des Garrigues|OM|soleil
Saint-\xc9tienne Forez|SEF|Saint-\xc9tienne|Stade du Pilat|EW|roue
Reims Champagne|RCH|Reims|Stade des Sacres|RW|couronne
Brest Iroise|BIR|Brest|Stade de la Rade|RW|ancre
Metz Moselle|MMO|Metz|Stade de la Mirabelle|GW|arbre
Le Havre Marine|LHM|Le Havre|Stade des Docks|CM|navire
Auxerre Bourgogne|ABO|Auxerre|Stade de l’Yonne|WB|feuille
Nancy Stanislas|NST|Nancy|Stade de la P\xe9pini\xe8re|RW|couronne
Grenoble Belledonne|GBE|Grenoble|Stade des Cimes|BW|montagne
Caen Calvados|CCA|Caen|Stade de la Prairie|RB|epi
Dijon Ducale|DDU|Dijon|Stade des Ducs|RD|couronne
Angers Anjou|AAN|Angers|Stade de l’Ardoise|NW|lys
Clermont Volcans|CVO|Clermont-Ferrand|Stade de la Lave|RM|montagne
Troyes Aube|TAU|Troyes|Stade de la Bonneterie|BW|losange
Lorient Oc\xe9an|LOC|Lorient|Stade du Scorff|ON|vague
Amiens Picardie|API|Amiens|Stade de la Somme|WN|tour
Toulon Provence|TPR|Toulon|Stade du Faron|YB|ancre
Valenciennes Hainaut|VHA|Valenciennes|Stade de l’Escaut|RW|roue
Saint-Brieuc Penthi\xe8vre|SBP|Saint-Brieuc|Stade du L\xe9gu\xe9|YN|etoile
Bastia Cap Corse|BCC|Bastia|Stade de la Marine|BW|montagne
N\xeemes Ar\xe8nes|NAR|N\xeemes|Stade des Romains|RW|pont
Tours Val de Loire|TVL|Tours|Stade des Ch\xe2teaux|CN|lys
Rouen Seine|RSE|Rouen|Stade de la Fl\xe8che|RW|fleche
Le Mans Endurance|LME|Le Mans|Stade des Hunaudi\xe8res|RY|roue
Besan\xe7on Citadelle|BCI|Besan\xe7on|Stade Vauban|RB|tour
Orl\xe9ans Sologne|OSO|Orl\xe9ans|Stade des Roses|YR|lys
Ajaccio Imp\xe9rial|AIM|Ajaccio|Stade des Sanguinaires|RW|couronne
Mulhouse Sud-Alsace|MSA|Mulhouse|Stade du Textile|WB|roue
Limoges Porcelaine|LPO|Limoges|Stade du Kaolin|VW|losange
Pau Pyr\xe9n\xe9es|PPY|Pau|Stade du Gave|YB|montagne
Bayonne Adour|BAD|Bayonne|Stade des Remparts|CW|ancre
La Rochelle Aunis|LRA|La Rochelle|Stade des Minimes|NY|navire
Poitiers Aquitaine|POA|Poitiers|Stade du Clain|RB|livre
Avignon Palais|AVP|Avignon|Stade des Papes|GD|cle
Perpignan Roussillon|PRO|Perpignan|Stade du Canigou|YR|soleil
Dunkerque Dunes|DDN|Dunkerque|Stade des Dunes|BW|vague
Annecy Aravis|AAR|Annecy|Stade du Semnoz|RW|montagne
Laval Mayenne|LMA|Laval|Stade du Viaduc|ON|pont
Niort Marais|NMA|Niort|Stade de la Venise Verte|BV|feuille
Cannes Croisette|CCR|Cannes|Stade des \xceles|RD|etoile
Ch\xe2teauroux Berry|CBE|Ch\xe2teauroux|Stade de l’Indre|RB|epi
Chamb\xe9ry Alpins|CAL|Chamb\xe9ry|Stade des \xc9l\xe9phants|NY|montagne
Chartres Beauce|CHB|Chartres|Stade des Vitraux|TW|epi
`),ENG:g(b),ESP:g(e),ITA:g(d),GER:g(c)};a.s(["T",0,{R:"Rouge",B:"Bleu",V:"Vert",W:"Blanc",N:"Noir",Y:"Jaune",P:"Violet",O:"Orange",G:"Grenat",C:"Bleu ciel",M:"Bleu marine",D:"Or",K:"Rose",T:"Turquoise",S:"Argent",L:"Citron vert",E:"Émeraude",A:"Brun"},"V",0,6,"h",0,h,"j",0,["etoile","ancre","tour","montagne","vague","couronne","arbre","eclair","roue","lys","soleil","cle","pont","marteau","navire","croix","flamme","feuille","epi","trefle","losange","fleche","lune","plume","livre","epee"],"l",0,f,"z",0,8],22977)},43774,a=>{a.s(["C",0,{E1:{name:"Ligue des Étoiles",short:"Étoiles"},E2:{name:"Coupe Continentale",short:"Continentale"}},"R",0,{FRA:{code:"FRA",name:"France",in:"en France",econ:.88,format:"barrage",cup:"Coupe de la République",leagues:[{name:"Division Élite",short:"Élite",size:18},{name:"Division Avenir",short:"Avenir",size:18},{name:"Division Promotion",short:"Promotion",size:18}],strength:[[83,67],[66,58.5],[57.5,49.5]],local:[.56,.66,.76],mix:[["SEN",8],["CIV",7],["CMR",5],["MLI",6],["ALG",6],["MAR",6],["TUN",3],["COD",4],["GUI",4],["BRA",6],["POR",5],["BEL",4],["ARG",3],["ESP",2],["NED",2],["DEN",2],["CRO",1],["SRB",1],["NGA",3],["GHA",2],["ENG",1],["ITA",1],["GER",1],["SUI",2],["JPN",1],["USA",1],["COL",1],["URU",1],["POL",1],["ROU",1]]},ENG:{code:"ENG",name:"Angleterre",in:"en Angleterre",econ:1.32,format:"playoffs",cup:"Albion Cup",leagues:[{name:"Crown League",short:"Crown",size:20},{name:"Union League",short:"Union",size:20},{name:"County League",short:"County",size:20}],strength:[[85.5,70.5],[68.5,60.5],[59,51]],local:[.42,.6,.74],mix:[["SCO",7],["IRL",8],["WAL",6],["FRA",7],["BRA",6],["ESP",5],["POR",5],["NED",5],["ARG",4],["BEL",3],["NGA",4],["GHA",3],["SEN",3],["CIV",2],["DEN",3],["NOR",3],["SWE",2],["GER",3],["ITA",2],["USA",3],["UKR",1],["POL",1],["COL",1],["URU",1],["JPN",1],["KOR",1],["CRO",1],["SRB",1],["MAR",1],["ALG",1],["MEX",1],["CZE",1]]},ESP:{code:"ESP",name:"Espagne",in:"en Espagne",econ:1.06,format:"playoffs",cup:"Copa de las Coronas",leagues:[{name:"Liga Mayor",short:"Mayor",size:20},{name:"Liga de Plata",short:"Plata",size:20},{name:"Liga de Bronce",short:"Bronce",size:20}],strength:[[85.5,68.5],[67,59],[58,50]],local:[.6,.74,.84],mix:[["ARG",10],["BRA",7],["URU",6],["COL",5],["POR",5],["MAR",5],["FRA",6],["MEX",3],["SEN",3],["CMR",2],["GHA",2],["NGA",2],["CRO",2],["SRB",2],["BEL",2],["NED",2],["ITA",2],["GER",1],["DEN",1],["SWE",1],["NOR",1],["ENG",1],["UKR",1],["ALG",1],["MLI",1],["CIV",1],["ROU",1],["JPN",1],["TUR",1]]},ITA:{code:"ITA",name:"Italie",in:"en Italie",econ:1,format:"playoffs",cup:"Coppa dello Stivale",leagues:[{name:"Lega Maggiore",short:"Maggiore",size:20},{name:"Lega Cadetta",short:"Cadetta",size:20},{name:"Lega Terza",short:"Terza",size:20}],strength:[[84,68],[66.5,58.5],[57.5,49.5]],local:[.5,.7,.84],mix:[["ARG",8],["BRA",6],["FRA",6],["SRB",5],["CRO",5],["POL",4],["NED",3],["URU",3],["COL",3],["SUI",4],["ROU",4],["NGA",3],["SEN",3],["CIV",3],["GHA",2],["CMR",2],["MAR",3],["ESP",3],["GER",2],["BEL",2],["DEN",2],["NOR",2],["SWE",2],["AUT",2],["CZE",2],["GRE",2],["TUR",1],["POR",2],["ENG",1],["UKR",1],["ALG",1],["TUN",1],["USA",1]]},GER:{code:"GER",name:"Allemagne",in:"en Allemagne",econ:1.08,format:"barrage",cup:"Adlerpokal",leagues:[{name:"Meisterliga",short:"Meister",size:18},{name:"Aufstiegsliga",short:"Aufstieg",size:18},{name:"Dritte Staffel",short:"Staffel",size:18}],strength:[[84.5,68.5],[67.5,59.5],[58.5,50.5]],local:[.52,.68,.8],mix:[["AUT",9],["SUI",6],["FRA",7],["NED",6],["DEN",5],["POL",4],["CRO",4],["CZE",4],["TUR",6],["BEL",4],["JPN",4],["KOR",2],["USA",3],["NOR",3],["SWE",3],["ESP",3],["POR",2],["BRA",3],["ARG",1],["NGA",2],["GHA",2],["CIV",2],["MLI",2],["SEN",1],["MAR",2],["ALG",2],["SRB",3],["UKR",2],["GRE",2],["ENG",2],["ITA",1],["ROU",1],["TUN",1],["COD",1]]}},"S",0,a=>`C-${a}`,"v",0,["FRA","ENG","ESP","ITA","GER"],"x",0,{FRA:"France",ENG:"Angleterre",ESP:"Espagne",ITA:"Italie",GER:"Allemagne",POR:"Portugal",NED:"Pays-Bas",BEL:"Belgique",BRA:"Brésil",ARG:"Argentine",URU:"Uruguay",COL:"Colombie",SEN:"Sénégal",CIV:"Côte d’Ivoire",CMR:"Cameroun",NGA:"Nigeria",GHA:"Ghana",MAR:"Maroc",ALG:"Algérie",TUN:"Tunisie",MLI:"Mali",COD:"RD Congo",GUI:"Guinée",CRO:"Croatie",SRB:"Serbie",POL:"Pologne",DEN:"Danemark",SWE:"Suède",NOR:"Norvège",SCO:"Écosse",IRL:"Irlande",WAL:"Pays de Galles",SUI:"Suisse",AUT:"Autriche",TUR:"Turquie",CZE:"Tchéquie",UKR:"Ukraine",USA:"États-Unis",JPN:"Japon",KOR:"Corée du Sud",MEX:"Mexique",ROU:"Roumanie",GRE:"Grèce"},"y",0,(a,b)=>`L-${a}-${b}`])},85008,a=>{a.s(["B",0,{outsider:{label:"Outsider",desc:"Un des plus faibles effectifs de la division.",pos:.92},milieu:{label:"Milieu de tableau",desc:"Un effectif dans la moyenne.",pos:.5},favori:{label:"Favori",desc:"Une équipe taillée pour jouer les premiers rôles.",pos:.08}},"r",0,{modeste:{label:"Modeste",desc:"Moitié moins de trésorerie que vos concurrents : chaque euro compte.",k:.5},normal:{label:"Dans la moyenne",desc:"Les moyens d’un club comparable de la division.",k:1},confortable:{label:"Confortable",desc:"De quoi recruter deux ou trois titulaires dès le premier été.",k:2.5},mecene:{label:"Mécène",desc:"Un propriétaire fortuné. La direction attendra des résultats à la hauteur.",k:7}}])},8555,a=>{let b=["finition","passes","dribbles","controle","centres","tete","tacles","marquage","vision","technique","vitesse","acceleration","endurance","force","detente","leadership","concentration","discipline","sangfroid","collectif","regularite","reflexes","prises","sorties"],c=Object.fromEntries(b.map((a,b)=>[a,b])),d=new Set([c.vitesse,c.acceleration,c.endurance,c.force,c.detente]),e=new Set([c.leadership,c.concentration,c.discipline,c.sangfroid,c.collectif,c.regularite,c.vision]),f=new Set([c.reflexes,c.prises,c.sorties]),g=["GB","DD","DC","DG","MDC","MC","MD","MG","MOC","AD","AG","BU"],h={tacles:12,marquage:12,vitesse:12,endurance:10,centres:10,acceleration:8,passes:6,concentration:6,collectif:6,dribbles:5,controle:5,technique:4,force:4},i={centres:12,vitesse:11,endurance:10,dribbles:10,passes:10,acceleration:8,technique:8,controle:8,collectif:8,tacles:5,vision:5,finition:5},j={dribbles:15,vitesse:14,acceleration:12,technique:11,centres:10,finition:10,controle:9,passes:6,vision:5,sangfroid:4,endurance:4},k={GB:{reflexes:30,prises:20,sorties:18,concentration:9,sangfroid:6,detente:6,passes:4,regularite:4,leadership:3},DD:h,DG:h,DC:{marquage:18,tacles:16,tete:12,force:10,concentration:10,detente:6,vitesse:6,sangfroid:5,passes:5,collectif:5,acceleration:3,leadership:2,controle:2},MDC:{tacles:14,passes:12,marquage:10,endurance:9,collectif:9,concentration:8,force:7,vision:7,sangfroid:6,controle:6,technique:5,tete:4,vitesse:3},MC:{passes:16,vision:11,endurance:10,controle:10,technique:9,collectif:9,tacles:7,sangfroid:6,dribbles:5,finition:4,vitesse:4,marquage:4,force:3,acceleration:2},MD:i,MG:i,MOC:{vision:14,technique:13,passes:13,dribbles:11,controle:11,finition:9,sangfroid:7,acceleration:6,collectif:5,vitesse:5,endurance:4,centres:2},AD:j,AG:j,BU:{finition:22,sangfroid:10,vitesse:9,controle:9,acceleration:8,tete:8,technique:8,force:7,dribbles:7,detente:5,collectif:4,vision:3}},l=Object.fromEntries(g.map(a=>{let c=b.map(b=>k[a][b]??0),d=c.reduce((a,b)=>a+b,0);return[a,c.map(a=>a/d)]})),m={DD:{DC:.8,DG:.82,MD:.86,AD:.76,MDC:.74},DG:{DC:.8,DD:.82,MG:.86,AG:.76,MDC:.74},DC:{DD:.8,DG:.8,MDC:.84,MC:.68},MDC:{DC:.84,MC:.93,MOC:.74,DD:.72,DG:.72},MC:{MDC:.92,MOC:.9,MD:.8,MG:.8,DC:.66},MD:{AD:.94,MG:.88,DD:.8,MC:.82,MOC:.84,AG:.84,BU:.72},MG:{AG:.94,MD:.88,DG:.8,MC:.82,MOC:.84,AD:.84,BU:.72},MOC:{MC:.9,AD:.86,AG:.86,BU:.82,MD:.82,MG:.82,MDC:.74},AD:{MD:.94,AG:.92,MOC:.86,BU:.82,MG:.84,DD:.66},AG:{MG:.94,AD:.92,MOC:.86,BU:.82,MD:.84,DG:.66},BU:{AD:.8,AG:.8,MOC:.82,MD:.7,MG:.7}};a.s(["A",0,c,"K",0,l,"M",0,{GB:"GB",DD:"DEF",DC:"DEF",DG:"DEF",MDC:"MIL",MC:"MIL",MD:"MIL",MG:"MIL",MOC:"MIL",AD:"ATT",AG:"ATT",BU:"ATT"},"U",0,b,"V",0,f,"_",0,function(a,b,c){return a===c?1:b.includes(c)?.97:"GB"===a||"GB"===c?.3:m[a]?.[c]??.58},"p",0,d,"q",0,{GB:[],DD:["DC","MD","DG"],DG:["DC","MG","DD"],DC:["MDC","DD","DG"],MDC:["MC","DC"],MC:["MDC","MOC","MD","MG"],MD:["AD","MC","DD","MG"],MG:["AG","MC","DG","MD"],MOC:["MC","AG","AD","BU"],AD:["AG","MD","BU","MOC"],AG:["AD","MG","BU","MOC"],BU:["AG","AD","MOC"]},"r",0,{GB:"Gardien",DD:"Latéral droit",DC:"Défenseur central",DG:"Latéral gauche",MDC:"Milieu défensif",MC:"Milieu central",MD:"Milieu droit",MG:"Milieu gauche",MOC:"Milieu offensif",AD:"Ailier droit",AG:"Ailier gauche",BU:"Avant-centre"},"s",0,{finition:"Finition",passes:"Passes",dribbles:"Dribbles",controle:"Contrôle de balle",centres:"Centres",tete:"Jeu de tête",tacles:"Tacles",marquage:"Marquage",vision:"Vision",technique:"Technique",vitesse:"Vitesse",acceleration:"Accélération",endurance:"Endurance",force:"Force",detente:"Détente",leadership:"Leadership",concentration:"Concentration",discipline:"Discipline",sangfroid:"Sang-froid",collectif:"Collectif",regularite:"Régularité",reflexes:"Réflexes",prises:"Prises de balle",sorties:"Sorties"},"w",0,[{key:"technique",label:"Technique",attrs:["finition","passes","dribbles","controle","centres","tete","tacles","marquage","vision","technique"]},{key:"physique",label:"Physique",attrs:["vitesse","acceleration","endurance","force","detente"]},{key:"mental",label:"Mental",attrs:["leadership","concentration","discipline","sangfroid","collectif","regularite"]},{key:"gardien",label:"Gardien",attrs:["reflexes","prises","sorties"]}],"x",0,{GB:"Gardiens",DEF:"Défenseurs",MIL:"Milieux",ATT:"Attaquants"},"y",0,e,"z",0,g])},73621,a=>{a.s(["K",0,["billetterie","sponsors","tv","primes","ventes","commercial","divers","salaires","achats","staff","stade","formation","medical","infrastructures","fonctionnement","dette","impots"],"N",0,{attaque:"Jeu offensif",defense:"Jeu défensif",technique:"Technique",tactique:"Tactique",physique:"Préparation physique",gardiens:"Gardiens",motivation:"Motivation",jeunes:"Travail avec les jeunes",evaluation:"Évaluation du niveau",potentiel:"Évaluation du potentiel",medecine:"Médecine du sport"},"X",0,["attaque","defense","technique","tactique","physique","gardiens","motivation","jeunes","evaluation","potentiel","medecine"],"j",0,["entraineur","adjoint","physique","gardiens","recruteur","formation","medecin"],"n",0,7,"q",0,{entraineur:"Entraîneur principal",adjoint:"Entraîneur adjoint",physique:"Préparateur physique",gardiens:"Entraîneur des gardiens",recruteur:"Recruteur",formation:"Responsable formation",medecin:"Médecin"},"z",0,{billetterie:"Billetterie",sponsors:"Sponsors",tv:"Droits TV",primes:"Primes",ventes:"Ventes de joueurs",commercial:"Revenus commerciaux",divers:"Divers",salaires:"Salaires des joueurs",achats:"Transferts",staff:"Staff",stade:"Entretien du stade",formation:"Formation",medical:"Dépenses médicales",infrastructures:"Travaux",fonctionnement:"Fonctionnement",dette:"Remboursements",impots:"Impôts"}])},70900,a=>{let b=(a,b,c)=>({pos:a,x:b,y:c}),c=b("GB",.5,.04),d=[b("DD",.86,.26),b("DC",.63,.19),b("DC",.37,.19),b("DG",.14,.26)],e=[b("DC",.74,.2),b("DC",.5,.17),b("DC",.26,.2)],f={"4-3-3":[c,...d,b("MDC",.5,.38),b("MC",.68,.5),b("MC",.32,.5),b("AD",.86,.76),b("BU",.5,.87),b("AG",.14,.76)],"4-1-2-3":[c,...d,b("MC",.5,.42),b("MC",.7,.52),b("MOC",.32,.61),b("AD",.86,.78),b("BU",.5,.88),b("AG",.14,.78)],"4-2-3-1":[c,...d,b("MDC",.63,.42),b("MDC",.37,.42),b("AD",.86,.72),b("MOC",.5,.66),b("AG",.14,.72),b("BU",.5,.88)],"4-4-2":[c,...d,b("MD",.87,.54),b("MC",.62,.46),b("MC",.38,.46),b("MG",.13,.54),b("BU",.62,.86),b("BU",.38,.86)],"4-1-4-1":[c,...d,b("MDC",.5,.36),b("MD",.87,.6),b("MC",.63,.54),b("MC",.37,.54),b("MG",.13,.6),b("BU",.5,.87)],"4-3-1-2":[c,...d,b("MDC",.5,.37),b("MC",.72,.48),b("MC",.28,.48),b("MOC",.5,.66),b("BU",.64,.86),b("BU",.36,.86)],"4-5-1":[c,...d,b("MD",.87,.52),b("MC",.68,.46),b("MDC",.5,.36),b("MC",.32,.46),b("MG",.13,.52),b("BU",.5,.85)],"3-5-2":[c,...e,b("DD",.9,.48),b("MC",.68,.48),b("MDC",.5,.38),b("MC",.32,.48),b("DG",.1,.48),b("BU",.62,.86),b("BU",.38,.86)],"3-4-3":[c,...e,b("MD",.89,.5),b("MC",.61,.45),b("MC",.39,.45),b("MG",.11,.5),b("AD",.82,.78),b("BU",.5,.88),b("AG",.18,.78)],"5-3-2":[c,b("DD",.89,.32),...e,b("DG",.11,.32),b("MC",.7,.48),b("MDC",.5,.4),b("MC",.3,.48),b("BU",.62,.84),b("BU",.38,.84)],"5-4-1":[c,b("DD",.89,.29),...e,b("DG",.11,.29),b("MD",.84,.52),b("MC",.61,.45),b("MC",.39,.45),b("MG",.16,.52),b("BU",.5,.84)]},g={run:0,shoot:0,dribble:0,tackle:0},h=[{id:"equilibre",label:"Équilibré",desc:"Aucun risque excessif, s’adapte à tout.",t:{mentality:3,pressing:2,line:2,passing:2,width:2,tackling:2,focus:"mixte",counter:!1}},{id:"possession",label:"Possession",desc:"Passes courtes et bloc haut. Demande de la technique, craint le pressing intense.",t:{mentality:3,pressing:3,line:3,passing:1,width:2,tackling:1,focus:"mixte",counter:!1}},{id:"pressing",label:"Pressing total",desc:"Récupérer haut et vite. Épuise les organismes et découvre la défense.",t:{mentality:4,pressing:4,line:3,passing:2,width:2,tackling:3,focus:"mixte",counter:!0}},{id:"contre",label:"Contre-attaque",desc:"Attendre puis jaillir dans l’espace. Efficace contre les blocs hauts, avec des joueurs rapides.",t:{mentality:2,pressing:1,line:1,passing:3,width:2,tackling:2,focus:"mixte",counter:!0}},{id:"direct",label:"Jeu direct",desc:"Sauter le milieu, viser les pointes. Idéal avec un attaquant puissant de la tête.",t:{mentality:3,pressing:2,line:2,passing:3,width:2,tackling:2,focus:"axe",counter:!1}},{id:"ailes",label:"Jeu par les ailes",desc:"Étirer le bloc adverse et centrer.",t:{mentality:4,pressing:2,line:2,passing:2,width:3,tackling:2,focus:"mixte",counter:!1}},{id:"beton",label:"Béton",desc:"Tout le monde derrière. Pour tenir un score ou arracher un nul.",t:{mentality:1,pressing:1,line:1,passing:3,width:1,tackling:2,focus:"mixte",counter:!1}}],i=a=>h.find(b=>b.id===a)??h[0];a.s(["C",0,{1:"Très défensive",2:"Prudente",3:"Équilibrée",4:"Offensive",5:"Très offensive"},"D",0,h,"H",0,g,"I",0,i,"L",0,f,"M",0,function(a,b="equilibre"){return{formation:a,...i(b).t,orders:Array.from({length:11},()=>({...g}))}},"O",0,{mixte:"Mixte",gauche:"Côté gauche",axe:"Axe",droite:"Côté droit"},"P",0,{1:"Court",2:"Mixte",3:"Direct"},"U",0,function(a){let b=h.find(b=>Object.keys(b.t).every(c=>b.t[c]===a[c]));return b?b.id:null},"_",0,{1:"Bas",2:"Médian",3:"Haut"},"l",0,["4-3-3","4-2-3-1","4-4-2","4-1-4-1","4-3-1-2","4-1-2-3","3-5-2","3-4-3","5-3-2","5-4-1","4-5-1"],"n",0,{1:"Bas",2:"Médian",3:"Haut",4:"Permanent"},"p",0,{"4-3-3":"Équilibre et largeur : trois milieux complémentaires, deux ailiers pour étirer le bloc.","4-1-2-3":"Version très offensive du 4-3-3, exposée dans le dos du milieu.","4-2-3-1":"Double pivot solide et meneur libre entre les lignes. Très polyvalent.","4-4-2":"Bloc compact, couloirs doublés et deux pointes. Souffre face à trois milieux axiaux.","4-1-4-1":"Milieu dense et bloc prudent, l’avant-centre est parfois isolé.","4-3-1-2":"Supériorité dans l’axe, mais les latéraux sont seuls dans leur couloir.","4-5-1":"Conserve le ballon et ferme les espaces, peu de présence devant.","3-5-2":"Domine l’axe avec deux pointes ; laisse de l’espace derrière les pistons.","3-4-3":"Pressing et largeur offensive, gros risque en transition.","5-3-2":"Défense renforcée et contres à deux attaquants.","5-4-1":"Bloc très bas pour tenir un résultat."},"q",0,{1:"Prudent",2:"Normal",3:"Agressif"},"u",0,{1:"Étroite",2:"Normale",3:"Large"}])}]);})()