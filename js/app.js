'use strict';

// ============================================================================
// CONFIGURACIÓN DE SOPORTE WHATSAPP (Reemplaza aquí el número si cambia)
// Formato: código de país + número sin espacios ni signos (ej. 51903241100)
// ============================================================================
const WHATSAPP_SOPORTE_NUMERO = '51903241100';
const WHATSAPP_SOPORTE_MENSAJE = 'Hola Maison de Fiore, necesito ayuda con mi formulario de envío';

// ============================================================================
// CONFIGURACIÓN DEL BACKEND (Google Apps Script / Google Sheets)
// ============================================================================
const URL_BACKEND = 'https://script.google.com/macros/s/AKfycbx-uewz8gK4nMi_ufeaVXg5DPnQzCk-J08nb4BF7VpaKfyjGed3vSerC1OTWqkxUURj6w/exec';
const CACHE_KEY_SHALOM = 'mdf_catalogo_shalom_v2';
const CACHE_KEY_SESION = 'mdf_cliente_sesion';
const CACHE_KEY_TERMINOS = 'mdf_terminos_por_doc';

// Catálogo espejo local Shalom: [DEP, PROV, DIST, SEDE, AEREO_CONF, DIR_EXACTA]
const ESPEJO_LOCAL_SHALOM = [["AMAZONAS","BAGUA","BAGUA","BAGUA CAPITAL",1,""],["AMAZONAS","BONGARA","JAZAN","PEDRO RUIZ",1,""],["AMAZONAS","CHACHAPOYAS","CHACHAPOYAS","CHACHAPOYAS CO DOS DE MAYO",1,""],["AMAZONAS","CHACHAPOYAS","CHACHAPOYAS","CHACHAPOYAS JR GRAU",1,""],["AMAZONAS","LUYA","LUYA","LUYA",1,""],["AMAZONAS","UTCUBAMBA","BAGUA GRANDE","BAGUA GRANDE",1,""],["ANCASH","CARHUAZ","CARHUAZ","CARHUAZ",1,""],["ANCASH","CASMA","CASMA","CASMA",1,""],["ANCASH","HUARAZ","HUARAZ","AV 27 DE NOVIEMBRE CO",1,""],["ANCASH","HUARAZ","INDEPENDENCIA","HUARAZ INDEPENDENCIA",1,""],["ANCASH","HUARI","HUARI","HUARI",0,""],["ANCASH","HUARMEY","HUARMEY","HUARMEY",1,""],["ANCASH","HUAYLAS","CARAZ","CARAZ",1,""],["ANCASH","SANTA","CHIMBOTE","AV ENRIQUE MEIGGS",1,""],["ANCASH","SANTA","CHIMBOTE","AV JOSE GALVEZ",1,""],["ANCASH","SANTA","CHIMBOTE","AV. LOS PESCADORES CO",1,""],["ANCASH","SANTA","NUEVO CHIMBOTE","AV. PACIFICO BELEN",1,""],["ANCASH","SANTA","NUEVO CHIMBOTE","GARATEA",1,""],["ANCASH","SANTA","NUEVO CHIMBOTE","OVALO DE LA FAMILIA",0,""],["ANCASH","SANTA","NUEVO CHIMBOTE","TRES DE OCTUBRE",1,""],["ANCASH","SANTA","SANTA","SANTA",1,""],["ANCASH","YUNGAY","YUNGAY","YUNGAY",1,""],["APURIMAC","ABANCAY","ABANCAY","ABANCAY CO",1,""],["APURIMAC","ABANCAY","CURAHUASI","CURAHUASI",0,""],["APURIMAC","ANDAHUAYLAS","ANDAHUAYLAS","ANDAHUAYLAS",1,""],["APURIMAC","COTABAMBAS","CHALLHUAHUACHO","CHALLHUAHUACHO",1,""],["AREQUIPA","AREQUIPA","ALTO SELVA ALEGRE","AV AUGUSTO SALAZAR BONDY",0,""],["AREQUIPA","AREQUIPA","ALTO SELVA ALEGRE","AV LIMA",1,""],["AREQUIPA","AREQUIPA","ALTO SELVA ALEGRE","AV LIMA ‘",0,""],["AREQUIPA","AREQUIPA","AREQUIPA","AV PARRA 379",1,""],["AREQUIPA","AREQUIPA","AREQUIPA","MALL LAMBRAMANI",1,""],["AREQUIPA","AREQUIPA","CAYMA","AV CHARCANI",1,""],["AREQUIPA","AREQUIPA","CAYMA","PLAZA LA TOMILLA",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","ASOC LAS FLORES - AV 54",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","ASOC. NUEVO HORIZONTE - AV. 54",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","AUTOPISTA LA JOYA",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","AV LOS INCAS",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","AV PUMACAHUA",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","CIUDAD MUNICIPAL",1,""],["AREQUIPA","AREQUIPA","CERRO COLORADO","ZAMACOLA",1,""],["AREQUIPA","AREQUIPA","JACOBO HUNTER","JACOBO HUNTER",1,""],["AREQUIPA","AREQUIPA","LA JOYA","EL CRUCE LA JOYA",1,""],["AREQUIPA","AREQUIPA","MARIANO MELGAR","MARIANO MELGAR",1,""],["AREQUIPA","AREQUIPA","MIRAFLORES","MIRAFLORES AREQUIPA",1,""],["AREQUIPA","AREQUIPA","PAUCARPATA","AV JESUS",1,""],["AREQUIPA","AREQUIPA","PAUCARPATA","URB MANUEL PRADO",1,""],["AREQUIPA","AREQUIPA","SACHACA","VARIANTE UCHUMAYO CO",1,""],["AREQUIPA","AREQUIPA","SOCABAYA","AV SOCABAYA - LOS TORITOS",1,""],["AREQUIPA","AREQUIPA","SOCABAYA","AV. HORACIO ZEVALLOS",1,""],["AREQUIPA","AREQUIPA","UCHUMAYO","CONGATA",1,""],["AREQUIPA","AREQUIPA","YURA","YURA",1,""],["AREQUIPA","CAMANA","CAMANA","CAMANA",1,""],["AREQUIPA","CARAVELI","CHALA","CHALA",0,""],["AREQUIPA","CASTILLA","APLAO","APLAO",1,""],["AREQUIPA","CAYLLOMA","MAJES","AV COLONIZADORES CO",1,""],["AREQUIPA","CAYLLOMA","MAJES","CALLE YARABAMBA",1,""],["AREQUIPA","ISLAY","COCACHACRA","COCACHACRA",1,""],["AREQUIPA","ISLAY","ISLAY","MATARANI",1,""],["AREQUIPA","ISLAY","MOLLENDO","MOLLENDO CO",1,""],["AYACUCHO","HUAMANGA","AYACUCHO","AYACUCHO CO",1,""],["AYACUCHO","HUAMANGA","CARMEN ALTO","CARMEN ALTO",1,""],["AYACUCHO","HUAMANGA","JESUS NAZARENO","JESUS NAZARENO",1,""],["AYACUCHO","HUAMANGA","SAN JUAN BAUTISTA","SAN JUAN BAUTISTA",1,""],["AYACUCHO","HUANTA","HUANTA","HUANTA",1,""],["CAJAMARCA","CAJABAMBA","CAJABAMBA","CAJABAMBA",1,""],["CAJAMARCA","CAJAMARCA","CAJAMARCA","BARRIO SAN JOSE",1,""],["CAJAMARCA","CAJAMARCA","CAJAMARCA","BARRIO SAN MARTIN",1,""],["CAJAMARCA","CAJAMARCA","CAJAMARCA","CAJAMARCA CO",1,""],["CAJAMARCA","CAJAMARCA","CAJAMARCA","HUAMBOCANCHA BAJA",1,""],["CAJAMARCA","CAJAMARCA","JESUS","HUARACLLA",1,""],["CAJAMARCA","CAJAMARCA","LOS BAÑOS DEL INCA","BANOS DEL INCA",1,""],["CAJAMARCA","CELENDIN","CELENDIN","CELENDIN",1,""],["CAJAMARCA","CHOTA","CHOTA","CHOTA",1,""],["CAJAMARCA","CONTUMAZA","CHILETE","CHILETE - AGENTE",1,""],["CAJAMARCA","CONTUMAZA","YONAN","TEMBLADERA CAJAMARCA",1,""],["CAJAMARCA","CUTERVO","CUTERVO","CUTERVO",1,""],["CAJAMARCA","HUALGAYOC","BAMBAMARCA","BAMBAMARCA",1,""],["CAJAMARCA","JAEN","JAEN","JAEN CO",0,""],["CAJAMARCA","SAN IGNACIO","SAN IGNACIO","SAN IGNACIO",0,""],["CAJAMARCA","SAN MARCOS","PEDRO GALVEZ","SAN MARCOS",1,""],["CAJAMARCA","SAN MIGUEL","SAN MIGUEL","SAN MIGUEL CAJAMARCA",1,""],["CAJAMARCA","SAN PABLO","SAN PABLO","SAN PABLO CAJAMARCA",1,""],["CALLAO","CALLAO","BELLAVISTA","BELLAVISTA CALLAO",1,""],["CALLAO","CALLAO","CALLAO","AV BERTELLO CALLAO",1,""],["CALLAO","CALLAO","CALLAO","AV QUILCA",1,""],["CALLAO","CALLAO","CALLAO","AV SAENZ PENA",1,""],["CALLAO","CALLAO","CALLAO","CALLAO FAUCETT",1,""],["CALLAO","CALLAO","LA PERLA","OVALO LA PERLA",1,""],["CALLAO","CALLAO","MI PERU","MI PERU",1,""],["CALLAO","CALLAO","MI PERU","MI PERU ‘",0,""],["CALLAO","CALLAO","VENTANILLA","PACHACUTEC AV 150",1,""],["CALLAO","CALLAO","VENTANILLA","PACHACUTEC PDRO CHINITAS",1,""],["CALLAO","CALLAO","VENTANILLA","PACHACUTEC PDRO VC",1,""],["CALLAO","CALLAO","VENTANILLA","PARAD. LOS LICENCIADOS",1,""],["CUSCO","ANTA","ANTA","ANTA IZCUCHACA",1,""],["CUSCO","CALCA","CALCA","CUSCO CALCA",1,""],["CUSCO","CALCA","PISAC","PISAC",1,""],["CUSCO","CANCHIS","COMBAPATA","COMBAPATA",1,""],["CUSCO","CANCHIS","SICUANI","SICUANI AV CONFEDERACION CO",1,""],["CUSCO","CANCHIS","SICUANI","SICUANI AV MANUEL CALLO",1,""],["CUSCO","CHUMBIVILCAS","SANTO TOMAS","SANTO TOMAS",1,""],["CUSCO","CUSCO","CUSCO","TICA TICA",1,""],["CUSCO","CUSCO","SAN JERONIMO","SAN JERONIMO",1,""],["CUSCO","CUSCO","SAN SEBASTIAN","CACHIMAYO - SAN SEBASTIAN",1,""],["CUSCO","CUSCO","SAN SEBASTIAN","CUSCO CO VIA EVITAMIENTO",1,""],["CUSCO","CUSCO","SAN SEBASTIAN","VIA EXPRESA SUR",1,""],["CUSCO","CUSCO","SANTIAGO","AV ANTONIO LORENA",1,""],["CUSCO","CUSCO","SANTIAGO","HUANCARO",1,""],["CUSCO","CUSCO","SANTIAGO","URB. BANCOPATA AV. INDUSTRIAL",1,""],["CUSCO","CUSCO","WANCHAQ","AV PACHACUTEC",1,""],["CUSCO","CUSCO","WANCHAQ","CUSCO PARQUE INDUSTRIAL",1,""],["CUSCO","CUSCO","WANCHAQ","VELASCO ASTETE",1,""],["CUSCO","ESPINAR","YAURI ( ESPINAR )","ESPINAR",1,""],["CUSCO","LA CONVENCION","PICHARI","PICHARI",0,""],["CUSCO","LA CONVENCION","SANTA ANA","QUILLABAMBA",1,""],["CUSCO","QUISPICANCHI","OCONGATE","OCONGATE",1,""],["CUSCO","QUISPICANCHI","OROPESA","OROPESA",1,""],["CUSCO","QUISPICANCHI","URCOS","URCOS",1,""],["CUSCO","URUBAMBA","CHINCHERO","CHINCHERO",1,""],["CUSCO","URUBAMBA","URUBAMBA","CUSCO URUBAMBA",1,""],["HUANCAVELICA","HUANCAVELICA","HUANCAVELICA","BARRIO STA ANA CO",1,""],["HUANCAVELICA","HUANCAVELICA","HUANCAVELICA","BARRIO YANANACO",0,""],["HUANUCO","AMBO","AMBO","AMBO",1,""],["HUANUCO","HUANUCO","AMARILIS","AMARILIS CO",1,""],["HUANUCO","HUANUCO","HUANUCO","JR MAYRO",1,""],["HUANUCO","LEONCIO PRADO","JOSE CRESPO Y CASTILLO","AUCAYACU",1,""],["HUANUCO","LEONCIO PRADO","RUPA RUPA","TINGO MARIA - LEONCIO PRADO",0,""],["HUANUCO","LEONCIO PRADO","RUPA RUPA","TINGO MARIA CO BUENOS AIRES",0,""],["ICA","CHINCHA","CHINCHA ALTA","CALLE LOS ANGELES",1,""],["ICA","CHINCHA","CHINCHA ALTA","PROLONG LUIS MASSARO",1,""],["ICA","CHINCHA","PUEBLO NUEVO","CHINCHA PUEBLO NUEVO",1,""],["ICA","CHINCHA","SUNAMPE","SUNAMPE CO",0,""],["ICA","ICA","ICA","ICA SAN JOAQUIN",1,""],["ICA","ICA","ICA","ICA URB. MANZANILLA",1,""],["ICA","ICA","LA TINGUIÑA","LA TINGUINA",1,""],["ICA","ICA","PARCONA","PARCONA",1,""],["ICA","ICA","SALAS","SALAS ICA",1,""],["ICA","ICA","SANTIAGO","ICA SANTIAGO",1,""],["ICA","ICA","SUBTANJALLA","ICA SUBTANJALLA CO",1,""],["ICA","NAZCA","MARCONA","SAN JUAN DE MARCONA",1,""],["ICA","NAZCA","NAZCA","AV CIRCUNVALACION NAZCA",1,""],["ICA","NAZCA","VISTA ALEGRE","VISTA ALEGRE CO",1,""],["ICA","PISCO","PISCO","AV ABRAHAM VALDELOMAR CO",1,""],["ICA","PISCO","PISCO","LA VILLA CRUCE PISCO",1,""],["ICA","PISCO","SAN CLEMENTE","SAN CLEMENTE",1,""],["JUNIN","CHANCHAMAYO","BAJO PICHANAQUI","PICHANAKI",1,""],["JUNIN","CHANCHAMAYO","LA MERCED","LA MERCED",1,""],["JUNIN","CHANCHAMAYO","PERENE","PERENE",1,""],["JUNIN","CHANCHAMAYO","SAN RAMON","SAN RAMON",1,""],["JUNIN","CHUPACA","CHUPACA","CHUPACA",1,""],["JUNIN","CONCEPCION","CONCEPCION","CONCEPCION",1,""],["JUNIN","HUANCAYO","CHILCA","CHILCA CO LEONCIO PRADO",1,""],["JUNIN","HUANCAYO","CHILCA","CHILCA HUANCAYO",1,""],["JUNIN","HUANCAYO","EL TAMBO","AV CIRCUNVALACION CRUCE CON MARIATEGUI",0,""],["JUNIN","HUANCAYO","EL TAMBO","AV MARISCAL CASTILLA PARQ INDUSTRIAL",0,""],["JUNIN","HUANCAYO","EL TAMBO","CIUDAD UNIVERSITARIA",1,""],["JUNIN","HUANCAYO","EL TAMBO","PIO PATA",1,""],["JUNIN","HUANCAYO","HUANCAYO","HUANCAYO JR. ICA",1,""],["JUNIN","HUANCAYO","HUANCAYO","SAN CARLOS HUANCAYO",1,""],["JUNIN","HUANCAYO","HUANCAYO","TERMINAL LOS ANDES",1,""],["JUNIN","HUANCAYO","PILCOMAYO","PILCOMAYO",1,""],["JUNIN","HUANCAYO","SAN AGUSTIN","SAN AGUSTIN DE CAJAS",1,""],["JUNIN","HUANCAYO","SAPALLANGA","SAPALLANGA",0,""],["JUNIN","JAUJA","JAUJA","JAUJA",1,""],["JUNIN","JAUJA","JAUJA","TERMINAL JAUJA",1,""],["JUNIN","SATIPO","MAZAMARI","MAZAMARI",1,""],["JUNIN","SATIPO","PANGOA","PANGOA",1,""],["JUNIN","SATIPO","SATIPO","SATIPO",1,""],["JUNIN","TARMA","TARMA","TARMA",1,""],["JUNIN","YAULI","LA OROYA","LA OROYA",1,""],["LA LIBERTAD","ASCOPE","CASA GRANDE","CASA GRANDE",1,""],["LA LIBERTAD","ASCOPE","PAIJAN","PAIJAN",1,""],["LA LIBERTAD","CHEPEN","CHEPEN","CHEPEN",1,""],["LA LIBERTAD","CHEPEN","PACANGA","PACANGUILLA",1,""],["LA LIBERTAD","OTUZCO","OTUZCO","OTUZCO",1,""],["LA LIBERTAD","PACASMAYO","GUADALUPE","CIUDAD DE DIOS",1,""],["LA LIBERTAD","PACASMAYO","GUADALUPE","GUADALUPE LA LIBERTAD",1,""],["LA LIBERTAD","PACASMAYO","PACASMAYO","PACASMAYO CENTRO",1,""],["LA LIBERTAD","PACASMAYO","PACASMAYO","PACASMAYO LAS PALMERAS",0,""],["LA LIBERTAD","PACASMAYO","PACASMAYO","PACASMAYO LAS PALMERAS - AEREC",1,""],["LA LIBERTAD","PACASMAYO","SAN PEDRO DE LLOC","SAN PEDRO DE LLOC",0,""],["LA LIBERTAD","SANCHEZ CARRION","HUAMACHUCO","HUAMACHUCO",1,""],["LA LIBERTAD","TRUJILLO","EL PORVENIR","ALTO TRUJILLO",1,""],["LA LIBERTAD","TRUJILLO","EL PORVENIR","AV HERMANOS ANGULO",1,""],["LA LIBERTAD","TRUJILLO","EL PORVENIR","AV. 12 DE NOVIEMBRE",0,""],["LA LIBERTAD","TRUJILLO","EL PORVENIR","AV. LAS MAGNOLIAS",1,""],["LA LIBERTAD","TRUJILLO","EL PORVENIR","JR. CAHUIDE",1,""],["LA LIBERTAD","TRUJILLO","HUANCHACO","EL MILAGRO",1,""],["LA LIBERTAD","TRUJILLO","HUANCHACO","OVALO HUANCHACO CO",1,""],["LA LIBERTAD","TRUJILLO","LA ESPERANZA","AV TAHUANTINSUYO",1,""],["LA LIBERTAD","TRUJILLO","LA ESPERANZA","WICHANZAO",1,""],["LA LIBERTAD","TRUJILLO","MOCHE","MOCHE",1,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","ATAHUALPA",1,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","AV HNOS UCEDA - AMERICA NORTE",0,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","CALLE LIVERPOOL",1,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","CALLE SANTA CRUZ - AMERICA SUR",0,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","OVALO PAPAL",1,""],["LA LIBERTAD","TRUJILLO","TRUJILLO","TRUJILLO LA PERLA",1,""],["LA LIBERTAD","TRUJILLO","VICTOR LARCO HERRERA","AV LARCO",1,""],["LA LIBERTAD","VIRU","CHAO","CHAO",1,""],["LA LIBERTAD","VIRU","VIRU","PUENTE VIRU",1,""],["LA LIBERTAD","VIRU","VIRU","VIRU CENTRO",1,""],["LAMBAYEQUE","CHICLAYO","CHICLAYO","AV LAS AMERICAS",1,""],["LAMBAYEQUE","CHICLAYO","CHICLAYO","CALLE TACNA",1,""],["LAMBAYEQUE","CHICLAYO","CHICLAYO","MIRAFLORES CHICLAYO",1,""],["LAMBAYEQUE","CHICLAYO","CHONGOYAPE","CHONGOYAPE",1,""],["LAMBAYEQUE","CHICLAYO","JOSE LEONARDO ORTIZ","AV BALTA CDRA. 36",0,""],["LAMBAYEQUE","CHICLAYO","JOSE LEONARDO ORTIZ","CALLE TAHUANTINSUYO",0,""],["LAMBAYEQUE","CHICLAYO","LA VICTORIA","AV VICTOR R. HAYA CO",1,""],["LAMBAYEQUE","CHICLAYO","MONSEFU","MONSEFU",1,""],["LAMBAYEQUE","CHICLAYO","PATAPO","PATAPO",1,""],["LAMBAYEQUE","CHICLAYO","PIMENTEL","PIMENTEL",1,""],["LAMBAYEQUE","CHICLAYO","POMALCA","POMALCA",1,""],["LAMBAYEQUE","CHICLAYO","REQUE","REQUE",1,""],["LAMBAYEQUE","CHICLAYO","TUMAN","TUMAN",1,""],["LAMBAYEQUE","FERREÑAFE","FERREÑAFE","FERRENAFE",1,""],["LAMBAYEQUE","LAMBAYEQUE","JAYANCA","JAYANCA",1,""],["LAMBAYEQUE","LAMBAYEQUE","LAMBAYEQUE","LAMBAYEQUE CENTRO",1,""],["LAMBAYEQUE","LAMBAYEQUE","LAMBAYEQUE","LAMBAYEQUE PANAMERICANA",0,""],["LAMBAYEQUE","LAMBAYEQUE","MORROPE","MORROPE",1,""],["LAMBAYEQUE","LAMBAYEQUE","MOTUPE","MOTUPE",1,""],["LAMBAYEQUE","LAMBAYEQUE","OLMOS","OLMOS",1,""],["LAMBAYEQUE","LAMBAYEQUE","TUCUME","TUCUME",1,""],["LIMA","BARRANCA","BARRANCA","BARRANCA",1,""],["LIMA","BARRANCA","PARAMONGA","PARAMONGA",1,""],["LIMA","BARRANCA","SUPE","SUPE",1,""],["LIMA","CAÑETE","CHILCA","ANT PANAM SUR CDRA 11",1,""],["LIMA","CAÑETE","IMPERIAL","CANETE IMPERIAL",1,""],["LIMA","CAÑETE","MALA","MALA",1,""],["LIMA","CAÑETE","NUEVO IMPERIAL","NUEVO IMPERIAL CO",1,""],["LIMA","CAÑETE","SAN VICENTE DE CAÑETE","CANETE SAN VICENTE",1,""],["LIMA","HUARAL","CHANCAY","CHANCAY",1,""],["LIMA","HUARAL","HUARAL","HUARAL",1,""],["LIMA","HUAROCHIRI","SAN ANTONIO","JICAMARCA",1,""],["LIMA","HUAURA","HUACHO","HUACHO AV INDACOCHEA",1,""],["LIMA","HUAURA","HUACHO","SALAVERRY HUACHO CO",1,""],["LIMA","HUAURA","HUAURA","HUAURA",1,""],["LIMA","HUAURA","SAYAN","SAYAN",1,""],["LIMA","LIMA","ANCON","ANCON",1,""],["LIMA","LIMA","ATE-VITARTE","AV EL SOL",1,""],["LIMA","LIMA","ATE-VITARTE","AV ESPERANZA",1,""],["LIMA","LIMA","ATE-VITARTE","AV MARCO PUENTE",1,""],["LIMA","LIMA","ATE-VITARTE","HUAYCAN AV HORACIO ZEVALLOS",1,""],["LIMA","LIMA","ATE-VITARTE","HUAYCAN AV JOSE C MARIATEGUI",1,""],["LIMA","LIMA","ATE-VITARTE","HUAYCAN EL DESCANSO",1,""],["LIMA","LIMA","ATE-VITARTE","HUAYCAN ENTRADA",1,""],["LIMA","LIMA","ATE-VITARTE","LOS SAUCES",1,""],["LIMA","LIMA","ATE-VITARTE","PUENTE SANTA ANITA",1,""],["LIMA","LIMA","ATE-VITARTE","SANTA CLARA",1,""],["LIMA","LIMA","ATE-VITARTE","URB SANTA ELVIRA",1,""],["LIMA","LIMA","BREÑA","AV VENEZUELA",1,""],["LIMA","LIMA","BREÑA","JR. HUARAZ - BRENA",1,""],["LIMA","LIMA","CARABAYLLO","AV JOSE SACO ROJAS",1,""],["LIMA","LIMA","CARABAYLLO","AV TUPAC AMARU KM. 19",1,""],["LIMA","LIMA","CARABAYLLO","AV. TUPAC AMARU KM. 23.5",1,""],["LIMA","LIMA","CARABAYLLO","CARABAYLLO ESTABLO",1,""],["LIMA","LIMA","CARABAYLLO","EL PROGRESO KM 22",1,""],["LIMA","LIMA","CARABAYLLO","SANTO DOMINGO",1,""],["LIMA","LIMA","CARABAYLLO","TUNGASUCA",1,""],["LIMA","LIMA","CERCADO LIMA","AV NICOLAS DUEWAS CDRA",0,""],["LIMA","LIMA","CERCADO LIMA","LIMA AV TINGO MARIA",1,""],["LIMA","LIMA","CERCADO LIMA","MALVINAS - JR. GARCIA VILLON",1,""],["LIMA","LIMA","CERCADO LIMA","MALVINAS - JR. RICARDO TRENEMAN",1,""],["LIMA","LIMA","CHORRILLOS","CHORRILLOS CO",1,""],["LIMA","LIMA","CHORRILLOS","CHORRILLOS LOS FAISANES",1,""],["LIMA","LIMA","CHORRILLOS","LAS DELICIAS DE VILLA",1,""],["LIMA","LIMA","CHORRILLOS","MEGAPLAZA CHORRILLOS",1,""],["LIMA","LIMA","CIENEGUILLA","CIENEGUILLA KM. 14.5",1,""],["LIMA","LIMA","COMAS","AV UNIV. RETABLO",1,""],["LIMA","LIMA","COMAS","AV UNIV. RETABLO CC",0,""],["LIMA","LIMA","COMAS","AV. TRAPICHE",1,""],["LIMA","LIMA","COMAS","AV. UNIV. PARQUE SINCHI ROCA",1,""],["LIMA","LIMA","COMAS","AÑO NUEVO",1,""],["LIMA","LIMA","COMAS","URB. REPARTICION",1,""],["LIMA","LIMA","EL AGUSTINO","JIRON ANCASH",1,""],["LIMA","LIMA","EL AGUSTINO","PUENTE NUEVO",1,""],["LIMA","LIMA","INDEPENDENCIA","CALLE A CON AV INDUSTRIAL",1,""],["LIMA","LIMA","INDEPENDENCIA","LA CINCUENTA",1,""],["LIMA","LIMA","INDEPENDENCIA","MEGAPLAZA INDEPENDENCIA",1,""],["LIMA","LIMA","INDEPENDENCIA","PLAZA NORTE ENTREGAS",1,""],["LIMA","LIMA","JESUS MARIA","JESUS MARIA",1,""],["LIMA","LIMA","JESUS MARIA","REAL PLAZA SALAVERRY",1,""],["LIMA","LIMA","LA MOLINA","AV ALAMEDA DEL CORREGIDOR",1,""],["LIMA","LIMA","LA MOLINA","AV FLORA TRISTAN",1,""],["LIMA","LIMA","LA MOLINA","AV LA FONTANA",1,""],["LIMA","LIMA","LA MOLINA","AV. LA MOLINA CDRA. 35",1,""],["LIMA","LIMA","LA MOLINA","LOS FRESNOS",1,""],["LIMA","LIMA","LA MOLINA","PARQUE LA MOLINA",1,""],["LIMA","LIMA","LA VICTORIA","AV MEXICO CO",1,""],["LIMA","LIMA","LA VICTORIA","AV. CANADA",1,""],["LIMA","LIMA","LA VICTORIA","JR. RAYMONDI",1,""],["LIMA","LIMA","LINCE","AV JOSE LEAL CDRA",1,""],["LIMA","LIMA","LINCE","JR CASANOVA CON PETIT THOUARS",1,""],["LIMA","LIMA","LOS OLIVOS","AV HUANDOY CON AV CENTRAL",1,""],["LIMA","LIMA","LOS OLIVOS","AV HUANDOY CON MARANON",1,""],["LIMA","LIMA","LOS OLIVOS","AV. ANGELICA GAMARRA",1,""],["LIMA","LIMA","LOS OLIVOS","AV. CARLOS IZAGUIRRE CDRA. 14",1,""],["LIMA","LIMA","LOS OLIVOS","AV. DOS DE OCTUBRE",1,""],["LIMA","LIMA","LOS OLIVOS","AV. LAS PALMERAS",1,""],["LIMA","LIMA","LOS OLIVOS","AV. LOS PLATINOS",1,""],["LIMA","LIMA","LOS OLIVOS","PRO",1,""],["LIMA","LIMA","LOS OLIVOS","SEGUNDA DE PRO",0,""],["LIMA","LIMA","LURIGANCHO","CHOSICA",1,""],["LIMA","LIMA","LURIGANCHO","SANTA MARIA DE HUACHIPA",1,""],["LIMA","LIMA","LURIN","NUEVO LURIN",1,""],["LIMA","LIMA","LURIN","PUENTE LURIN",1,""],["LIMA","LIMA","MAGDALENA DEL MAR","MAGDALENA DEL MAR",1,""],["LIMA","LIMA","MIRAFLORES","LARCOMAR",1,""],["LIMA","LIMA","PACHACAMAC","AV MANUEL VALLE",1,""],["LIMA","LIMA","PACHACAMAC","EL RETAMAL",0,""],["LIMA","LIMA","PACHACAMAC","LA CURVA DE MANCHAY",1,""],["LIMA","LIMA","PACHACAMAC","MANCHAY TRES MARIAS",0,""],["LIMA","LIMA","PUEBLO LIBRE","AV BOLIVAR",1,""],["LIMA","LIMA","PUEBLO LIBRE","AV. LA MARINA",1,""],["LIMA","LIMA","PUENTE PIEDRA","AV BUENOS AIRES",1,""],["LIMA","LIMA","PUENTE PIEDRA","AV. SAN LORENZO",1,""],["LIMA","LIMA","PUENTE PIEDRA","OVALO PUENTE PIEDRA",1,""],["LIMA","LIMA","PUENTE PIEDRA","PUENTE ARICA",1,""],["LIMA","LIMA","PUENTE PIEDRA","ZAPALLAL",1,""],["LIMA","LIMA","PUNTA HERMOSA","PUNTA HERMOSA",0,""],["LIMA","LIMA","RIMAC","RIMAC AV. AMANCAES",1,""],["LIMA","LIMA","RIMAC","RIMAC GUARDIA REPUBLICANA CDRA",1,""],["LIMA","LIMA","SAN BORJA","AV. ANGAMOS",1,""],["LIMA","LIMA","SAN BORJA","AVIACION 2819",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV CENTRAL SJL",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV CIRCUNVALACION SJL",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV MALECON CHECA CDRA",0,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV SANTA ROSA URB LOS ALAMOS",0,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV. 13 DE ENERO",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV. DEL MERCADO",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","AV. SANTA ROSA CRUCE AV. EL SOL",0,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","BAYOVAR",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","CAMPOY",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","CANTO GRANDE",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","CRUZ DE MOTUPE",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","JR CHINCHAYSUYO CDRA",0,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","JR CHINCHAYSUYO CORA",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","LOS PINOS",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","SJL - AV. PROCERES",1,""],["LIMA","LIMA","SAN JUAN DE LURIGANCHO","SJL - LAS FLORES",1,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","ATOCONGO",1,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","AV LOS PRECURSORES",0,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","AV MIGUEL GRAU PAMPLONA ALTA",0,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","AV SAN JUAN PAMPLONA ALTA",0,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","AV. CANEVARO",1,""],["LIMA","LIMA","SAN JUAN DE MIRAFLORES","MARIA AUXILIADORA",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV CENTRAL SMP",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV JOSE GRANDA CDRA 38",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV JOSE GRANDA CDRA. 25",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV UNIVERSITARIA CON IZAGUIRRE",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. CANTA CALLAO CON ALISOS",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. CANTA CALLAO CON IZAGUIRRE",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. CARLOS IZAGUIRRE CUADRA 23",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. DOMINICOS CDRA 14",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. GERARDO UNGER CDRA 64",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. GERARDO UNGER CDRA 64 - AEREC",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. GERARDO UNGER CDRA 64 - AERI",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. LIMA CDRA 38",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. PERU 15",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. UNIVERSITARIA CDRA. 16",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","AV. UNIVERSITARIA CDRA. 16 - AEREC",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","FIORI",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","GERMAN AGUIRRE",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","SMP - AV. PROCERES",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","SMP AV BERTELLO",1,""],["LIMA","LIMA","SAN MARTIN DE PORRES","SMP AV PACASMAYO",0,""],["LIMA","LIMA","SAN MARTIN DE PORRES","SMP AV PACASMAYO. ‘",0,""],["LIMA","LIMA","SANTA ANITA","AV SANTA ROSA - STA ANITA",1,""],["LIMA","LIMA","SANTA ANITA","AV. HUAROCHIRI",1,""],["LIMA","LIMA","SANTA ANITA","URB UNIVERSAL",1,""],["LIMA","LIMA","SANTA ROSA","SANTA ROSA",1,""],["LIMA","LIMA","SANTIAGO DE SURCO","AV TOMAS MARSANO - LA BOLICHERA",0,""],["LIMA","LIMA","SANTIAGO DE SURCO","HIGUERETA",1,""],["LIMA","LIMA","SANTIAGO DE SURCO","SURCO MATEO PUMACAHUA",1,""],["LIMA","LIMA","SURQUILLO","AV. PRINCIPAL",1,""],["LIMA","LIMA","SURQUILLO","REP. DE PANAMA",1,""],["LIMA","LIMA","VILLA EL SALVADOR","01 DE MAYO",1,""],["LIMA","LIMA","VILLA EL SALVADOR","AV. CESAR VALLEJO",1,""],["LIMA","LIMA","VILLA EL SALVADOR","AV. PASTOR SEVILLA",1,""],["LIMA","LIMA","VILLA EL SALVADOR","OVALO MARIATEGUI",1,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","AV. LIMA - VMT",1,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","AV. VILLA MARIA",1,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","LA TABLADA ZONA NUEVA",0,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","LAS CONCHITAS",1,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","NUEVA ESPERANZA VMT",1,""],["LIMA","LIMA","VILLA MARIA DEL TRIUNFO","PESQUERO",1,""],["LIMA","OYON","CHURIN","CHURIN",1,""],["LORETO","ALTO AMAZONAS","YURIMAGUAS","YURIMAGUAS",1,""],["LORETO","MAYNAS","IQUITOS","IQUITOS AV TUPAC AMARU",1,""],["LORETO","MAYNAS","IQUITOS","IQUITOS CO JR. BOLOGNESI",1,""],["LORETO","MAYNAS","IQUITOS","IQUITOS JR PABLO ROSSEL",1,""],["LORETO","MAYNAS","IQUITOS SAN JUAN BAUTISTA","AV JOSE A. QUINONES",0,""],["LORETO","MAYNAS","IQUITOS SAN JUAN BAUTISTA","AV PARTICIPACION PARCELA",0,""],["LORETO","MAYNAS","IQUITOS SAN JUAN BAUTISTA","CTRA IQUITOS NAUTA",0,""],["LORETO","MAYNAS","PUNCHANA","PUNCHANA",1,""],["MADRE DE DIOS","TAHUAMANU","IBERIA","IBERIA",1,""],["MADRE DE DIOS","TAMBOPATA","INAMBARI","MAZUKO",1,""],["MADRE DE DIOS","TAMBOPATA","LAS PIEDRAS","EL TRIUNFO",1,""],["MADRE DE DIOS","TAMBOPATA","TAMBOPATA","AV 15 DE AGOSTO",1,""],["MADRE DE DIOS","TAMBOPATA","TAMBOPATA","TAMBOPATA AV CIRCUNVALACION",0,""],["MADRE DE DIOS","TAMBOPATA","TAMBOPATA","TAMBOPATA AV UCAYALI CO",0,""],["MOQUEGUA","ILO","ILO","ILO CO PAMPA INALAMBRICA",1,""],["MOQUEGUA","ILO","ILO","ILO PUERTO",1,""],["MOQUEGUA","ILO","PACOCHA","ILO PACOCHA",1,""],["MOQUEGUA","MARISCAL NIETO","MOQUEGUA","CALLE LIMA",1,""],["MOQUEGUA","MARISCAL NIETO","MOQUEGUA","CHEN CHEN",1,""],["MOQUEGUA","MARISCAL NIETO","MOQUEGUA","QUEBRADA LAS LECHUZAS CO",0,""],["MOQUEGUA","MARISCAL NIETO","MOQUEGUA","SAN ANTONIO",0,""],["PASCO","OXAPAMPA","OXAPAMPA","OXAPAMPA",1,""],["PASCO","OXAPAMPA","VILLA RICA","VILLA RICA",1,""],["PASCO","PASCO","CHAUPIMARCA","CERRO DE PASCO",1,""],["PASCO","PASCO","HUAYLLAY","HUAYLLAY",1,""],["PIURA","AYABACA","AYABACA","AYABACA",1,""],["PIURA","AYABACA","PAIMAS","PAIMAS",1,""],["PIURA","HUANCABAMBA","HUANCABAMBA","HUANCABAMBA",1,""],["PIURA","MORROPON","CHULUCANAS","CHULUCANAS",1,""],["PIURA","MORROPON","MORROPON","MORROPON",1,""],["PIURA","PAITA","PAITA","PAITA",1,""],["PIURA","PIURA","26 DE OCTUBRE","AAHH SANTA ROSA PIURA",1,""],["PIURA","PIURA","26 DE OCTUBRE","AV. GULLMAN",1,""],["PIURA","PIURA","26 DE OCTUBRE","CALLE EMAUS",1,""],["PIURA","PIURA","26 DE OCTUBRE","PARQUE INDUSTRIAL CO PIURA FUTURA",0,""],["PIURA","PIURA","CASTILLA","AV TACNA",1,""],["PIURA","PIURA","CASTILLA","TACALA",1,""],["PIURA","PIURA","CATACAOS","CATACAOS",1,""],["PIURA","PIURA","LA UNION","LA UNION",1,""],["PIURA","PIURA","LAS LOMAS","LAS LOMAS",1,""],["PIURA","PIURA","PIURA","AV RAUL MATA LA CRUZ- DOS GRIFOS",0,""],["PIURA","PIURA","PIURA","AV. GRAU",1,""],["PIURA","PIURA","PIURA","AV. LUIS EGUIGUREN",1,""],["PIURA","PIURA","TAMBO GRANDE","TAMBO GRANDE",1,""],["PIURA","SECHURA","SECHURA","SECHURA",1,""],["PIURA","SULLANA","BELLAVISTA","BELLAVISTA SULLANA",1,""],["PIURA","SULLANA","IGNACIO ESCUDERO","IGNACIO ESCUDERO",1,""],["PIURA","SULLANA","SULLANA","SULLANA CO ZONA INDUSTRIAL",1,""],["PIURA","SULLANA","SULLANA","SULLANA SANTA ROSA",1,""],["PIURA","TALARA","EL ALTO","EL ALTO",0,""],["PIURA","TALARA","ELALTO","EL ALTO",1,""],["PIURA","TALARA","LOS ORGANOS","LOS ORGANOS",1,""],["PIURA","TALARA","MANCORA","MANCORA",1,""],["PIURA","TALARA","PARIÑAS","TALARA ALTA 9 DE OCTUBRE",1,""],["PIURA","TALARA","PARIÑAS","TALARA BAJA PARQUE 22",1,""],["PIURA","TALARA","PARIÑAS","TALARA CO ASOC CALIFORNIA",1,""],["PUNO","AZANGARO","AZANGARO","AZANGARO",1,""],["PUNO","CHUCUITO","DESAGUADERO","DESAGUADERO",1,""],["PUNO","EL COLLAO","ILAVE","ILAVE",1,""],["PUNO","MELGAR","AYAVIRI","AYAVIRI",1,""],["PUNO","PUNO","PUNO","ALTO PUNO",1,""],["PUNO","PUNO","PUNO","AV 4 DE NOVIEMBRE CO",1,""],["PUNO","PUNO","PUNO","AV COSTANERA",1,""],["PUNO","PUNO","PUNO","SALCEDO",1,""],["PUNO","SAN ROMAN","JULIACA","AV HEROES DEL PACIFICO CO",1,""],["PUNO","SAN ROMAN","JULIACA","AV INDEPENDENCIA",1,""],["PUNO","SAN ROMAN","JULIACA","AV. HUANCANE CDRA",1,""],["PUNO","SAN ROMAN","JULIACA","AV. LAMPA",1,""],["PUNO","SAN ROMAN","JULIACA","AV. MODESTO BORDA",1,""],["PUNO","SAN ROMAN","JULIACA","JR AGUSTIN GAMARRA",1,""],["PUNO","SAN ROMAN","JULIACA","JR. MAMA OCLLO",1,""],["PUNO","SAN ROMAN","JULIACA","LAS MERCEDES",1,""],["SAN MARTIN","BELLAVISTA","BELLAVISTA","SAN MARTIN BELLAVISTA",1,""],["SAN MARTIN","EL DORADO","SAN JOSE DE SISA","SAN JOSE DE SISA",1,""],["SAN MARTIN","HUALLAGA","SAPOSOA","SAPOSOA",0,""],["SAN MARTIN","LAMAS","LAMAS","LAMAS",1,""],["SAN MARTIN","MARISCAL CACERES","JUANJUI","JUANJUI CENTRO",1,""],["SAN MARTIN","MARISCAL CACERES","JUANJUI","JUANJUI FERNANDO BELAUNDE",0,""],["SAN MARTIN","MOYOBAMBA","MOYOBAMBA","MOYOBAMBA CENTRO",1,""],["SAN MARTIN","MOYOBAMBA","MOYOBAMBA","MOYOBAMBA CO",1,""],["SAN MARTIN","MOYOBAMBA","SORITOR","SORITOR",1,""],["SAN MARTIN","PICOTA","PICOTA","PICOTA",1,""],["SAN MARTIN","RIOJA","ELIAS SOPLIN VARGAS","SEGUNDA JERUSALEN",1,""],["SAN MARTIN","RIOJA","NUEVA CAJAMARCA","NUEVA CAJAMARCA",1,""],["SAN MARTIN","RIOJA","PARDO MIGUEL","PARDO MIGUEL NARANJOS",1,""],["SAN MARTIN","RIOJA","RIOJA","RIOJA",1,""],["SAN MARTIN","SAN MARTIN","LA BANDA DE SHILCAYO","TARAPOTO LA BANDA",0,""],["SAN MARTIN","SAN MARTIN","MORALES","TARAPOTO JR. SARGENTO LOREZ",0,""],["SAN MARTIN","SAN MARTIN","TARAPOTO","JR LEONCIO PRADO",1,""],["SAN MARTIN","SAN MARTIN","TARAPOTO","JR. RAMON CASTILLA",1,""],["SAN MARTIN","SAN MARTIN","TARAPOTO","JR. TAHUANTINSUYO",1,""],["SAN MARTIN","SAN MARTIN","TARAPOTO","TARAPOTO CO JR ALFONSO UGARTE",0,""],["SAN MARTIN","TOCACHE","TOCACHE","AV FERNANDO BELAUNDE",1,""],["SAN MARTIN","TOCACHE","TOCACHE","JR FREDY ALIAGA CO",1,""],["SAN MARTIN","TOCACHE","UCHIZA","UCHIZA",1,""],["TACNA","TACNA","CIUDAD NUEVA","TACNA CIUDAD NUEVA",1,""],["TACNA","TACNA","CORONEL GREGORIO ALBARRACIN LANCHIPA","AV. MUNICIPE",0,""],["TACNA","TACNA","CORONEL GREGORIO ALBARRACIN LANCHIPA","VILLA SAN FR",0,""],["TACNA","TACNA","CORONEL GREGORIO ALBARRACIN LANCHIPA","VINANIS",0,""],["TACNA","TACNA","TACNA","AV EJERCITO",1,""],["TACNA","TACNA","TACNA","AV VIGIL",1,""],["TACNA","TACNA","TACNA","AV. ARIAS ARAGUEZ",1,""],["TACNA","TACNA","TACNA","POCOLLAY",1,""],["TACNA","TACNA","TACNA","TACNA CO AV. JORGE BASADRE",0,""],["TUMBES","TUMBES","CORRALES","CORRALES",0,""],["TUMBES","TUMBES","TUMBES","PAMPA GRANDE TUMBES",0,""],["TUMBES","TUMBES","TUMBES","TUMBES - AV ARICA",0,""],["TUMBES","TUMBES","TUMBES","TUMBES - AV ARICA CG",0,""],["TUMBES","TUMBES","TUMBES","TUMBES CO - PANAMERICANA NORTE KM 2360",0,""],["TUMBES","TUMBES","TUMBES","TUMBES PUYANGO",0,""],["TUMBES","ZARUMILLA","AGUAS VERDES","AGUAS VERDES",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA CALLERIA","CALLERIA AV SAENZ PEÑA",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA CALLERIA","CALLERIA JR JOSE =",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA CALLERIA","CALLERIA JR JOSE GALVEZ",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA MANANTAY","MANANTAY AV AGUAYT",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA MANANTAY","MANANTAY AV TUPAC",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA YARINACOCHA","PUCALLPA CO FEDE",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA YARINACOCHA","YARINACOCHA AV",0,""],["UCAYALI","CORONEL PORTILLO","PUCALLPA YARINACOCHA","YARINACOCHA CEN",0,""],["UCAYALI","PADRE ABAD","AGUAYTIA","AGUAYTIA",1,""]];

