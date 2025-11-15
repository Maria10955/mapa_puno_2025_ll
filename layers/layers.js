var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_Provincia_PunoProv_Puno_1 = new ol.format.GeoJSON();
var features_Provincia_PunoProv_Puno_1 = format_Provincia_PunoProv_Puno_1.readFeatures(json_Provincia_PunoProv_Puno_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Provincia_PunoProv_Puno_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Provincia_PunoProv_Puno_1.addFeatures(features_Provincia_PunoProv_Puno_1);
var lyr_Provincia_PunoProv_Puno_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Provincia_PunoProv_Puno_1, 
                style: style_Provincia_PunoProv_Puno_1,
                popuplayertitle: 'Provincia_Puno — Prov_Puno',
                interactive: true,
    title: 'Provincia_Puno — Prov_Puno<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_0.png" /> AZANGARO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_1.png" /> CARABAYA<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_2.png" /> CHUCUITO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_3.png" /> EL COLLAO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_4.png" /> HUANCANE<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_5.png" /> LAMPA<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_6.png" /> MELGAR<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_7.png" /> MOHO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_8.png" /> PUNO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_9.png" /> SAN ANTONIO DE PUTINA<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_10.png" /> SAN ROMAN<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_11.png" /> SANDIA<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_12.png" /> YUNGUYO<br />\
    <img src="styles/legend/Provincia_PunoProv_Puno_1_13.png" /> <br />' });
var format_Rios_Quebradas_2 = new ol.format.GeoJSON();
var features_Rios_Quebradas_2 = format_Rios_Quebradas_2.readFeatures(json_Rios_Quebradas_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Rios_Quebradas_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Rios_Quebradas_2.addFeatures(features_Rios_Quebradas_2);
var lyr_Rios_Quebradas_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Rios_Quebradas_2, 
                style: style_Rios_Quebradas_2,
                popuplayertitle: 'Rios_Quebradas',
                interactive: true,
    title: 'Rios_Quebradas<br />\
    <img src="styles/legend/Rios_Quebradas_2_0.png" /> Quebrada Húmeda<br />\
    <img src="styles/legend/Rios_Quebradas_2_1.png" /> Río Principal<br />\
    <img src="styles/legend/Rios_Quebradas_2_2.png" /> Río Secundario<br />\
    <img src="styles/legend/Rios_Quebradas_2_3.png" /> <br />' });
var format_RVD_Eje_3 = new ol.format.GeoJSON();
var features_RVD_Eje_3 = format_RVD_Eje_3.readFeatures(json_RVD_Eje_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RVD_Eje_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RVD_Eje_3.addFeatures(features_RVD_Eje_3);
var lyr_RVD_Eje_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RVD_Eje_3, 
                style: style_RVD_Eje_3,
                popuplayertitle: 'RVD_Eje',
                interactive: true,
    title: 'RVD_Eje<br />\
    <img src="styles/legend/RVD_Eje_3_0.png" /> Afirmado<br />\
    <img src="styles/legend/RVD_Eje_3_1.png" /> Pavimento Asfaltico<br />\
    <img src="styles/legend/RVD_Eje_3_2.png" /> Pavimento de Concreto<br />\
    <img src="styles/legend/RVD_Eje_3_3.png" /> Proyectado<br />\
    <img src="styles/legend/RVD_Eje_3_4.png" /> Sin Afirmar<br />\
    <img src="styles/legend/RVD_Eje_3_5.png" /> Trocha Carrozable<br />\
    <img src="styles/legend/RVD_Eje_3_6.png" /> <br />' });
var format_IEEPUNOlistado_iiee_4 = new ol.format.GeoJSON();
var features_IEEPUNOlistado_iiee_4 = format_IEEPUNOlistado_iiee_4.readFeatures(json_IEEPUNOlistado_iiee_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_IEEPUNOlistado_iiee_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_IEEPUNOlistado_iiee_4.addFeatures(features_IEEPUNOlistado_iiee_4);
var lyr_IEEPUNOlistado_iiee_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_IEEPUNOlistado_iiee_4, 
                style: style_IEEPUNOlistado_iiee_4,
                popuplayertitle: 'I.EE PUNO-listado_iiee',
                interactive: true,
    title: 'I.EE PUNO-listado_iiee<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_0.png" /> Básica Alternativa - Avanzado<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_1.png" /> Básica Alternativa - Inicial e Intermedio<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_2.png" /> Básica Especial - Inicial<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_3.png" /> Básica Especial - Primaria<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_4.png" /> Básica Especial - PRITE<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_5.png" /> Escuela Superior Pedagógica<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_6.png" /> Inicial - Cuna<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_7.png" /> Inicial - Cuna Jardín<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_8.png" /> Inicial - Jardín<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_9.png" /> Inicial No Escolarizado<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_10.png" /> Instancia de Apoyo<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_11.png" /> Primaria<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_12.png" /> Secundaria<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_13.png" /> Superior Formación Artística<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_14.png" /> Superior Pedagógica<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_15.png" /> Superior Tecnológica<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_16.png" /> Técnico Productiva - CETPRO<br />\
    <img src="styles/legend/IEEPUNOlistado_iiee_4_17.png" /> <br />' });

