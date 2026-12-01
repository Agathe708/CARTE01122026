var wms_layers = [];

var format_Regions_Indicateurs_0 = new ol.format.GeoJSON();
var features_Regions_Indicateurs_0 = format_Regions_Indicateurs_0.readFeatures(json_Regions_Indicateurs_0, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Regions_Indicateurs_0 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Regions_Indicateurs_0.addFeatures(features_Regions_Indicateurs_0);
var lyr_Regions_Indicateurs_0 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Regions_Indicateurs_0, 
                style: style_Regions_Indicateurs_0,
                popuplayertitle: 'Regions_Indicateurs',
                interactive: true,
    title: 'Regions_Indicateurs<br />\
    <img src="styles/legend/Regions_Indicateurs_0_0.png" /> 18,4 - 25<br />\
    <img src="styles/legend/Regions_Indicateurs_0_1.png" /> 25 - 30,0<br />\
    <img src="styles/legend/Regions_Indicateurs_0_2.png" /> 30,0 - 45<br />\
    <img src="styles/legend/Regions_Indicateurs_0_3.png" /> 45 - 60<br />\
    <img src="styles/legend/Regions_Indicateurs_0_4.png" /> 60,0 - 70<br />' });
var format_DRENA_Points_1 = new ol.format.GeoJSON();
var features_DRENA_Points_1 = format_DRENA_Points_1.readFeatures(json_DRENA_Points_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DRENA_Points_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DRENA_Points_1.addFeatures(features_DRENA_Points_1);
var lyr_DRENA_Points_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DRENA_Points_1, 
                style: style_DRENA_Points_1,
                popuplayertitle: 'DRENA_Points',
                interactive: true,
    title: 'DRENA_Points<br />\
    <img src="styles/legend/DRENA_Points_1_0.png" /> 8<br />\
    <img src="styles/legend/DRENA_Points_1_1.png" /> 152<br />\
    <img src="styles/legend/DRENA_Points_1_2.png" /> 250<br />' });