// ============================================================================
// ESTADO DE LA APLICACIÓN
// ============================================================================
let CATALOGO_SHALOM = [];
let intentosVerificacion = 0;
let claveUltimoIntento = '';
let clienteVerificadoEnExcel = false;
let nombreOficialDetectado = '';
let datosVerificados = null;
let modoEdicionPaso1 = false;
let usarDireccionGuardada = false;
let paso2Inicializado = false;
let datosPersonalesEditadosEnSesion = false;
let wspTiendaBackend = '';

let modalidadActual = 'Shalom';
let agenciaSeleccionadaObj = null;
let gpsLinkCapturado = '';
let fechaHoyPeruStr = '';
let enviando = false;

// ============================================================================
// UTILIDADES
// ============================================================================
function escHTML(str) {
  return String(str === undefined || str === null ? '' : str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function limpiarPrefijoEmpresaLocal(str) {
  return String(str || '')
    .trim()
    .replace(/^(Shalom|Olva\s*Courier|Olva|Delivery\s*Hu[aá]nuco|Delivery|Domicilio)\s*:\s*/i, '')
    .trim();
}

function limpiarCelularWeb(val) {
  let s = String(val || '')
    .trim()
    .replace(/^\(?\s*(?:\+|00)?\s*51\s*\)?[\s\-]*/, '')
    .replace(/\D/g, '');
  if (s.length >= 11 && s.startsWith('519')) s = s.slice(2);
  return s.slice(0, 9);
}

function limpiarDniWeb(val) {
  return String(val || '').replace(/\D/g, '').slice(0, 8);
}

function esModoCE() {
  const chk = document.getElementById('chkEsCE');
  return Boolean(chk && chk.checked);
}

function detectarSiEsCE(docStr) {
  const clean = String(docStr || '').replace(/\D/g, '');
  return clean.length === 9;
}

function limpiarDocumentoWeb(val, esCE) {
  const maxLen = esCE ? 9 : 8;
  return String(val || '').replace(/\D/g, '').slice(0, maxLen);
}

function esDocumentoValido(val, esCE) {
  if (esCE) return /^\d{9}$/.test(val);
  return /^\d{8}$/.test(val);
}

function actualizarModoDocumentoUI(esCE) {
  const chk = document.getElementById('chkEsCE');
  const lbl = document.getElementById('lblDocTexto');
  const inp = document.getElementById('dni');
  if (chk) chk.checked = Boolean(esCE);
  if (lbl) lbl.textContent = esCE ? 'Carnet de Extranjería (CE)' : 'DNI';
  if (inp) {
    inp.placeholder = esCE ? 'Número de Carnet de Extranjería' : 'Número de DNI';
    inp.type = 'tel';
    inp.inputMode = 'numeric';
    inp.setAttribute('pattern', '[0-9]*');
    inp.setAttribute('maxlength', esCE ? '9' : '8');
    inp.value = limpiarDocumentoWeb(inp.value, esCE);
  }
}

function esNombreRecojoValido(nom) {
  const s = String(nom || '').trim().replace(/\s+/g, ' ');
  if (!s || s.includes('@') || /^cel:\s*9\d{8}$/i.test(s)) return false;
  const palabras = s.split(' ').filter(Boolean);
  return palabras.length >= 2 && s.length >= 3;
}

function normalizarTexto(s) {
  return String(s || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');
}

function obtenerAhoraPeru(fechaRef) {
  const ahora = fechaRef !== undefined ? new Date(fechaRef) : new Date();
  try {
    const partes = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Lima',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hourCycle: 'h23'
    }).formatToParts(ahora);

    const map = {};
    for (const p of partes) {
      if (p.type !== 'literal') map[p.type] = Number(p.value);
    }
    const hora = map.hour === 24 ? 0 : map.hour;
    return {
      year: map.year,
      month: map.month,
      day: map.day,
      hour: hora,
      minute: map.minute,
      fechaBaseUTC: new Date(Date.UTC(map.year, map.month - 1, map.day, 12, 0, 0))
    };
  } catch (e) {
    const limaMs = ahora.getTime() - 5 * 60 * 60 * 1000;
    const d = new Date(limaMs);
    return {
      year: d.getUTCFullYear(),
      month: d.getUTCMonth() + 1,
      day: d.getUTCDate(),
      hour: d.getUTCHours(),
      minute: d.getUTCMinutes(),
      fechaBaseUTC: new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate(), 12, 0, 0))
    };
  }
}