lyr_OSMStandard_0.setVisible(true);lyr_Provincia_PunoProv_Puno_1.setVisible(true);lyr_Rios_Quebradas_2.setVisible(true);lyr_RVD_Eje_3.setVisible(true);lyr_IEEPUNOlistado_iiee_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_Provincia_PunoProv_Puno_1,lyr_Rios_Quebradas_2,lyr_RVD_Eje_3,lyr_IEEPUNOlistado_iiee_4];
lyr_Provincia_PunoProv_Puno_1.set('fieldAliases', {'fid': 'fid', 'COUNT': 'COUNT', 'FIRST_IDPR': 'FIRST_IDPR', 'NOMBPROV': 'NOMBRE DE PROVINCIA', 'FIRST_NOMB': 'FIRST_NOMB', 'LAST_DCTO': 'LAST_DCTO', 'LAST_LEY': 'LAST_LEY', 'FIRST_FECH': 'FIRST_FECH', 'LAST_FECHA': 'LAST_FECHA', 'MIN_SHAPE_': 'MIN_SHAPE_', 'ha': 'ha', 'hiper_web': 'hiper_web', 'hiper_imagen': 'hiper_imagen', 'hiper_video': 'hiper_video', });
lyr_Rios_Quebradas_2.set('fieldAliases', {'Rasgo_Prin': 'Rasgo_Prin', 'Rasgo_Secu': 'Rasgo_Secu', 'Nombre': 'Nombre', 'Longitud': 'Longitud', });
lyr_RVD_Eje_3.set('fieldAliases', {'RODADURA': 'RODADURA', 'COD_DS11': 'COD_DS11', 'COD_DS12': 'COD_DS12', 'TRAY_DS12': 'TRAY_DS12', 'TRAY_DS11': 'TRAY_DS11', 'UBIGEO': 'UBIGEO', 'DEP': 'DEP', 'PROV': 'PROV', 'COD_DEP': 'COD_DEP', 'COD_PROV': 'COD_PROV', 'LONG_KM': 'LONG_KM', 'OBS': 'OBS', 'SENTIDO': 'SENTIDO', 'BASE': 'BASE', 'DATA': 'DATA', 'FECHA_ACTU': 'FECHA_ACTU', 'FUENTE': 'FUENTE', 'COD_RODADU': 'COD_RODADU', 'NOMBDIST': 'NOMBDIST', 'CAPITAL': 'CAPITAL', });
lyr_IEEPUNOlistado_iiee_4.set('fieldAliases', {'Código Modular': 'Código Modular', 'Anexo': 'Anexo', 'Nombre de SS.EE.': 'Nombre de SS.EE.', 'Ubigeo': 'Ubigeo', 'Departamento': 'Departamento', 'Provincia': 'Provincia', 'Distrito': 'Distrito', 'Código DRE/UGEL': 'Código DRE/UGEL', 'DRE / UGEL': 'DRE / UGEL', 'Centro Poblado': 'Centro Poblado', 'Código Centro Poblado': 'Código Centro Poblado', 'Código Local': 'Código Local', 'Dirección': 'Dirección', 'Nivel / Modalidad': 'Nivel / Modalidad', 'Gestion / Dependencia': 'Gestion / Dependencia', 'Altitud': 'Altitud', 'Fuente de coordenadas': 'Fuente de coordenadas', });
lyr_Provincia_PunoProv_Puno_1.set('fieldImages', {'fid': 'TextEdit', 'COUNT': 'TextEdit', 'FIRST_IDPR': 'TextEdit', 'NOMBPROV': 'TextEdit', 'FIRST_NOMB': 'TextEdit', 'LAST_DCTO': 'TextEdit', 'LAST_LEY': 'TextEdit', 'FIRST_FECH': 'TextEdit', 'LAST_FECHA': 'TextEdit', 'MIN_SHAPE_': 'TextEdit', 'ha': 'TextEdit', 'hiper_web': 'TextEdit', 'hiper_imagen': 'TextEdit', 'hiper_video': 'TextEdit', });
lyr_Rios_Quebradas_2.set('fieldImages', {'Rasgo_Prin': 'TextEdit', 'Rasgo_Secu': 'TextEdit', 'Nombre': 'TextEdit', 'Longitud': 'TextEdit', });
lyr_RVD_Eje_3.set('fieldImages', {'RODADURA': 'TextEdit', 'COD_DS11': 'TextEdit', 'COD_DS12': 'TextEdit', 'TRAY_DS12': 'TextEdit', 'TRAY_DS11': 'TextEdit', 'UBIGEO': 'TextEdit', 'DEP': 'TextEdit', 'PROV': 'TextEdit', 'COD_DEP': 'TextEdit', 'COD_PROV': 'TextEdit', 'LONG_KM': 'TextEdit', 'OBS': 'TextEdit', 'SENTIDO': 'TextEdit', 'BASE': 'TextEdit', 'DATA': 'TextEdit', 'FECHA_ACTU': 'TextEdit', 'FUENTE': 'TextEdit', 'COD_RODADU': 'TextEdit', 'NOMBDIST': 'TextEdit', 'CAPITAL': 'TextEdit', });
lyr_IEEPUNOlistado_iiee_4.set('fieldImages', {'Código Modular': 'TextEdit', 'Anexo': 'TextEdit', 'Nombre de SS.EE.': 'TextEdit', 'Ubigeo': 'TextEdit', 'Departamento': 'TextEdit', 'Provincia': 'TextEdit', 'Distrito': 'TextEdit', 'Código DRE/UGEL': 'TextEdit', 'DRE / UGEL': 'TextEdit', 'Centro Poblado': 'TextEdit', 'Código Centro Poblado': 'TextEdit', 'Código Local': 'TextEdit', 'Dirección': 'TextEdit', 'Nivel / Modalidad': 'TextEdit', 'Gestion / Dependencia': 'TextEdit', 'Altitud': 'TextEdit', 'Fuente de coordenadas': 'TextEdit', });
lyr_Provincia_PunoProv_Puno_1.set('fieldLabels', {'fid': 'header label - always visible', 'COUNT': 'header label - always visible', 'FIRST_IDPR': 'header label - always visible', 'NOMBPROV': 'header label - always visible', 'FIRST_NOMB': 'header label - always visible', 'LAST_DCTO': 'header label - always visible', 'LAST_LEY': 'header label - always visible', 'FIRST_FECH': 'header label - always visible', 'LAST_FECHA': 'header label - always visible', 'MIN_SHAPE_': 'header label - always visible', 'ha': 'header label - always visible', 'hiper_web': 'header label - always visible', 'hiper_imagen': 'header label - always visible', 'hiper_video': 'header label - always visible', });
lyr_Rios_Quebradas_2.set('fieldLabels', {'Rasgo_Prin': 'header label - always visible', 'Rasgo_Secu': 'header label - always visible', 'Nombre': 'header label - always visible', 'Longitud': 'header label - always visible', });
lyr_RVD_Eje_3.set('fieldLabels', {'RODADURA': 'header label - always visible', 'COD_DS11': 'header label - always visible', 'COD_DS12': 'header label - always visible', 'TRAY_DS12': 'header label - always visible', 'TRAY_DS11': 'header label - always visible', 'UBIGEO': 'header label - always visible', 'DEP': 'header label - always visible', 'PROV': 'header label - always visible', 'COD_DEP': 'header label - always visible', 'COD_PROV': 'header label - always visible', 'LONG_KM': 'header label - always visible', 'OBS': 'header label - always visible', 'SENTIDO': 'header label - always visible', 'BASE': 'header label - always visible', 'DATA': 'header label - always visible', 'FECHA_ACTU': 'header label - always visible', 'FUENTE': 'header label - always visible', 'COD_RODADU': 'header label - always visible', 'NOMBDIST': 'header label - always visible', 'CAPITAL': 'header label - always visible', });
lyr_IEEPUNOlistado_iiee_4.set('fieldLabels', {'Código Modular': 'header label - always visible', 'Anexo': 'header label - always visible', 'Nombre de SS.EE.': 'header label - always visible', 'Ubigeo': 'header label - always visible', 'Departamento': 'header label - always visible', 'Provincia': 'header label - always visible', 'Distrito': 'header label - always visible', 'Código DRE/UGEL': 'header label - always visible', 'DRE / UGEL': 'header label - always visible', 'Centro Poblado': 'header label - always visible', 'Código Centro Poblado': 'header label - always visible', 'Código Local': 'header label - always visible', 'Dirección': 'header label - always visible', 'Nivel / Modalidad': 'header label - always visible', 'Gestion / Dependencia': 'header label - always visible', 'Altitud': 'header label - always visible', 'Fuente de coordenadas': 'header label - always visible', });
lyr_IEEPUNOlistado_iiee_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});