var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_Campus_1 = new ol.format.GeoJSON();
var features_Campus_1 = format_Campus_1.readFeatures(json_Campus_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Campus_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Campus_1.addFeatures(features_Campus_1);
var lyr_Campus_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Campus_1, 
                style: style_Campus_1,
                popuplayertitle: 'Campus',
                interactive: true,
                title: '<img src="styles/legend/Campus_1.png" /> Campus'
            });
var format_Estacionamiento_2 = new ol.format.GeoJSON();
var features_Estacionamiento_2 = format_Estacionamiento_2.readFeatures(json_Estacionamiento_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Estacionamiento_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Estacionamiento_2.addFeatures(features_Estacionamiento_2);
var lyr_Estacionamiento_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Estacionamiento_2, 
                style: style_Estacionamiento_2,
                popuplayertitle: 'Estacionamiento',
                interactive: true,
                title: '<img src="styles/legend/Estacionamiento_2.png" /> Estacionamiento'
            });
var format_Areaverde_3 = new ol.format.GeoJSON();
var features_Areaverde_3 = format_Areaverde_3.readFeatures(json_Areaverde_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areaverde_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areaverde_3.addFeatures(features_Areaverde_3);
var lyr_Areaverde_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areaverde_3, 
                style: style_Areaverde_3,
                popuplayertitle: 'Area verde',
                interactive: true,
                title: '<img src="styles/legend/Areaverde_3.png" /> Area verde'
            });
var format_Areadeportiva_4 = new ol.format.GeoJSON();
var features_Areadeportiva_4 = format_Areadeportiva_4.readFeatures(json_Areadeportiva_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Areadeportiva_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Areadeportiva_4.addFeatures(features_Areadeportiva_4);
var lyr_Areadeportiva_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Areadeportiva_4, 
                style: style_Areadeportiva_4,
                popuplayertitle: 'Area deportiva',
                interactive: true,
                title: '<img src="styles/legend/Areadeportiva_4.png" /> Area deportiva'
            });
var format_UnidadesAcademicas_5 = new ol.format.GeoJSON();
var features_UnidadesAcademicas_5 = format_UnidadesAcademicas_5.readFeatures(json_UnidadesAcademicas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadesAcademicas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadesAcademicas_5.addFeatures(features_UnidadesAcademicas_5);
var lyr_UnidadesAcademicas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadesAcademicas_5, 
                style: style_UnidadesAcademicas_5,
                popuplayertitle: 'Unidades Academicas',
                interactive: true,
                title: '<img src="styles/legend/UnidadesAcademicas_5.png" /> Unidades Academicas'
            });
var format_Edificios_6 = new ol.format.GeoJSON();
var features_Edificios_6 = format_Edificios_6.readFeatures(json_Edificios_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Edificios_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Edificios_6.addFeatures(features_Edificios_6);
var lyr_Edificios_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Edificios_6, 
                style: style_Edificios_6,
                popuplayertitle: 'Edificios',
                interactive: true,
                title: '<img src="styles/legend/Edificios_6.png" /> Edificios'
            });

lyr_GoogleSatellite_0.setVisible(true);lyr_Campus_1.setVisible(true);lyr_Estacionamiento_2.setVisible(true);lyr_Areaverde_3.setVisible(true);lyr_Areadeportiva_4.setVisible(true);lyr_UnidadesAcademicas_5.setVisible(true);lyr_Edificios_6.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_Campus_1,lyr_Estacionamiento_2,lyr_Areaverde_3,lyr_Areadeportiva_4,lyr_UnidadesAcademicas_5,lyr_Edificios_6];
lyr_Campus_1.set('fieldAliases', {'fid': 'fid', 'clave': 'clave', 'nombre': 'nombre', 'descripcion': 'descripcion', 'f_registro': 'f_registro', });
lyr_Estacionamiento_2.set('fieldAliases', {'fid': 'fid', 'clave': 'clave', 'descrip': 'Descripción', 'tipo': 'tipo', 'f_registro': 'Fecha Registro', });
lyr_Areaverde_3.set('fieldAliases', {'fid': 'fid', 'clave': 'clave', 'descrip': 'Descripción', 'tipo': 'tipo', 'f_registro': 'Fecha Registro', });
lyr_Areadeportiva_4.set('fieldAliases', {'fid': 'fid', 'clave': 'clave', 'descrip': 'Descripción', 'tipo': 'tipo', 'f_registro': 'Fecha Registro', });
lyr_UnidadesAcademicas_5.set('fieldAliases', {'fid': 'fid', 'clave': 'clave', 'nombre': 'nombre', 'descripcion': 'descripcion', });
lyr_Edificios_6.set('fieldAliases', {'fid': 'fid', 'clave': 'Clave:', 'nombre': 'Nombre:', 'descripcion': 'Descripción:', 'f_regisro': 'Fecha de actualización:', });
lyr_Campus_1.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'nombre': 'TextEdit', 'descripcion': 'TextEdit', 'f_registro': 'DateTime', });
lyr_Estacionamiento_2.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'descrip': 'TextEdit', 'tipo': 'TextEdit', 'f_registro': 'DateTime', });
lyr_Areaverde_3.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'descrip': 'TextEdit', 'tipo': 'TextEdit', 'f_registro': 'DateTime', });
lyr_Areadeportiva_4.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'descrip': 'TextEdit', 'tipo': 'TextEdit', 'f_registro': 'DateTime', });
lyr_UnidadesAcademicas_5.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'nombre': 'TextEdit', 'descripcion': 'TextEdit', });
lyr_Edificios_6.set('fieldImages', {'fid': 'TextEdit', 'clave': 'TextEdit', 'nombre': 'TextEdit', 'descripcion': 'TextEdit', 'f_regisro': 'DateTime', });
lyr_Campus_1.set('fieldLabels', {'fid': 'no label', 'clave': 'no label', 'nombre': 'no label', 'descripcion': 'no label', 'f_registro': 'no label', });
lyr_Estacionamiento_2.set('fieldLabels', {'fid': 'no label', 'clave': 'no label', 'descrip': 'no label', 'tipo': 'no label', 'f_registro': 'no label', });
lyr_Areaverde_3.set('fieldLabels', {'fid': 'no label', 'clave': 'no label', 'descrip': 'no label', 'tipo': 'no label', 'f_registro': 'no label', });
lyr_Areadeportiva_4.set('fieldLabels', {'fid': 'no label', 'clave': 'no label', 'descrip': 'no label', 'tipo': 'no label', 'f_registro': 'no label', });
lyr_UnidadesAcademicas_5.set('fieldLabels', {'fid': 'no label', 'clave': 'no label', 'nombre': 'no label', 'descripcion': 'no label', });
lyr_Edificios_6.set('fieldLabels', {'fid': 'hidden field', 'clave': 'inline label - always visible', 'nombre': 'inline label - always visible', 'descripcion': 'no label', 'f_regisro': 'inline label - visible with data', });
lyr_Edificios_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});