function formatearFechaCortaUTC(d) {
  const dd = ('0' + d.getUTCDate()).slice(-2);
  const mm = ('0' + (d.getUTCMonth() + 1)).slice(-2);
  return `${dd}/${mm}/${d.getUTCFullYear()}`;
}

function detectarModalidadDesdeEmpresa(empStr) {
  const low = String(empStr || '').toLowerCase();
  if (
    low.indexOf('huánuco') !== -1 ||
    low.indexOf('huanuco') !== -1 ||
    low.indexOf('domicilio') !== -1 ||
    low.indexOf('delivery') !== -1
  ) {
    return 'Delivery Huánuco';
  }
  if (low.indexOf('olva') !== -1) return 'Olva Courier';
  return 'Shalom';
}

function mostrarAlerta(texto, tipo) {
  const a = document.getElementById('alerta');
  a.className = 'alerta visible';
  if (tipo === 'error') {
    a.classList.add('alerta--error');
  } else if (tipo === 'warn') {
    a.classList.add('alerta--warn');
  } else {
    a.classList.add('alerta--success');
  }
  a.textContent = texto;
}

function mostrarAlertaPrimerRegistro() {
  const a = document.getElementById('alerta');
  a.className = 'alerta visible alerta--warn';
  a.innerHTML = '';
  a.appendChild(
    document.createTextNode(
      'Aún no tenemos tus datos guardados (es normal si es tu primer registro). Verifica que estén bien escritos y presiona '
    )
  );
  const b = document.createElement('strong');
  b.textContent = 'Continuar';
  a.appendChild(b);
  a.appendChild(document.createTextNode(' para seguir.'));
}