lyr_Regions_Indicateurs_0.setVisible(true);lyr_DRENA_Points_1.setVisible(true);
var layersList = [lyr_Regions_Indicateurs_0,lyr_DRENA_Points_1];
lyr_Regions_Indicateurs_0.set('fieldAliases', {'REGION': 'REGION', 'DISTRICT': 'DISTRICT', 'NB_DRENA': 'NB_DRENA', 'DRENA_LST': 'DRENA_LST', 'ECOL_PRIM': 'ECOL_PRIM', 'ECOL_CANT': 'ECOL_CANT', 'ECOL_SANS': 'ECOL_SANS', 'EL_F': 'EL_F', 'REP_F': 'REP_F', 'EL_G': 'EL_G', 'REP_G': 'REP_G', 'TX_CANT': 'TX_CANT', 'TX_REP_F': 'TX_REP_F', 'TX_REP_G': 'TX_REP_G', 'ECART_FG': 'ECART_FG', 'CL_TX': 'CL_TX', 'CL_EC': 'CL_EC', 'DONNEE': 'DONNEE', });
lyr_DRENA_Points_1.set('fieldAliases', {'DRENA': 'DRENA', 'REGION': 'REGION', 'LON': 'LON', 'LAT': 'LAT', 'X_SRC': 'X_SRC', 'Y_SRC': 'Y_SRC', 'STAT_COORD': 'STAT_COORD', 'ANNEE': 'ANNEE', 'STATUT': 'STATUT', 'NB_ETAB': 'NB_ETAB', 'ECOL_PRIM': 'ECOL_PRIM', 'ECOL_CANT': 'ECOL_CANT', 'ECOL_SANS': 'ECOL_SANS', 'TX_CANT': 'TX_CANT', 'EL_F': 'EL_F', 'REP_F': 'REP_F', 'EL_G': 'EL_G', 'REP_G': 'REP_G', 'TX_REP_F': 'TX_REP_F', 'TX_REP_G': 'TX_REP_G', 'ECART_FG': 'ECART_FG', 'DIAM_MM': 'DIAM_MM', 'DIAM12': 'DIAM12', });
lyr_Regions_Indicateurs_0.set('fieldImages', {'REGION': 'TextEdit', 'DISTRICT': 'TextEdit', 'NB_DRENA': 'TextEdit', 'DRENA_LST': 'TextEdit', 'ECOL_PRIM': 'TextEdit', 'ECOL_CANT': 'TextEdit', 'ECOL_SANS': 'TextEdit', 'EL_F': 'TextEdit', 'REP_F': 'TextEdit', 'EL_G': 'TextEdit', 'REP_G': 'TextEdit', 'TX_CANT': 'TextEdit', 'TX_REP_F': 'TextEdit', 'TX_REP_G': 'TextEdit', 'ECART_FG': 'TextEdit', 'CL_TX': 'TextEdit', 'CL_EC': 'TextEdit', 'DONNEE': 'TextEdit', });
lyr_DRENA_Points_1.set('fieldImages', {'DRENA': 'TextEdit', 'REGION': 'TextEdit', 'LON': 'TextEdit', 'LAT': 'TextEdit', 'X_SRC': 'TextEdit', 'Y_SRC': 'TextEdit', 'STAT_COORD': 'TextEdit', 'ANNEE': 'TextEdit', 'STATUT': 'TextEdit', 'NB_ETAB': 'TextEdit', 'ECOL_PRIM': 'TextEdit', 'ECOL_CANT': 'TextEdit', 'ECOL_SANS': 'TextEdit', 'TX_CANT': 'TextEdit', 'EL_F': 'TextEdit', 'REP_F': 'TextEdit', 'EL_G': 'TextEdit', 'REP_G': 'TextEdit', 'TX_REP_F': 'TextEdit', 'TX_REP_G': 'TextEdit', 'ECART_FG': 'TextEdit', 'DIAM_MM': 'TextEdit', 'DIAM12': 'TextEdit', });
lyr_Regions_Indicateurs_0.set('fieldLabels', {'REGION': 'hidden field', 'DISTRICT': 'hidden field', 'NB_DRENA': 'hidden field', 'DRENA_LST': 'hidden field', 'ECOL_PRIM': 'hidden field', 'ECOL_CANT': 'hidden field', 'ECOL_SANS': 'hidden field', 'EL_F': 'hidden field', 'REP_F': 'hidden field', 'EL_G': 'hidden field', 'REP_G': 'hidden field', 'TX_CANT': 'inline label - always visible', 'TX_REP_F': 'hidden field', 'TX_REP_G': 'hidden field', 'ECART_FG': 'hidden field', 'CL_TX': 'hidden field', 'CL_EC': 'hidden field', 'DONNEE': 'hidden field', });
lyr_DRENA_Points_1.set('fieldLabels', {'DRENA': 'inline label - always visible', 'REGION': 'inline label - always visible', 'LON': 'hidden field', 'LAT': 'hidden field', 'X_SRC': 'hidden field', 'Y_SRC': 'hidden field', 'STAT_COORD': 'hidden field', 'ANNEE': 'hidden field', 'STATUT': 'hidden field', 'NB_ETAB': 'hidden field', 'ECOL_PRIM': 'hidden field', 'ECOL_CANT': 'hidden field', 'ECOL_SANS': 'inline label - always visible', 'TX_CANT': 'hidden field', 'EL_F': 'hidden field', 'REP_F': 'hidden field', 'EL_G': 'hidden field', 'REP_G': 'hidden field', 'TX_REP_F': 'hidden field', 'TX_REP_G': 'hidden field', 'ECART_FG': 'hidden field', 'DIAM_MM': 'hidden field', 'DIAM12': 'hidden field', });
lyr_DRENA_Points_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});