function mostrarAlertaConAcciones(texto, tipo, acciones) {
  const a = document.getElementById('alerta');
  a.className = 'alerta visible';
  if (tipo === 'error') {
    a.classList.add('alerta--error');
  } else if (tipo === 'warn') {
    a.classList.add('alerta--warn');
  } else {
    a.classList.add('alerta--success');
  }

  a.innerHTML = '';
  const msg = document.createElement('p');
  msg.className = 'alerta-msg';
  msg.textContent = texto;
  a.appendChild(msg);

  const wrap = document.createElement('div');
  wrap.className = 'alerta-actions';
  acciones.forEach(acc => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = acc.primario ? 'btn-alerta-pri' : 'btn-alerta-sec';
    btn.textContent = acc.texto;
    btn.addEventListener('click', acc.onClick);
    wrap.appendChild(btn);
  });
  a.appendChild(wrap);
}

function ocultarAlerta() {
  const a = document.getElementById('alerta');
  a.className = 'alerta';
  a.innerHTML = '';
}

// ============================================================================
// CATÁLOGO SHALOM (LOCAL + SINCRONIZACIÓN CON GOOGLE SHEETS)
// ============================================================================
function mapearListaCruda(arr) {
  return (arr || [])
    .map(r => ({
      dep: String(r[0] || '').trim().toUpperCase(),
      prov: String(r[1] || '').trim().toUpperCase(),
      dist: String(r[2] || '').trim().toUpperCase(),
      sede: String(r[3] || '').trim().toUpperCase(),
      aereoConf: Number(r[4]) === 1,
      dirEx: String(r[5] || '').trim()
    }))
    .filter(x => x.dep && x.sede);
}

function cargarCatalogoInicial() {
  try {
    const guardado = localStorage.getItem(CACHE_KEY_SHALOM);
    if (guardado) {
      const parsed = JSON.parse(guardado);
      if (Array.isArray(parsed) && parsed.length > 0) {
        CATALOGO_SHALOM = mapearListaCruda(parsed);
        return;
      }
    }
  } catch (e) {}
  CATALOGO_SHALOM = mapearListaCruda(ESPEJO_LOCAL_SHALOM);
}

async function sincronizarCatalogoEnSegundoPlano() {
  try {
    const resp = await fetch(`${URL_BACKEND}?accion=agencias`, { method: 'GET', redirect: 'follow' });
    const data = JSON.parse(await resp.text());
    if (data && data.exito && Array.isArray(data.agencias) && data.agencias.length > 0) {
      CATALOGO_SHALOM = mapearListaCruda(data.agencias);
      try {
        localStorage.setItem(CACHE_KEY_SHALOM, JSON.stringify(data.agencias));
      } catch (e) {}
      if (!document.getElementById('shlDep').value) {
        inicializarDepartamentosShalom();
      }
    }
  } catch (e) {}
}

// ============================================================================
// PASO 1: IDENTIFICACIÓN Y VERIFICACIÓN DE CLIENTA
// ============================================================================
function manejarEnterCampoBusqueda(e, campo) {
  if (e.key !== 'Enter') return;
  e.preventDefault();
  if (clienteVerificadoEnExcel) {
    verificarDatosPaso1();
  } else {
    buscarClientaPorDato(campo);
  }
}

async function buscarClientaPorDato(campo) {
  if (clienteVerificadoEnExcel) return;
  const esCE = esModoCE();
  const celInp = limpiarCelularWeb(document.getElementById('celular').value);
  const dniInp = limpiarDocumentoWeb(document.getElementById('dni').value, esCE);
  document.getElementById('celular').value = celInp;
  document.getElementById('dni').value = dniInp;

  if (campo === 'celular' && !/^9\d{8}$/.test(celInp)) {
    return mostrarAlerta('Ingresa un celular válido de 9 dígitos.', 'error');
  }
  if (campo === 'dni' && !esDocumentoValido(dniInp, esCE)) {
    return mostrarAlerta(
      esCE ? 'El Carnet de Extranjería debe tener 9 dígitos numéricos.' : 'Ingresa un DNI válido de 8 dígitos.',
      'error'
    );
  }

  const btnCel = document.getElementById('btnBuscarCel');
  const btnDni = document.getElementById('btnBuscarDni');
  const btnMain = document.getElementById('btnVerificar');
  btnCel.disabled = true;
  btnDni.disabled = true;
  btnMain.disabled = true;
  if (campo === 'celular') btnCel.innerText = 'Buscando...';
  else btnDni.innerText = 'Buscando...';
  ocultarAlerta();
  if (window.MdfTemas) window.MdfTemas.mostrarLoader('buscar');

  try {
    const qs = new URLSearchParams({
      accion: 'verificar',
      dni: campo === 'dni' ? dniInp : '',
      celular: campo === 'celular' ? celInp : '',
      nombreCompleto: ''
    }).toString();

    const resp = await fetch(`${URL_BACKEND}?${qs}`, { method: 'GET', redirect: 'follow' });
    const data = JSON.parse(await resp.text());

    btnCel.disabled = false;
    btnDni.disabled = false;
    btnMain.disabled = false;
    btnCel.innerText = 'Buscar';
    btnDni.innerText = 'Buscar';

    if (data && data.wspTienda) wspTiendaBackend = limpiarCelularWeb(data.wspTienda);

    if (data && data.encontrado) {
      aplicarDatosClienteEncontrado(data, celInp, dniInp, false);
    } else {
      clienteVerificadoEnExcel = false;
      datosVerificados = null;
      mostrarAlerta(
        'Aún no tenemos tus datos guardados (es normal si es tu primer registro). Completa tus datos y presiona Continuar.',
        'warn'
      );
    }
  } catch (err) {
    btnCel.disabled = false;
    btnDni.disabled = false;
    btnMain.disabled = false;
    btnCel.innerText = 'Buscar';
    btnDni.innerText = 'Buscar';
    mostrarAlerta('Sin conexión en este momento. Completa tus datos y continúa.', 'warn');
  } finally {
    if (window.MdfTemas) window.MdfTemas.ocultarLoader();
  }
}

function aplicarDatosClienteEncontrado(data, celIngresado, dniIngresado, preservarManuales) {
  clienteVerificadoEnExcel = true;
  nombreOficialDetectado = String(data.clienteOficial || '').trim();
  modoEdicionPaso1 = false;
  paso2Inicializado = false;
  if (!preservarManuales) {
    datosPersonalesEditadosEnSesion = false;
  }

  const esCEActual = esModoCE();
  const dniManual = limpiarDocumentoWeb(document.getElementById('dni').value, esCEActual);
  const celManual = limpiarCelularWeb(document.getElementById('celular').value);
  const nomManual = document.getElementById('nombre').value.trim();

  let nomBackend = String(data.nombreRecojo || '').trim();
  if (/^cel:\s*9\d{8}$/i.test(nomBackend)) nomBackend = '';

  const rawDocBackend = String(data.dni || dniIngresado || dniManual || '').trim();
  const esCEFinal =
    preservarManuales && esDocumentoValido(dniManual, esCEActual)
      ? esCEActual
      : esCEActual || detectarSiEsCE(rawDocBackend);

  actualizarModoDocumentoUI(esCEFinal);

  const dniFinal =
    preservarManuales && esDocumentoValido(dniManual, esCEActual)
      ? dniManual
      : limpiarDocumentoWeb(rawDocBackend, esCEFinal);

  const celFinal =
    preservarManuales && /^9\d{8}$/.test(celManual)
      ? celManual
      : limpiarCelularWeb(data.celular || celIngresado || celManual || '');

  const nomFinal = preservarManuales && esNombreRecojoValido(nomManual) ? nomManual : nomBackend || nomManual;

  document.getElementById('dni').value = dniFinal;
  document.getElementById('celular').value = celFinal;
  document.getElementById('nombre').value = nomFinal;

  const dirRaw = String(data.direccion || '').trim();
  const dirDestino = limpiarPrefijoEmpresaLocal(data.destino || dirRaw);
  const empGuardada = String(data.empresa || '').trim();

  datosVerificados = {
    clienteOficial: nombreOficialDetectado,
    nombreRecojo: nomFinal,
    dni: dniFinal,
    esCE: esCEFinal,
    celular: celFinal,
    direccion: dirRaw,
    empresa: empGuardada ? detectarModalidadDesdeEmpresa(empGuardada) : dirRaw ? detectarModalidadDesdeEmpresa(dirRaw) : '',
    destino: dirDestino,
    gpsUrl: String(data.gpsUrl || '').trim(),
    prendas: Number(data.prendas) || 0,
    deuda: Number(data.deuda) || 0
  };

  guardarSesionCliente({
    celular: celFinal,
    dni: dniFinal,
    esCE: esCEFinal,
    nombreRecojo: nomFinal,
    clienteOficial: nombreOficialDetectado,
    empresa: datosVerificados.empresa,
    destino: dirDestino,
    gpsUrl: datosVerificados.gpsUrl,
    verificado: true
  });

  renderEstadoVerificadoPaso1();
}

function renderEstadoVerificadoPaso1() {
  const esCE = esModoCE();
  const dniVal = limpiarDocumentoWeb(document.getElementById('dni').value, esCE);
  const celVal = limpiarCelularWeb(document.getElementById('celular').value);
  const nomVal = document.getElementById('nombre').value.trim();

  const tieneDni = esDocumentoValido(dniVal, esCE);
  const tieneCel = /^9\d{8}$/.test(celVal);
  const tieneNom = esNombreRecojoValido(nomVal);
  const tieneDir = Boolean(datosVerificados && datosVerificados.destino);

  document.getElementById('bannerGuiaPaso1').classList.add('hidden');
  document.getElementById('cardClienteVerificado').classList.remove('hidden');
  document.getElementById('verifTitulo').innerText = tieneNom
    ? `¡Hola, ${nomVal}!`
    : '¡Hola! Por favor completa tu nombre para el recojo';

  document.getElementById('btnBuscarCel').classList.add('hidden');
  document.getElementById('btnBuscarDni').classList.add('hidden');

  const badgePr = document.getElementById('verifBadgePrendas');
  if (datosVerificados && datosVerificados.prendas > 0) {
    badgePr.innerText = `${datosVerificados.prendas} prenda(s)`;
    badgePr.classList.remove('hidden');
  } else {
    badgePr.classList.add('hidden');
  }

  const filas = [];
  if (tieneNom) filas.push(`<div class="verified-row"><span>Nombre:</span><b>${escHTML(nomVal)}</b></div>`);
  if (tieneDni) filas.push(`<div class="verified-row"><span>${esCE ? 'CE' : 'DNI'}:</span><b>${escHTML(dniVal)}</b></div>`);
  if (tieneCel) filas.push(`<div class="verified-row"><span>Celular:</span><b>${escHTML(celVal)}</b></div>`);
  if (tieneDir) {
    const destShow = datosVerificados.empresa
      ? `${datosVerificados.empresa}: ${datosVerificados.destino}`
      : datosVerificados.destino;
    filas.push(`<div class="verified-row"><span>Destino guardado:</span><b>${escHTML(destShow)}</b></div>`);
  }

  document.getElementById('verifListaDatos').innerHTML =
    filas.join('') || '<div class="verified-empty-msg">Completa los datos pendientes para continuar.</div>';

  const mostrarCel = modoEdicionPaso1 || !tieneCel;
  const mostrarDni = modoEdicionPaso1 || !tieneDni;
  const mostrarNom = modoEdicionPaso1 || !tieneNom;

  document.getElementById('wrap-celular').classList.toggle('hidden', !mostrarCel);
  document.getElementById('wrap-dni').classList.toggle('hidden', !mostrarDni);
  document.getElementById('wrap-nombre').classList.toggle('hidden', !mostrarNom);

  document.getElementById('tag-falta-cel').classList.toggle('hidden', tieneCel);
  document.getElementById('tag-falta-dni').classList.toggle('hidden', tieneDni);
  document.getElementById('tag-falta-nom').classList.toggle('hidden', tieneNom);

  document.getElementById('btnToggleEditPaso1').innerText = modoEdicionPaso1
    ? 'Ocultar campos completos'
    : 'Modificar datos';

  const faltanDatos = !tieneCel || !tieneDni || !tieneNom;
  const btnMain = document.getElementById('btnVerificar');
  if (modoEdicionPaso1) {
    btnMain.innerText = 'Guardar cambios y continuar';
  } else if (faltanDatos) {
    btnMain.innerText = 'Completar datos y continuar';
  } else {
    btnMain.innerText = 'Continuar a destino y fecha';
  }
}

function toggleEditarDatosPaso1() {
  modoEdicionPaso1 = !modoEdicionPaso1;
  if (modoEdicionPaso1) desmarcarTerminosPorEdicion();
  renderEstadoVerificadoPaso1();
}

function reiniciarBusquedaPaso1() {
  borrarSesionCliente();
  desmarcarTerminosPorEdicion();
  clienteVerificadoEnExcel = false;
  nombreOficialDetectado = '';
  datosVerificados = null;
  modoEdicionPaso1 = false;
  usarDireccionGuardada = false;
  paso2Inicializado = false;
  intentosVerificacion = 0;
  claveUltimoIntento = '';

  document.getElementById('celular').value = '';
  document.getElementById('dni').value = '';
  document.getElementById('nombre').value = '';
  actualizarModoDocumentoUI(false);

  document.getElementById('bannerGuiaPaso1').classList.remove('hidden');
  document.getElementById('cardClienteVerificado').classList.add('hidden');
  document.getElementById('wrap-celular').classList.remove('hidden');
  document.getElementById('wrap-dni').classList.remove('hidden');
  document.getElementById('wrap-nombre').classList.remove('hidden');
  document.getElementById('btnBuscarCel').classList.remove('hidden');
  document.getElementById('btnBuscarDni').classList.remove('hidden');
  document.getElementById('tag-falta-cel').classList.add('hidden');
  document.getElementById('tag-falta-dni').classList.add('hidden');
  document.getElementById('tag-falta-nom').classList.add('hidden');
  document.getElementById('btnVerificar').innerText = 'Confirmar y continuar';
  ocultarAlerta();
  document.getElementById('celular').focus();
}

async function verificarDatosPaso1() {
  const esCE = esModoCE();
  const dni = limpiarDocumentoWeb(document.getElementById('dni').value, esCE);
  const cel = limpiarCelularWeb(document.getElementById('celular').value);
  const nom = document.getElementById('nombre').value.trim().replace(/\s+/g, ' ');
  document.getElementById('dni').value = dni;
  document.getElementById('celular').value = cel;
  document.getElementById('nombre').value = nom;

  if (!/^9\d{8}$/.test(cel)) return mostrarAlerta('Ingresa un celular válido de 9 dígitos.', 'error');
  if (!esDocumentoValido(dni, esCE)) {
    return mostrarAlerta(
      esCE ? 'El Carnet de Extranjería debe tener 9 dígitos numéricos.' : 'Ingresa un DNI válido de 8 dígitos.',
      'error'
    );
  }
  if (!esNombreRecojoValido(nom)) return mostrarAlerta('Ingresa tu nombre y apellido.', 'error');

  if (clienteVerificadoEnExcel) {
    if (datosVerificados) {
      datosVerificados.dni = dni;
      datosVerificados.esCE = esCE;
      datosVerificados.celular = cel;
      datosVerificados.nombreRecojo = nom;
    }
    prepararPaso2(`Clienta verificada: ${nom}`);
    return;
  }

  const claveActual = `${dni}|${cel}|${nom.toLowerCase()}`;
  if (claveActual !== claveUltimoIntento) {
    intentosVerificacion = 0;
    claveUltimoIntento = claveActual;
  }

  const btn = document.getElementById('btnVerificar');
  btn.disabled = true;
  btn.innerText = 'Verificando...';
  ocultarAlerta();
  if (window.MdfTemas) window.MdfTemas.mostrarLoader('verificar');

  try {
    const qs = new URLSearchParams({
      accion: 'verificar',
      dni: dni,
      celular: cel,
      nombreCompleto: nom
    }).toString();

    const resp = await fetch(`${URL_BACKEND}?${qs}`, { method: 'GET', redirect: 'follow' });
    const data = JSON.parse(await resp.text());
    btn.disabled = false;
    btn.innerText = 'Confirmar y continuar';

    if (data && data.wspTienda) wspTiendaBackend = limpiarCelularWeb(data.wspTienda);

    if (data && data.encontrado) {
      const esCEBD = detectarSiEsCE(data.dni || '');
      const dniBD = limpiarDocumentoWeb(data.dni || '', esCEBD);
      const celBD = limpiarCelularWeb(data.celular || '');

      // Conflicto: mismo celular con otro DNI/CE registrado, o mismo documento con otro celular registrado
      const conflictoDni = Boolean(dniBD && dniBD !== dni);
      const conflictoCel = Boolean(celBD && celBD !== cel);

      if (conflictoDni || conflictoCel) {
        const tipoDocBD = esCEBD ? 'CE' : 'DNI';
        const mascaraDoc = '*'.repeat(Math.max(4, dniBD.length - 4)) + dniBD.slice(-4);
        const mensajeConflicto = conflictoDni
          ? `Dato registrado con ${tipoDocBD} ${mascaraDoc}.`
          : `Dato registrado con Celular *****${celBD.slice(-4)}.`;
        const campoEnfocar = conflictoDni ? 'dni' : 'celular';

        mostrarAlertaConAcciones(mensajeConflicto, 'warn', [
          {
            texto: 'Corregir',
            onClick: () => {
              ocultarAlerta();
              document.getElementById(campoEnfocar).focus();
            }
          },
          {
            texto: 'Actualizar',
            primario: true,
            onClick: () => {
              ocultarAlerta();
              aplicarDatosClienteEncontrado(data, cel, dni, true);
              prepararPaso2(`Clienta verificada: ${nom}`);
            }
          }
        ]);
        return;
      }

      aplicarDatosClienteEncontrado(data, cel, dni, true);
      prepararPaso2(`Clienta verificada: ${nom}`);
    } else {
      intentosVerificacion++;
      if (intentosVerificacion === 1) {
        mostrarAlertaPrimerRegistro();
        btn.innerText = 'Continuar';
      } else {
        clienteVerificadoEnExcel = false;
        nombreOficialDetectado = nom;
        datosVerificados = null;
        prepararPaso2(`Clienta: ${nom}`);
      }
    }
  } catch (err) {
    btn.disabled = false;
    btn.innerText = 'Confirmar y continuar';
    intentosVerificacion++;
    if (intentosVerificacion === 1) {
      mostrarAlerta('Sin conexión para verificar. Revisa tus datos y presiona Continuar.', 'warn');
      btn.innerText = 'Continuar';
    } else {
      clienteVerificadoEnExcel = false;
      nombreOficialDetectado = nom;
      datosVerificados = null;
      prepararPaso2(`Clienta: ${nom}`);
    }
  } finally {
    if (window.MdfTemas) window.MdfTemas.ocultarLoader();
  }
}

// ============================================================================
// PASO 2: DESTINO, MODALIDAD Y FECHA DE ENVÍO
// ============================================================================
function prepararPaso2(textoBarra) {
  ocultarAlerta();
  document.getElementById('seccionPaso1').classList.add('hidden');
  document.getElementById('seccionPaso2').classList.remove('hidden');
  document.getElementById('pill-paso1').classList.remove('activo');
  document.getElementById('pill-paso1').setAttribute('aria-selected', 'false');
  document.getElementById('pill-paso2').classList.add('activo');
  document.getElementById('pill-paso2').setAttribute('aria-selected', 'true');
  document.getElementById('txtResumenCliente').innerText = textoBarra;
  sincronizarEstadoTerminosUI();
  actualizarVisibilidadEmergencia();

  if (paso2Inicializado) return;
  paso2Inicializado = true;

  const tieneDirGuardada = Boolean(datosVerificados && datosVerificados.destino);
  if (tieneDirGuardada) {
    activarEdicionDireccionPaso2(false);
  } else {
    usarDireccionGuardada = false;
    document.getElementById('bloqueDireccionGuardada').classList.add('hidden');
    document.getElementById('bloqueEditarDestino').classList.remove('hidden');
    document.getElementById('wrapVolverDirGuardada').classList.add('hidden');
    cambiarModalidadUI(document.getElementById('selModalidad').value || 'Shalom');
  }
}

function activarEdicionDireccionPaso2(editar) {
  const tieneDirGuardada = Boolean(datosVerificados && datosVerificados.destino);
  if (!editar && tieneDirGuardada) {
    usarDireccionGuardada = true;
    modalidadActual = datosVerificados.empresa || detectarModalidadDesdeEmpresa(datosVerificados.direccion);
    document.getElementById('txtDirGuardadaDetalle').innerHTML =
      `<b>🚚 ${escHTML(modalidadActual)}</b><br>${escHTML(datosVerificados.destino)}` +
      (datosVerificados.gpsUrl ? '<br><span class="saved-addr-gps">🗺️ Ubicación GPS guardada</span>' : '');
    document.getElementById('bloqueDireccionGuardada').classList.remove('hidden');
    document.getElementById('bloqueEditarDestino').classList.add('hidden');
    document.getElementById('bloqueFechaHuanuco').classList.toggle('hidden', modalidadActual !== 'Delivery Huánuco');
    document.getElementById('bloqueFechaAgencia').classList.toggle('hidden', modalidadActual === 'Delivery Huánuco');
  } else {
    usarDireccionGuardada = false;
    document.getElementById('bloqueDireccionGuardada').classList.add('hidden');
    document.getElementById('bloqueEditarDestino').classList.remove('hidden');
    document.getElementById('wrapVolverDirGuardada').classList.toggle('hidden', !tieneDirGuardada);
    const modSug = tieneDirGuardada ? datosVerificados.empresa || 'Shalom' : 'Shalom';
    document.getElementById('selModalidad').value = modSug;
    cambiarModalidadUI(modSug);
    if (tieneDirGuardada) {
      if (modSug === 'Delivery Huánuco' && !document.getElementById('huanucoDireccion').value) {
        document.getElementById('huanucoDireccion').value = datosVerificados.destino;
        if (datosVerificados.gpsUrl) gpsLinkCapturado = datosVerificados.gpsUrl;
      } else if (modSug === 'Olva Courier' && !document.getElementById('olvaDireccion').value) {
        document.getElementById('olvaDireccion').value = datosVerificados.destino;
      }
    }
  }
  ocultarAlerta();
  actualizarVisibilidadEmergencia();
}

function volverAPaso1() {
  ocultarAlerta();
  desmarcarTerminosPorEdicion();
  document.getElementById('seccionPaso2').classList.add('hidden');
  document.getElementById('seccionPaso1').classList.remove('hidden');
  document.getElementById('pill-paso2').classList.remove('activo');
  document.getElementById('pill-paso2').setAttribute('aria-selected', 'false');
  document.getElementById('pill-paso1').classList.add('activo');
  document.getElementById('pill-paso1').setAttribute('aria-selected', 'true');
  if (clienteVerificadoEnExcel) {
    modoEdicionPaso1 = true;
    renderEstadoVerificadoPaso1();
  }
}

function cambiarModalidadUI(val) {
  modalidadActual = val;
  document.getElementById('bloqueShalom').classList.toggle('hidden', val !== 'Shalom');
  document.getElementById('bloqueOlva').classList.toggle('hidden', val !== 'Olva Courier');
  document.getElementById('bloqueHuanuco').classList.toggle('hidden', val !== 'Delivery Huánuco');
  document.getElementById('bloqueFechaHuanuco').classList.toggle('hidden', val !== 'Delivery Huánuco');
  document.getElementById('bloqueFechaAgencia').classList.toggle('hidden', val === 'Delivery Huánuco');
  actualizarVisibilidadEmergencia();
  ocultarAlerta();
}

// ============================================================================
// SELECTOR Y BUSCADOR DE AGENCIAS SHALOM
// ============================================================================
function inicializarDepartamentosShalom() {
  const deps = [...new Set(CATALOGO_SHALOM.map(x => x.dep))].sort();
  const selDep = document.getElementById('shlDep');
  selDep.innerHTML =
    '<option value="">Selecciona departamento...</option>' +
    deps.map(d => `<option value="${escHTML(d)}">${escHTML(d)}</option>`).join('');
}

function alCambiarDepartamento() {
  const dep = document.getElementById('shlDep').value;
  const selProv = document.getElementById('shlProv');
  const selAg = document.getElementById('shlAgencia');
  agenciaSeleccionadaObj = null;
  document.getElementById('shlTarjetaSeleccion').classList.add('hidden');
  document.getElementById('bloqueServicioShalom').classList.add('hidden');
  document.getElementById('avisoAereoPorConfirmar').classList.add('hidden');

  if (!dep) {
    selProv.innerHTML = '<option value="">Selecciona provincia...</option>';
    selProv.disabled = true;
    selAg.innerHTML = '<option value="">Selecciona agencia...</option>';
    selAg.disabled = true;
    return;
  }

  const provs = [...new Set(CATALOGO_SHALOM.filter(x => x.dep === dep).map(x => x.prov))].sort();
  selProv.innerHTML =
    '<option value="">Selecciona provincia...</option>' +
    provs.map(p => `<option value="${escHTML(p)}">${escHTML(p)}</option>`).join('');
  selProv.disabled = false;
  selAg.innerHTML = '<option value="">Selecciona agencia...</option>';
  selAg.disabled = true;
}

function alCambiarProvincia() {
  const dep = document.getElementById('shlDep').value;
  const prov = document.getElementById('shlProv').value;
  const selAg = document.getElementById('shlAgencia');
  agenciaSeleccionadaObj = null;
  document.getElementById('shlTarjetaSeleccion').classList.add('hidden');
  document.getElementById('bloqueServicioShalom').classList.add('hidden');
  document.getElementById('avisoAereoPorConfirmar').classList.add('hidden');

  if (!prov) {
    selAg.innerHTML = '<option value="">Selecciona agencia...</option>';
    selAg.disabled = true;
    return;
  }

  const ags = CATALOGO_SHALOM.filter(x => x.dep === dep && x.prov === prov);
  selAg.innerHTML =
    '<option value="">Selecciona agencia...</option>' +
    ags
      .map(
        a =>
          `<option value="${escHTML(a.dist)}|||${escHTML(a.sede)}">${escHTML(a.dist)} / ${escHTML(a.sede)}</option>`
      )
      .join('');
  selAg.disabled = false;
}

function alCambiarAgencia() {
  const dep = document.getElementById('shlDep').value;
  const prov = document.getElementById('shlProv').value;
  const val = document.getElementById('shlAgencia').value;
  if (!val) {
    seleccionarAgenciaObjeto(null);
    return;
  }
  const [dist, sede] = val.split('|||');
  const found = CATALOGO_SHALOM.find(x => x.dep === dep && x.prov === prov && x.dist === dist && x.sede === sede);
  seleccionarAgenciaObjeto(found || null);
}

function seleccionarAgenciaObjeto(obj) {
  agenciaSeleccionadaObj = obj;
  const boxServ = document.getElementById('bloqueServicioShalom');
  const selServ = document.getElementById('shlTipoServicio');
  if (!obj) {
    document.getElementById('shlTarjetaSeleccion').classList.add('hidden');
    document.getElementById('avisoAereoPorConfirmar').classList.add('hidden');
    boxServ.classList.add('hidden');
    return;
  }
  if (obj.aereoConf) {
    selServ.innerHTML =
      '<option value="Terrestre">🚚 Terrestre (Normal)</option><option value="Aéreo">✈️ Aéreo</option>';
  } else {
    selServ.innerHTML =
      '<option value="Terrestre">🚚 Terrestre (Normal)</option><option value="Aéreo (Por confirmar)">✈️ Aéreo (Por confirmar)</option>';
  }
  boxServ.classList.remove('hidden');
  actualizarTarjetaAgenciaShalom();
}

function actualizarTarjetaAgenciaShalom() {
  const card = document.getElementById('shlTarjetaSeleccion');
  const avisoAer = document.getElementById('avisoAereoPorConfirmar');
  if (!agenciaSeleccionadaObj) {
    card.classList.add('hidden');
    avisoAer.classList.add('hidden');
    return;
  }
  const tipo = document.getElementById('shlTipoServicio').value;
  const esPorConfirmar = tipo.indexOf('Por confirmar') !== -1;
  avisoAer.classList.toggle('hidden', !esPorConfirmar);

  const o = agenciaSeleccionadaObj;
  card.innerHTML =
    `<b>✅ Agencia seleccionada:</b><br>${escHTML(o.dep)} / ${escHTML(o.prov)} / ${escHTML(o.dist)} / <b>${escHTML(o.sede)}</b>` +
    (o.dirEx ? `<br>📍 ${escHTML(o.dirEx)}` : '') +
    `<br>📦 Servicio: <b>${escHTML(tipo)}</b>`;
  card.classList.remove('hidden');
}

function filtrarBusquedaRapidaShalom(texto) {
  const box = document.getElementById('boxResultadosRapidos');
  const q = normalizarTexto(texto).trim();
  if (q.length < 2) {
    box.classList.add('hidden');
    box.innerHTML = '';
    return;
  }
  const tokens = q.split(/[\s,/]+/).filter(Boolean);
  const matches = CATALOGO_SHALOM.filter(a => {
    const blob = normalizarTexto(`${a.dep} ${a.prov} ${a.dist} ${a.sede} ${a.dirEx}`);
    return tokens.every(tk => blob.includes(tk));
  }).slice(0, 15);

  if (!matches.length) {
    box.innerHTML = '<div class="search-empty">Sin coincidencias. Usa los 3 pasos de abajo.</div>';
    box.classList.remove('hidden');
    return;
  }

  box.innerHTML = matches
    .map(
      a => `
      <div class="search-item" data-idx="${CATALOGO_SHALOM.indexOf(a)}" role="option" tabindex="0">
        <div class="search-item-title">${escHTML(a.dep)} / ${escHTML(a.prov)} / ${escHTML(a.dist)} / ${escHTML(a.sede)}</div>
        ${a.dirEx ? `<div class="search-item-addr">📍 ${escHTML(a.dirEx)}</div>` : ''}
        <span class="search-item-badge ${a.aereoConf ? '' : 'warn'}">${a.aereoConf ? '🚚 Terrestre / ✈️ Aéreo' : '🚚 Terrestre / ⚠️ Aéreo por confirmar'}</span>
      </div>
    `
    )
    .join('');
  box.classList.remove('hidden');
}

function elegirDesdeBusquedaRapida(idx) {
  const a = CATALOGO_SHALOM[idx];
  if (!a) return;
  document.getElementById('boxResultadosRapidos').classList.add('hidden');
  document.getElementById('inpBusqRapidaShalom').value = `${a.dep} / ${a.dist} / ${a.sede}`;
  document.getElementById('shlDep').value = a.dep;
  alCambiarDepartamento();
  document.getElementById('shlProv').value = a.prov;
  alCambiarProvincia();
  document.getElementById('shlAgencia').value = `${a.dist}|||${a.sede}`;
  seleccionarAgenciaObjeto(a);
}

// ============================================================================
// FECHAS DE ENVÍO (HORA PERÚ: America/Lima) Y GEOLOCALIZACIÓN
// ============================================================================
function generarFechasAgenciaConCorte() {
  const peru = obtenerAhoraPeru();
  const horaDec = peru.hour + peru.minute / 60;
  const pasoCorteHoy = horaDec >= 11.5;

  const opciones = [];
  let saltoMensaje = '';
  const iter = new Date(peru.fechaBaseUTC.getTime());
  let contLunes = 0;
  let contJueves = 0;

  for (let i = 0; i < 30 && (contLunes < 3 || contJueves < 3); i++) {
    const ds = iter.getUTCDay();
    const esHoy = i === 0;
    if (ds === 1 && contLunes < 3) {
      if (esHoy && pasoCorteHoy) {
        saltoMensaje = 'Pasó el corte de las 11:30 AM (hora Perú). Se mostrará la siguiente salida disponible.';
      } else {
        const fStr = formatearFechaCortaUTC(iter);
        opciones.push({ label: `Lunes ${fStr} (Despacho normal - Gratis)`, val: `Lunes ${fStr}` });
        contLunes++;
      }
    } else if (ds === 4 && contJueves < 3) {
      if (esHoy && pasoCorteHoy) {
        saltoMensaje = 'Pasó el corte de las 11:30 AM (hora Perú). Se mostrará la siguiente salida disponible.';
      } else {
        const fStr = formatearFechaCortaUTC(iter);
        opciones.push({ label: `Jueves ${fStr} (Despacho normal - Gratis)`, val: `Jueves ${fStr}` });
        contJueves++;
      }
    }
    iter.setUTCDate(iter.getUTCDate() + 1);
  }

  fechaHoyPeruStr = formatearFechaCortaUTC(peru.fechaBaseUTC);

  document.getElementById('selFechaAgencia').innerHTML = opciones
    .map(op => `<option value="${op.val}">${op.label}</option>`)
    .join('');

  const boxSalto = document.getElementById('avisoSaltoCorte');
  if (saltoMensaje) {
    boxSalto.innerText = saltoMensaje;
    boxSalto.classList.remove('hidden');
  } else {
    boxSalto.classList.add('hidden');
  }
}

function debeMostrarEmergenciaPeru(fechaRef) {
  const peru = obtenerAhoraPeru(fechaRef);
  const diaSemana = peru.fechaBaseUTC.getUTCDay(); // 0=Dom, 1=Lun, 2=Mar, 3=Mié, 4=Jue, 5=Vie, 6=Sáb
  const minutosDelDia = peru.hour * 60 + peru.minute;
  const esDiaDespacho = diaSemana === 1 || diaSemana === 4;
  if (esDiaDespacho && minutosDelDia < 11 * 60 + 30) {
    return false;
  }
  return true;
}

function sincronizarPrecioEmergencia() {
  const chk = document.getElementById('chkEmergencia');
  const card = document.getElementById('cardEmergencia');
  const lblPrecio = document.getElementById('lblPrecioEmergencia');
  if (!lblPrecio) return;
  const mostrar = Boolean(chk && chk.checked && card && !card.classList.contains('hidden'));
  lblPrecio.hidden = !mostrar;
}

function actualizarVisibilidadEmergencia(fechaRef) {
  const card = document.getElementById('cardEmergencia');
  const chk = document.getElementById('chkEmergencia');
  const sel = document.getElementById('selFechaAgencia');
  if (!card || !chk || !sel) return;

  const visible = modalidadActual !== 'Delivery Huánuco' && debeMostrarEmergenciaPeru(fechaRef);
  card.classList.toggle('hidden', !visible);

  if (!visible) {
    chk.checked = false;
    card.classList.remove('activa');
    sel.disabled = false;
  }
  sincronizarPrecioEmergencia();
}

function actualizarEstadoEmergenciaUI() {
  const chk = document.getElementById('chkEmergencia');
  const card = document.getElementById('cardEmergencia');
  const sel = document.getElementById('selFechaAgencia');
  if (!chk || !card || !sel) return;
  if (card.classList.contains('hidden')) {
    chk.checked = false;
    card.classList.remove('activa');
    sel.disabled = false;
    sincronizarPrecioEmergencia();
    return;
  }
  const activo = Boolean(chk.checked);
  card.classList.toggle('activa', activo);
  sel.disabled = activo;
  sincronizarPrecioEmergencia();
  ocultarAlerta();
}

function generarFechasLibresHuanuco() {
  const nombresDias = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  const sel = document.getElementById('selFechaHuanuco');
  const peru = obtenerAhoraPeru();
  let html = '';
  const iter = new Date(peru.fechaBaseUTC.getTime());
  for (let i = 0; i < 8; i++) {
    const fStr = formatearFechaCortaUTC(iter);
    const nomD = i === 0 ? 'HOY mismo' : nombresDias[iter.getUTCDay()];
    html += `<option value="Huánuco ${nomD} ${fStr}">${nomD} — ${fStr}</option>`;
    iter.setUTCDate(iter.getUTCDate() + 1);
  }
  sel.innerHTML = html;
}

function capturarUbicacionGPS() {
  const btn = document.getElementById('btnGps');
  if (!navigator.geolocation) {
    return mostrarAlerta('⚠️ Tu navegador no permite GPS. Escribe tu dirección exacta abajo.', 'warn');
  }
  btn.disabled = true;
  btn.innerText = '📡 Obteniendo tu ubicación exacta...';

  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      gpsLinkCapturado = `https://maps.google.com/?q=${lat},${lng}`;
      btn.disabled = false;
      btn.classList.add('capturado');
      btn.innerText = '✅ Ubicación GPS Capturada en Tiempo Real';
      const mapa = document.getElementById('mapaPreview');
      mapa.src = `https://maps.google.com/maps?q=${lat},${lng}&z=16&output=embed`;
      mapa.classList.add('visible');
      ocultarAlerta();
    },
    () => {
      btn.disabled = false;
      btn.innerText = '📍 Reintentar Ubicación Actual (Google Maps)';
      mostrarAlerta('⚠️ Activa tu GPS y dale a "Permitir", o escribe tu dirección abajo.', 'warn');
    },
    { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
  );
}

// ============================================================================
// GUARDADO EN BACKEND Y RESUMEN FINAL
// ============================================================================
async function guardarYMostrarResumen(forzarShalomManual) {
  if (enviando) return;
  const permitirManual = forzarShalomManual === true;
  const esCE = esModoCE();
  const dni = limpiarDocumentoWeb(document.getElementById('dni').value, esCE);
  const cel = limpiarCelularWeb(document.getElementById('celular').value);
  const nom = document.getElementById('nombre').value.trim().replace(/\s+/g, ' ');

  const chkTerm = document.getElementById('chkTerminos');
  if (!chkTerm || !chkTerm.checked) {
    return mostrarAlerta('Marca los Términos y Condiciones para continuar.', 'error');
  }

  let destinoFinal = '';
  let gpsFinal = '';
  let diaFinal = '';
  let esEmergencia = false;

  if (usarDireccionGuardada && datosVerificados && datosVerificados.destino) {
    destinoFinal = limpiarPrefijoEmpresaLocal(datosVerificados.destino);
    gpsFinal = datosVerificados.gpsUrl || '';
  } else if (modalidadActual === 'Shalom') {
    if (agenciaSeleccionadaObj) {
      const tipoShl = document.getElementById('shlTipoServicio').value;
      const suf = tipoShl === 'Terrestre' ? '' : ` - ${tipoShl.toUpperCase()}`;
      const dirExtra = agenciaSeleccionadaObj.dirEx ? ` (${agenciaSeleccionadaObj.dirEx})` : '';
      destinoFinal = `${agenciaSeleccionadaObj.dep} / ${agenciaSeleccionadaObj.prov} / ${agenciaSeleccionadaObj.dist} / ${agenciaSeleccionadaObj.sede}${suf}${dirExtra}`;
    } else {
      const textoBusqShalom = document.getElementById('inpBusqRapidaShalom').value.trim();
      if (!textoBusqShalom) {
        return mostrarAlerta('Selecciona una agencia Shalom.', 'error');
      }
      if (!permitirManual) {
        mostrarAlertaConAcciones('No seleccionaste una agencia de la lista.', 'warn', [
          {
            texto: 'Elegir sede',
            onClick: () => {
              ocultarAlerta();
              const inp = document.getElementById('inpBusqRapidaShalom');
              inp.focus();
              filtrarBusquedaRapidaShalom(inp.value);
            }
          },
          {
            texto: 'Continuar así',
            primario: true,
            onClick: () => {
              ocultarAlerta();
              guardarYMostrarResumen(true);
            }
          }
        ]);
        return;
      }
      destinoFinal = textoBusqShalom;
    }
  } else if (modalidadActual === 'Olva Courier') {
    const ubi = document.getElementById('olvaUbigeo').value.trim();
    const dir = document.getElementById('olvaDireccion').value.trim();
    if (!ubi || !dir) return mostrarAlerta('Completa ciudad, distrito y dirección para Olva.', 'error');
    destinoFinal = `${ubi} - ${dir}`;
  } else if (modalidadActual === 'Delivery Huánuco') {
    const dirH = document.getElementById('huanucoDireccion').value.trim();
    const refH = document.getElementById('huanucoReferencia').value.trim();
    if (!dirH && !gpsLinkCapturado) {
      return mostrarAlerta('Comparte tu ubicación o ingresa tu dirección en Huánuco.', 'error');
    }
    destinoFinal = [dirH, refH ? `Ref: ${refH}` : ''].filter(Boolean).join(' | ') || 'Ubicación GPS adjunta';
    gpsFinal = gpsLinkCapturado;
  }

  if (modalidadActual === 'Delivery Huánuco') {
    diaFinal = document.getElementById('selFechaHuanuco').value;
  } else {
    const chkEm = document.getElementById('chkEmergencia');
    const emergenciaPermitida = debeMostrarEmergenciaPeru();
    if (chkEm && chkEm.checked && emergenciaPermitida) {
      esEmergencia = true;
      const fHoy = fechaHoyPeruStr || formatearFechaCortaUTC(obtenerAhoraPeru().fechaBaseUTC);
      diaFinal = `HOY ${fHoy}`;
    } else {
      if (chkEm && !emergenciaPermitida) {
        actualizarVisibilidadEmergencia();
      }
      diaFinal = document.getElementById('selFechaAgencia').value;
    }
  }

  enviando = true;
  const btn = document.getElementById('btnEnviar');
  btn.disabled = true;
  btn.innerText = 'Guardando...';
  ocultarAlerta();
  if (window.MdfTemas) window.MdfTemas.mostrarLoader('enviar');

  const payload = {
    accion: 'guardar_envio',
    clienteOriginal: clienteVerificadoEnExcel ? nombreOficialDetectado : '',
    dni: dni,
    celular: cel,
    nombreCompleto: nom,
    empresa: modalidadActual,
    destino: destinoFinal,
    gpsUrl: modalidadActual === 'Delivery Huánuco' ? gpsFinal : '',
    diaEnvio: diaFinal,
    esEmergencia: esEmergencia
  };

  try {
    const resp = await fetch(URL_BACKEND, {
      method: 'POST',
      redirect: 'follow',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(payload)
    });
    const resData = JSON.parse(await resp.text());
    if (resData && resData.wspTienda) wspTiendaBackend = limpiarCelularWeb(resData.wspTienda);
    if (resData && resData.vinculado !== undefined) clienteVerificadoEnExcel = Boolean(resData.vinculado);
  } catch (e) {
    try {
      await fetch(URL_BACKEND, {
        method: 'POST',
        mode: 'no-cors',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
    } catch (e2) {
      enviando = false;
      btn.disabled = false;
      btn.innerText = 'Agendar y ver resumen';
      mostrarAlerta('Error de conexión. Intenta nuevamente.', 'error');
      return;
    }
  } finally {
    if (window.MdfTemas) window.MdfTemas.ocultarLoader();
  }

  marcarTerminosAceptados(dni, cel, nom);

  guardarSesionCliente({
    celular: cel,
    dni: dni,
    esCE: esCE,
    nombreRecojo: nom,
    clienteOficial: clienteVerificadoEnExcel ? nombreOficialDetectado : '',
    empresa: modalidadActual,
    destino: destinoFinal,
    gpsUrl: modalidadActual === 'Delivery Huánuco' ? gpsFinal : '',
    verificado: clienteVerificadoEnExcel
  });

  const etiquetaDoc = esCE ? 'CE' : 'DNI';
  const fechaLimpia = String(diaFinal || '').replace(/\s*\([^)]*\)\s*/g, '').trim();
  const esDelivery = modalidadActual === 'Delivery Huánuco';
  const esAereo =
    !esDelivery &&
    ((!usarDireccionGuardada &&
      modalidadActual === 'Shalom' &&
      agenciaSeleccionadaObj &&
      /a[eé]reo/i.test(document.getElementById('shlTipoServicio').value)) ||
      /a[eé]reo/i.test(destinoFinal));

  const tipoEnvioWsp = esDelivery
    ? '🛵 *Tipo de Envío:* Delivery Local (Huánuco)'
    : esAereo
      ? '✈️ *Tipo de Envío:* *AÉREO*'
      : '🚚 *Tipo de Envío:* Terrestre (Normal)';

  const tipoEnvioResumenHtml = esDelivery
    ? '🛵 <b>Tipo de Envío:</b> Delivery Local (Huánuco)'
    : esAereo
      ? '✈️ <b>Tipo de Envío:</b> <b>AÉREO</b>'
      : '🚚 <b>Tipo de Envío:</b> Terrestre (Normal)';

  const fechaDisplay = esDelivery ? fechaLimpia.replace(/^Huánuco\s+/i, '') : fechaLimpia;

  document.getElementById('boxResumenFinal').innerHTML = `
    <div class="resumen-row"><div><b>Cliente:</b> ${escHTML(nom)}</div></div>
    <div class="resumen-row"><div><b>${etiquetaDoc}:</b> ${escHTML(dni)}</div></div>
    <div class="resumen-row"><div><b>Celular:</b> ${escHTML(cel)}</div></div>
    <div class="resumen-row"><div><b>Modalidad:</b> ${escHTML(modalidadActual)}</div></div>
    <div class="resumen-row"><div><b>Destino:</b> ${escHTML(destinoFinal)}</div></div>
    ${esDelivery && gpsFinal ? '<div class="resumen-row"><div>🗺️ <b>GPS:</b> Ubicación adjunta</div></div>' : ''}
    <div class="resumen-row"><div>${tipoEnvioResumenHtml}</div></div>
    <div class="resumen-row"><div>📅 <b>Fecha de Despacho:</b> ${escHTML(fechaDisplay)}</div></div>
    ${esEmergencia ? '<div class="resumen-row resumen-row--emergencia"><div>🚨 <b>Prioridad:</b> <b>ENVÍO DE EMERGENCIA (S/ 8.00)</b></div></div>' : ''}
  `;

  const lineas = [
    '🌸 *SOLICITUD DE ENVÍO - MAISON DE FIORE* 🌸',
    clienteVerificadoEnExcel ? '✅ *Estado:* Clienta verificada en sistema' : '⚠️ *Estado:* Por vincular en Excel',
    `👤 *Nombre:* ${nom}`,
    `🪪 *${etiquetaDoc}:* ${dni}`,
    `📱 *Celular:* ${cel}`,
    `🚚 *Modalidad:* ${modalidadActual}`,
    `📍 *Destino:* ${destinoFinal}`
  ];
  if (esDelivery && gpsFinal) {
    lineas.push(`🗺️ *Ubicación GPS:* ${gpsFinal}`);
  }
  lineas.push(tipoEnvioWsp);
  lineas.push(`📅 *Fecha de Despacho:* ${fechaDisplay}`);
  if (esEmergencia) {
    lineas.push('🚨 *Prioridad:* *ENVÍO DE EMERGENCIA (S/ 8.00)*');
  }
  if (esDelivery) {
    lineas.push('🛵 *Coordinación:* Quedo atenta para coordinar tarifa y hora de entrega.');
  }

  const numDestino = /^9\d{8}$/.test(wspTiendaBackend) ? wspTiendaBackend : cel;
  const urlWsp = `https://wa.me/51${encodeURIComponent(numDestino)}?text=${encodeURIComponent(lineas.join('\n'))}`;

  document.getElementById('btnEnviarWspFinal').href = urlWsp;
  document.getElementById('cardPrincipal').classList.add('hidden');
  document.getElementById('cardFinalizado').classList.remove('hidden');
}

// ============================================================================
// TÉRMINOS Y CONDICIONES (SIEMPRE VISIBLE + PRESELECCIÓN POR FIRMA DE CLIENTA)
// ============================================================================
function construirFirmaTerminos(dni, cel, nom) {
  const esCE = detectarSiEsCE(dni) || esModoCE();
  const d = limpiarDocumentoWeb(dni, esCE);
  const c = limpiarCelularWeb(cel);
  const n = String(nom || '').trim().replace(/\s+/g, ' ').toLowerCase();
  if (!d || !c || !n) return '';
  return `${d}|${c}|${n}`;
}

function leerMapaTerminos() {
  try {
    const raw = localStorage.getItem(CACHE_KEY_TERMINOS);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch (e) {
    return {};
  }
}

function tieneTerminosAceptados(dni, cel, nom) {
  const firma = construirFirmaTerminos(dni, cel, nom);
  if (!firma) return false;
  const mapa = leerMapaTerminos();
  return mapa[firma] === true;
}

function marcarTerminosAceptados(dni, cel, nom) {
  const firma = construirFirmaTerminos(dni, cel, nom);
  if (!firma) return;
  try {
    const mapa = leerMapaTerminos();
    mapa[firma] = true;
    const keys = Object.keys(mapa);
    if (keys.length > 25) {
      delete mapa[keys[0]];
    }
    localStorage.setItem(CACHE_KEY_TERMINOS, JSON.stringify(mapa));
  } catch (e) {}
  datosPersonalesEditadosEnSesion = false;
}

function sincronizarEstadoTerminosUI() {
  const bloque = document.getElementById('bloqueTerminos');
  const chk = document.getElementById('chkTerminos');
  const badge = document.getElementById('badgeTerminosAceptados');
  if (!bloque || !chk) return;

  // Siempre visible en el Paso 2
  bloque.classList.remove('hidden');

  const esCE = esModoCE();
  const dni = limpiarDocumentoWeb(document.getElementById('dni').value, esCE);
  const cel = limpiarCelularWeb(document.getElementById('celular').value);
  const nom = document.getElementById('nombre').value.trim();

  const aceptadoAntes = !datosPersonalesEditadosEnSesion && tieneTerminosAceptados(dni, cel, nom);
  chk.checked = aceptadoAntes;
  if (badge) badge.classList.toggle('hidden', !aceptadoAntes);
}

function desmarcarTerminosPorEdicion() {
  datosPersonalesEditadosEnSesion = true;
  const chk = document.getElementById('chkTerminos');
  const badge = document.getElementById('badgeTerminosAceptados');
  if (chk) chk.checked = false;
  if (badge) badge.classList.add('hidden');
}

function inicializarBloqueTerminos() {
  sincronizarEstadoTerminosUI();
}

function abrirModalTerminos() {
  const modal = document.getElementById('modalTerminos');
  if (!modal) return;
  modal.classList.remove('hidden');
}

function cerrarModalTerminos() {
  const modal = document.getElementById('modalTerminos');
  if (!modal) return;
  modal.classList.add('hidden');
}

// ============================================================================
// SESIÓN RECORDADA EN NAVEGADOR (localStorage: mdf_cliente_sesion)
// ============================================================================
function obtenerPrimerNombre(nom) {
  const s = String(nom || '').trim().replace(/\s+/g, ' ');
  if (!esNombreRecojoValido(s)) return '';
  return s.split(' ')[0] || '';
}

function guardarSesionCliente(datos) {
  try {
    const esCE = Boolean(datos.esCE) || detectarSiEsCE(datos.dni);
    const cel = limpiarCelularWeb(datos.celular);
    const dni = limpiarDocumentoWeb(datos.dni, esCE);
    const nom = String(datos.nombreRecojo || '').trim().replace(/\s+/g, ' ');
    if (!cel && !dni) return;
    const sesion = {
      celular: cel,
      dni: dni,
      esCE: esCE,
      nombreRecojo: esNombreRecojoValido(nom) ? nom : '',
      clienteOficial: String(datos.clienteOficial || '').trim(),
      empresa: datos.empresa ? detectarModalidadDesdeEmpresa(datos.empresa) : '',
      destino: limpiarPrefijoEmpresaLocal(datos.destino || ''),
      gpsUrl: String(datos.gpsUrl || '').trim(),
      verificado: Boolean(datos.verificado)
    };
    localStorage.setItem(CACHE_KEY_SESION, JSON.stringify(sesion));
  } catch (e) {}
}

function borrarSesionCliente() {
  try {
    localStorage.removeItem(CACHE_KEY_SESION);
  } catch (e) {}
  const barra = document.getElementById('barraSesionRecordada');
  if (barra) barra.classList.add('hidden');
}

function mostrarBarraSesionRecordada(nom) {
  const barra = document.getElementById('barraSesionRecordada');
  const txt = document.getElementById('txtSesionRecordada');
  if (!barra || !txt) return;
  const primerNombre = obtenerPrimerNombre(nom);
  txt.textContent = primerNombre
    ? `Hola de nuevo, ${primerNombre}. Tus datos ya están listos.`
    : 'Hola de nuevo. Tus datos ya están listos.';
  barra.classList.remove('hidden');
}

function restaurarSesionGuardada() {
  let ses = null;
  try {
    const raw = localStorage.getItem(CACHE_KEY_SESION);
    if (!raw) return;
    ses = JSON.parse(raw);
  } catch (e) {
    return;
  }
  if (!ses || typeof ses !== 'object') return;

  const esCE = Boolean(ses.esCE) || detectarSiEsCE(ses.dni);
  const cel = limpiarCelularWeb(ses.celular);
  const dni = limpiarDocumentoWeb(ses.dni, esCE);
  const nom = String(ses.nombreRecojo || '').trim().replace(/\s+/g, ' ');
  const empresa = ses.empresa ? detectarModalidadDesdeEmpresa(ses.empresa) : '';
  const destino = limpiarPrefijoEmpresaLocal(ses.destino || '');
  const gpsUrl = String(ses.gpsUrl || '').trim();

  const tieneCel = /^9\d{8}$/.test(cel);
  const tieneDni = esDocumentoValido(dni, esCE);
  const tieneNom = esNombreRecojoValido(nom);
  if (!tieneCel && !tieneDni) return;

  actualizarModoDocumentoUI(esCE);
  document.getElementById('celular').value = cel;
  document.getElementById('dni').value = dni;
  document.getElementById('nombre').value = tieneNom ? nom : '';

  clienteVerificadoEnExcel = Boolean(ses.verificado);
  nombreOficialDetectado = String(ses.clienteOficial || '').trim();
  modoEdicionPaso1 = false;
  paso2Inicializado = false;
  datosPersonalesEditadosEnSesion = false;

  datosVerificados = {
    clienteOficial: nombreOficialDetectado,
    nombreRecojo: tieneNom ? nom : '',
    dni: dni,
    esCE: esCE,
    celular: cel,
    direccion: destino ? `${empresa || 'Shalom'}: ${destino}` : '',
    empresa: empresa,
    destino: destino,
    gpsUrl: gpsUrl,
    prendas: 0,
    deuda: 0
  };

  if (empresa) {
    document.getElementById('selModalidad').value = empresa;
    modalidadActual = empresa;
  }

  mostrarBarraSesionRecordada(tieneNom ? nom : '');

  if (tieneCel && tieneDni && tieneNom) {
    prepararPaso2(`Clienta verificada: ${nom}`);
  } else if (clienteVerificadoEnExcel) {
    renderEstadoVerificadoPaso1();
  }
}

function cerrarSesionYVolverPaso1() {
  borrarSesionCliente();

  agenciaSeleccionadaObj = null;
  gpsLinkCapturado = '';
  document.getElementById('selModalidad').value = 'Shalom';
  document.getElementById('inpBusqRapidaShalom').value = '';
  document.getElementById('boxResultadosRapidos').classList.add('hidden');
  document.getElementById('boxResultadosRapidos').innerHTML = '';
  document.getElementById('shlDep').value = '';
  alCambiarDepartamento();
  document.getElementById('olvaUbigeo').value = '';
  document.getElementById('olvaDireccion').value = '';
  document.getElementById('huanucoDireccion').value = '';
  document.getElementById('huanucoReferencia').value = '';
  const chkEm = document.getElementById('chkEmergencia');
  if (chkEm) {
    chkEm.checked = false;
    actualizarEstadoEmergenciaUI();
  }
  const btnGps = document.getElementById('btnGps');
  btnGps.classList.remove('capturado');
  btnGps.disabled = false;
  btnGps.innerText = 'Compartir ubicación actual';
  const mapa = document.getElementById('mapaPreview');
  mapa.removeAttribute('src');
  mapa.classList.remove('visible');
  cambiarModalidadUI('Shalom');

  document.getElementById('seccionPaso2').classList.add('hidden');
  document.getElementById('seccionPaso1').classList.remove('hidden');
  document.getElementById('pill-paso2').classList.remove('activo');
  document.getElementById('pill-paso2').setAttribute('aria-selected', 'false');
  document.getElementById('pill-paso1').classList.add('activo');
  document.getElementById('pill-paso1').setAttribute('aria-selected', 'true');
  reiniciarBusquedaPaso1();
}

// ============================================================================
// CONFIGURACIÓN DE SOPORTE, LOGO Y EVENTOS DEL DOM
// ============================================================================
function configurarBotonSoporte() {
  const btnSoporte = document.getElementById('btnSoporteWsp');
  if (!btnSoporte) return;
  const numeroLimpio = String(WHATSAPP_SOPORTE_NUMERO || '').replace(/\D/g, '');
  const texto = encodeURIComponent(WHATSAPP_SOPORTE_MENSAJE);
  btnSoporte.href = `https://wa.me/${numeroLimpio}?text=${texto}`;
}

function configurarLogoCabecera() {
  const logoImg = document.getElementById('brandLogo');
  const logoFallback = document.getElementById('brandLogoFallback');
  if (!logoImg || !logoFallback) return;

  const mostrarFallback = () => {
    logoImg.classList.add('hidden');
    logoFallback.classList.remove('hidden');
  };

  logoImg.addEventListener('error', mostrarFallback);
  if (logoImg.complete && logoImg.naturalWidth === 0) {
    mostrarFallback();
  }
}

function registrarEventos() {
  // Protección básica contra inspección casual
  document.addEventListener('contextmenu', e => e.preventDefault());
  document.addEventListener('keydown', e => {
    const keyUpper = (e.key || '').toUpperCase();
    if (
      e.key === 'F12' ||
      (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(keyUpper)) ||
      (e.ctrlKey && keyUpper === 'U')
    ) {
      e.preventDefault();
      return false;
    }
  });

  // Sesión recordada
  document.getElementById('btnCambiarSesion').addEventListener('click', cerrarSesionYVolverPaso1);

  // Paso 1
  const inpCel = document.getElementById('celular');
  inpCel.addEventListener('input', () => {
    ocultarAlerta();
    desmarcarTerminosPorEdicion();
    inpCel.value = limpiarCelularWeb(inpCel.value);
  });
  inpCel.addEventListener('keydown', e => manejarEnterCampoBusqueda(e, 'celular'));

  const inpDni = document.getElementById('dni');
  inpDni.addEventListener('input', () => {
    ocultarAlerta();
    desmarcarTerminosPorEdicion();
    inpDni.value = limpiarDocumentoWeb(inpDni.value, esModoCE());
  });
  inpDni.addEventListener('keydown', e => manejarEnterCampoBusqueda(e, 'dni'));

  const chkEsCE = document.getElementById('chkEsCE');
  if (chkEsCE) {
    chkEsCE.addEventListener('change', () => {
      ocultarAlerta();
      desmarcarTerminosPorEdicion();
      actualizarModoDocumentoUI(chkEsCE.checked);
      inpDni.focus();
    });
  }

  const inpNom = document.getElementById('nombre');
  inpNom.addEventListener('input', () => {
    ocultarAlerta();
    desmarcarTerminosPorEdicion();
  });
  inpNom.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      e.preventDefault();
      verificarDatosPaso1();
    }
  });

  document.getElementById('btnBuscarCel').addEventListener('click', () => buscarClientaPorDato('celular'));
  document.getElementById('btnBuscarDni').addEventListener('click', () => buscarClientaPorDato('dni'));
  document.getElementById('btnToggleEditPaso1').addEventListener('click', toggleEditarDatosPaso1);
  document.getElementById('btnReiniciarBusqueda').addEventListener('click', reiniciarBusquedaPaso1);
  document.getElementById('btnVerificar').addEventListener('click', verificarDatosPaso1);

  // Paso 2
  document.getElementById('btnEditarPaso1DesdePaso2').addEventListener('click', volverAPaso1);
  document.getElementById('btnModificarDirGuardada').addEventListener('click', () => activarEdicionDireccionPaso2(true));
  document.getElementById('btnUsarDirGuardada').addEventListener('click', () => activarEdicionDireccionPaso2(false));
  document.getElementById('selModalidad').addEventListener('change', e => cambiarModalidadUI(e.target.value));

  // Shalom
  document.getElementById('inpBusqRapidaShalom').addEventListener('input', e => {
    ocultarAlerta();
    if (agenciaSeleccionadaObj) seleccionarAgenciaObjeto(null);
    filtrarBusquedaRapidaShalom(e.target.value);
  });
  const boxResultados = document.getElementById('boxResultadosRapidos');
  boxResultados.addEventListener('click', e => {
    const item = e.target.closest('.search-item');
    if (item && item.dataset.idx !== undefined) {
      elegirDesdeBusquedaRapida(Number(item.dataset.idx));
    }
  });
  boxResultados.addEventListener('keydown', e => {
    if (e.key === 'Enter' || e.key === ' ') {
      const item = e.target.closest('.search-item');
      if (item && item.dataset.idx !== undefined) {
        e.preventDefault();
        elegirDesdeBusquedaRapida(Number(item.dataset.idx));
      }
    }
  });

  document.getElementById('shlDep').addEventListener('change', alCambiarDepartamento);
  document.getElementById('shlProv').addEventListener('change', alCambiarProvincia);
  document.getElementById('shlAgencia').addEventListener('change', alCambiarAgencia);
  document.getElementById('shlTipoServicio').addEventListener('change', actualizarTarjetaAgenciaShalom);

  // GPS, Emergencia, Términos y envío final
  document.getElementById('btnGps').addEventListener('click', capturarUbicacionGPS);
  document.getElementById('selFechaAgencia').addEventListener('change', ocultarAlerta);

  const chkEmergencia = document.getElementById('chkEmergencia');
  if (chkEmergencia) {
    chkEmergencia.addEventListener('change', actualizarEstadoEmergenciaUI);
  }

  const chkTerminos = document.getElementById('chkTerminos');
  if (chkTerminos) {
    chkTerminos.addEventListener('change', () => {
      ocultarAlerta();
      if (!chkTerminos.checked) {
        const badge = document.getElementById('badgeTerminosAceptados');
        if (badge) badge.classList.add('hidden');
      }
    });
  }

  const btnAbrirTerm = document.getElementById('btnAbrirTerminos');
  if (btnAbrirTerm) {
    btnAbrirTerm.addEventListener('click', e => {
      e.preventDefault();
      abrirModalTerminos();
    });
  }

  const btnCerrarTermX = document.getElementById('btnCerrarTerminosX');
  if (btnCerrarTermX) btnCerrarTermX.addEventListener('click', cerrarModalTerminos);

  const backdropTerm = document.getElementById('modalTerminosBackdrop');
  if (backdropTerm) backdropTerm.addEventListener('click', cerrarModalTerminos);

  const btnAceptarModal = document.getElementById('btnAceptarDesdeModal');
  if (btnAceptarModal) {
    btnAceptarModal.addEventListener('click', () => {
      const chk = document.getElementById('chkTerminos');
      if (chk) chk.checked = true;
      ocultarAlerta();
      cerrarModalTerminos();
    });
  }

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') cerrarModalTerminos();
  });

  document.getElementById('btnEnviar').addEventListener('click', () => guardarYMostrarResumen(false));
}

// ============================================================================
// INICIALIZACIÓN
// ============================================================================
document.addEventListener('DOMContentLoaded', () => {
  configurarLogoCabecera();
  configurarBotonSoporte();
  registrarEventos();
  inicializarBloqueTerminos();
  cargarCatalogoInicial();
  inicializarDepartamentosShalom();
  generarFechasAgenciaConCorte();
  generarFechasLibresHuanuco();
  restaurarSesionGuardada();
  actualizarVisibilidadEmergencia();
  setInterval(() => actualizarVisibilidadEmergencia(), 30000);
  sincronizarCatalogoEnSegundoPlano();
});
