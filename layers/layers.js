var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_SubcuencasMaipo_1 = new ol.format.GeoJSON();
var features_SubcuencasMaipo_1 = format_SubcuencasMaipo_1.readFeatures(json_SubcuencasMaipo_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_SubcuencasMaipo_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_SubcuencasMaipo_1.addFeatures(features_SubcuencasMaipo_1);
var lyr_SubcuencasMaipo_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_SubcuencasMaipo_1, 
                style: style_SubcuencasMaipo_1,
                popuplayertitle: 'Subcuencas Maipo',
                interactive: true,
                title: '<img src="styles/legend/SubcuencasMaipo_1.png" /> Subcuencas Maipo'
            });
var format_ReginMetropolitana_2 = new ol.format.GeoJSON();
var features_ReginMetropolitana_2 = format_ReginMetropolitana_2.readFeatures(json_ReginMetropolitana_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ReginMetropolitana_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ReginMetropolitana_2.addFeatures(features_ReginMetropolitana_2);
var lyr_ReginMetropolitana_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ReginMetropolitana_2, 
                style: style_ReginMetropolitana_2,
                popuplayertitle: 'Región Metropolitana',
                interactive: false,
                title: '<img src="styles/legend/ReginMetropolitana_2.png" /> Región Metropolitana'
            });
var format_ComunadeSantiago_3 = new ol.format.GeoJSON();
var features_ComunadeSantiago_3 = format_ComunadeSantiago_3.readFeatures(json_ComunadeSantiago_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ComunadeSantiago_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ComunadeSantiago_3.addFeatures(features_ComunadeSantiago_3);
var lyr_ComunadeSantiago_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ComunadeSantiago_3, 
                style: style_ComunadeSantiago_3,
                popuplayertitle: 'Comuna de Santiago',
                interactive: false,
                title: '<img src="styles/legend/ComunadeSantiago_3.png" /> Comuna de Santiago'
            });
var format_Redhidrogrfica_4 = new ol.format.GeoJSON();
var features_Redhidrogrfica_4 = format_Redhidrogrfica_4.readFeatures(json_Redhidrogrfica_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Redhidrogrfica_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Redhidrogrfica_4.addFeatures(features_Redhidrogrfica_4);
var lyr_Redhidrogrfica_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Redhidrogrfica_4, 
                style: style_Redhidrogrfica_4,
                popuplayertitle: 'Red hidrográfica',
                interactive: true,
                title: '<img src="styles/legend/Redhidrogrfica_4.png" /> Red hidrográfica'
            });
var format_ZonasCriticas_5 = new ol.format.GeoJSON();
var features_ZonasCriticas_5 = format_ZonasCriticas_5.readFeatures(json_ZonasCriticas_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonasCriticas_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonasCriticas_5.addFeatures(features_ZonasCriticas_5);
var lyr_ZonasCriticas_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonasCriticas_5, 
                style: style_ZonasCriticas_5,
                popuplayertitle: 'Zonas Criticas',
                interactive: true,
                title: '<img src="styles/legend/ZonasCriticas_5.png" /> Zonas Criticas'
            });
var format_Infraestructura_6 = new ol.format.GeoJSON();
var features_Infraestructura_6 = format_Infraestructura_6.readFeatures(json_Infraestructura_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Infraestructura_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Infraestructura_6.addFeatures(features_Infraestructura_6);
var lyr_Infraestructura_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Infraestructura_6, 
                style: style_Infraestructura_6,
                popuplayertitle: 'Infraestructura',
                interactive: true,
                title: '<img src="styles/legend/Infraestructura_6.png" /> Infraestructura'
            });
var format_ZonasCrticas_7 = new ol.format.GeoJSON();
var features_ZonasCrticas_7 = format_ZonasCrticas_7.readFeatures(json_ZonasCrticas_7, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ZonasCrticas_7 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ZonasCrticas_7.addFeatures(features_ZonasCrticas_7);
var lyr_ZonasCrticas_7 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ZonasCrticas_7, 
                style: style_ZonasCrticas_7,
                popuplayertitle: 'Zonas Críticas',
                interactive: true,
                title: '<img src="styles/legend/ZonasCrticas_7.png" /> Zonas Críticas'
            });
var format_ProyectosPositivos_8 = new ol.format.GeoJSON();
var features_ProyectosPositivos_8 = format_ProyectosPositivos_8.readFeatures(json_ProyectosPositivos_8, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_ProyectosPositivos_8 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_ProyectosPositivos_8.addFeatures(features_ProyectosPositivos_8);
var lyr_ProyectosPositivos_8 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_ProyectosPositivos_8, 
                style: style_ProyectosPositivos_8,
                popuplayertitle: 'Proyectos Positivos',
                interactive: true,
                title: '<img src="styles/legend/ProyectosPositivos_8.png" /> Proyectos Positivos'
            });
var format_Inundaciones_9 = new ol.format.GeoJSON();
var features_Inundaciones_9 = format_Inundaciones_9.readFeatures(json_Inundaciones_9, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Inundaciones_9 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Inundaciones_9.addFeatures(features_Inundaciones_9);
var lyr_Inundaciones_9 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Inundaciones_9, 
                style: style_Inundaciones_9,
                popuplayertitle: 'Inundaciones',
                interactive: true,
                title: '<img src="styles/legend/Inundaciones_9.png" /> Inundaciones'
            });
var format_CortedeaguaBajapresin_10 = new ol.format.GeoJSON();
var features_CortedeaguaBajapresin_10 = format_CortedeaguaBajapresin_10.readFeatures(json_CortedeaguaBajapresin_10, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_CortedeaguaBajapresin_10 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_CortedeaguaBajapresin_10.addFeatures(features_CortedeaguaBajapresin_10);
var lyr_CortedeaguaBajapresin_10 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_CortedeaguaBajapresin_10, 
                style: style_CortedeaguaBajapresin_10,
                popuplayertitle: 'Corte de agua - Baja presión',
                interactive: true,
                title: '<img src="styles/legend/CortedeaguaBajapresin_10.png" /> Corte de agua - Baja presión'
            });
var format_Contaminacin_11 = new ol.format.GeoJSON();
var features_Contaminacin_11 = format_Contaminacin_11.readFeatures(json_Contaminacin_11, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Contaminacin_11 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Contaminacin_11.addFeatures(features_Contaminacin_11);
var lyr_Contaminacin_11 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Contaminacin_11, 
                style: style_Contaminacin_11,
                popuplayertitle: 'Contaminación',
                interactive: true,
                title: '<img src="styles/legend/Contaminacin_11.png" /> Contaminación'
            });
var group_Tallercomunidad = new ol.layer.Group({
                                layers: [lyr_ProyectosPositivos_8,lyr_Inundaciones_9,lyr_CortedeaguaBajapresin_10,lyr_Contaminacin_11,],
                                fold: 'close',
                                title: 'Taller comunidad'});
var group_Tallermunicipalidad = new ol.layer.Group({
                                layers: [lyr_ZonasCriticas_5,lyr_Infraestructura_6,lyr_ZonasCrticas_7,],
                                fold: 'close',
                                title: 'Taller municipalidad'});
var group_CapasBase = new ol.layer.Group({
                                layers: [lyr_SubcuencasMaipo_1,lyr_ReginMetropolitana_2,lyr_ComunadeSantiago_3,lyr_Redhidrogrfica_4,],
                                fold: 'close',
                                title: 'Capas Base'});

lyr_GoogleHybrid_0.setVisible(true);lyr_SubcuencasMaipo_1.setVisible(true);lyr_ReginMetropolitana_2.setVisible(true);lyr_ComunadeSantiago_3.setVisible(true);lyr_Redhidrogrfica_4.setVisible(true);lyr_ZonasCriticas_5.setVisible(true);lyr_Infraestructura_6.setVisible(true);lyr_ZonasCrticas_7.setVisible(true);lyr_ProyectosPositivos_8.setVisible(true);lyr_Inundaciones_9.setVisible(true);lyr_CortedeaguaBajapresin_10.setVisible(true);lyr_Contaminacin_11.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_CapasBase,group_Tallermunicipalidad,group_Tallercomunidad];
lyr_SubcuencasMaipo_1.set('fieldAliases', {'id': 'id', 'OBJECTID': 'OBJECTID', 'ID_IDE': 'ID_IDE', 'REGION': 'REGION', 'FUENTE': 'FUENTE', 'FECHA_ACTU': 'FECHA_ACTU', 'LEVANTAMIE': 'LEVANTAMIE', 'COD_CUEN': 'COD_CUEN', 'COD_SUBC': 'COD_SUBC', 'NOM_SUBC': 'NOM_SUBC', 'COD_REGION': 'COD_REGION', 'COD_REG': 'COD_REG', });
lyr_ReginMetropolitana_2.set('fieldAliases', {'id': 'id', 'fid': 'fid', 'CUT_REG': 'CUT_REG', 'REGION': 'REGION', 'SUPERFICIE': 'SUPERFICIE', });
lyr_ComunadeSantiago_3.set('fieldAliases', {'id': 'id', 'fid': 'fid', 'CUT_REG': 'CUT_REG', 'CUT_PROV': 'CUT_PROV', 'CUT_COM': 'CUT_COM', 'REGION': 'REGION', 'PROVINCIA': 'PROVINCIA', 'COMUNA': 'COMUNA', 'SUPERFICIE': 'SUPERFICIE', });
lyr_Redhidrogrfica_4.set('fieldAliases', {'id': 'id', 'cod_cuen': 'cod_cuen', 'cod_subc': 'cod_subc', 'cod_ssubc': 'cod_ssubc', 'nom_cuen': 'nom_cuen', 'nom_subc': 'nom_subc', 'nom_ssubc': 'nom_ssubc', 'strahler_n': 'strahler_n', 'nombre_bcn': 'nombre_bcn', 'tipo_bcn': 'tipo_bcn', 'nombre_mop': 'nombre_mop', 'tipo_mop': 'tipo_mop', 'direccion': 'direccion', 'shape_leng': 'shape_leng', 'ident': 'ident', });
lyr_ZonasCriticas_5.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'id2': 'id2', 'timestamp2': 'timestamp2', 'begin2': 'begin2', 'end2': 'end2', 'altitudeMode2': 'altitudeMode2', 'tessellate2': 'tessellate2', 'extrude2': 'extrude2', 'visibility2': 'visibility2', 'drawOrder2': 'drawOrder2', 'icon2': 'icon2', 'COL5AFC1853DE3EA2F5': 'COL5AFC1853DE3EA2F5', 'COL5AFC1853DE19B3B9': 'COL5AFC1853DE19B3B9', 'COL5AFC1853DEFF8F85': 'COL5AFC1853DEFF8F85', 'COL5AFC1853DE6790E7': 'COL5AFC1853DE6790E7', 'COL5AFC1853DE6AA209': 'COL5AFC1853DE6AA209', 'COL5AFC1853DE6BEAD5': 'COL5AFC1853DE6BEAD5', 'COL5AFC1853DE67B49C': 'COL5AFC1853DE67B49C', });
lyr_Infraestructura_6.set('fieldAliases', {'id': 'id', 'Name': 'Name', 'description': 'description', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMode': 'altitudeMode', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', 'id2': 'id2', 'timestamp2': 'timestamp2', 'begin2': 'begin2', 'end2': 'end2', 'altitudeMode2': 'altitudeMode2', 'tessellate2': 'tessellate2', 'extrude2': 'extrude2', 'visibility2': 'visibility2', 'drawOrder2': 'drawOrder2', 'icon2': 'icon2', 'COL5AFC1853DE3EA2F5': 'COL5AFC1853DE3EA2F5', 'COL5AFC1853DE19B3B9': 'COL5AFC1853DE19B3B9', 'COL5AFC1853DEFF8F85': 'COL5AFC1853DEFF8F85', 'COL5AFC1853DE6790E7': 'COL5AFC1853DE6790E7', 'COL5AFC1853DE6AA209': 'COL5AFC1853DE6AA209', 'COL5AFC1853DE6BEAD5': 'COL5AFC1853DE6BEAD5', 'COL5AFC1853DE67B49C': 'COL5AFC1853DE67B49C', });
lyr_ZonasCrticas_7.set('fieldAliases', {'id': 'id', 'Obs': 'Obs', });
lyr_ProyectosPositivos_8.set('fieldAliases', {'id': 'id', 'id_obs': 'id_obs', 'Obs': 'Obs', 'Comuna': 'Comuna', 'Origen': 'Origen', });
lyr_Inundaciones_9.set('fieldAliases', {'id': 'id', 'id_obs': 'id_obs', 'Obs': 'Obs', 'Comuna': 'Comuna', 'Origen': 'Origen', });
lyr_CortedeaguaBajapresin_10.set('fieldAliases', {'id': 'id', 'id_obs': 'id_obs', 'Obs': 'Obs', 'Comuna': 'Comuna', 'Origen': 'Origen', });
lyr_Contaminacin_11.set('fieldAliases', {'id': 'id', 'id_obs': 'id_obs', 'Obs': 'Obs', 'Comuna': 'Comuna', 'Origen': 'Origen', });
lyr_SubcuencasMaipo_1.set('fieldImages', {'id': 'TextEdit', 'OBJECTID': 'TextEdit', 'ID_IDE': 'TextEdit', 'REGION': 'TextEdit', 'FUENTE': 'TextEdit', 'FECHA_ACTU': 'DateTime', 'LEVANTAMIE': 'TextEdit', 'COD_CUEN': 'TextEdit', 'COD_SUBC': 'TextEdit', 'NOM_SUBC': 'TextEdit', 'COD_REGION': 'TextEdit', 'COD_REG': 'TextEdit', });
lyr_ReginMetropolitana_2.set('fieldImages', {'id': 'TextEdit', 'fid': 'TextEdit', 'CUT_REG': 'TextEdit', 'REGION': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_ComunadeSantiago_3.set('fieldImages', {'id': 'TextEdit', 'fid': 'TextEdit', 'CUT_REG': 'TextEdit', 'CUT_PROV': 'TextEdit', 'CUT_COM': 'TextEdit', 'REGION': 'TextEdit', 'PROVINCIA': 'TextEdit', 'COMUNA': 'TextEdit', 'SUPERFICIE': 'TextEdit', });
lyr_Redhidrogrfica_4.set('fieldImages', {'id': 'TextEdit', 'cod_cuen': 'TextEdit', 'cod_subc': 'TextEdit', 'cod_ssubc': 'TextEdit', 'nom_cuen': 'TextEdit', 'nom_subc': 'TextEdit', 'nom_ssubc': 'TextEdit', 'strahler_n': 'TextEdit', 'nombre_bcn': 'TextEdit', 'tipo_bcn': 'TextEdit', 'nombre_mop': 'TextEdit', 'tipo_mop': 'TextEdit', 'direccion': 'TextEdit', 'shape_leng': 'TextEdit', 'ident': 'TextEdit', });
lyr_ZonasCriticas_5.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'id2': 'TextEdit', 'timestamp2': 'TextEdit', 'begin2': 'TextEdit', 'end2': 'TextEdit', 'altitudeMode2': 'TextEdit', 'tessellate2': 'Range', 'extrude2': 'Range', 'visibility2': 'Range', 'drawOrder2': 'Range', 'icon2': 'TextEdit', 'COL5AFC1853DE3EA2F5': 'TextEdit', 'COL5AFC1853DE19B3B9': 'TextEdit', 'COL5AFC1853DEFF8F85': 'TextEdit', 'COL5AFC1853DE6790E7': 'TextEdit', 'COL5AFC1853DE6AA209': 'TextEdit', 'COL5AFC1853DE6BEAD5': 'TextEdit', 'COL5AFC1853DE67B49C': 'TextEdit', });
lyr_Infraestructura_6.set('fieldImages', {'id': 'TextEdit', 'Name': 'TextEdit', 'description': 'TextEdit', 'timestamp': 'DateTime', 'begin': 'DateTime', 'end': 'DateTime', 'altitudeMode': 'TextEdit', 'tessellate': 'Range', 'extrude': 'Range', 'visibility': 'Range', 'drawOrder': 'Range', 'icon': 'TextEdit', 'id2': '', 'timestamp2': '', 'begin2': '', 'end2': '', 'altitudeMode2': '', 'tessellate2': '', 'extrude2': '', 'visibility2': '', 'drawOrder2': '', 'icon2': '', 'COL5AFC1853DE3EA2F5': '', 'COL5AFC1853DE19B3B9': '', 'COL5AFC1853DEFF8F85': '', 'COL5AFC1853DE6790E7': '', 'COL5AFC1853DE6AA209': '', 'COL5AFC1853DE6BEAD5': '', 'COL5AFC1853DE67B49C': '', });
lyr_ZonasCrticas_7.set('fieldImages', {'id': 'TextEdit', 'Obs': 'TextEdit', });
lyr_ProyectosPositivos_8.set('fieldImages', {'id': 'TextEdit', 'id_obs': 'TextEdit', 'Obs': 'TextEdit', 'Comuna': 'TextEdit', 'Origen': 'TextEdit', });
lyr_Inundaciones_9.set('fieldImages', {'id': 'TextEdit', 'id_obs': 'TextEdit', 'Obs': 'TextEdit', 'Comuna': 'TextEdit', 'Origen': 'TextEdit', });
lyr_CortedeaguaBajapresin_10.set('fieldImages', {'id': 'TextEdit', 'id_obs': 'TextEdit', 'Obs': 'TextEdit', 'Comuna': 'TextEdit', 'Origen': 'TextEdit', });
lyr_Contaminacin_11.set('fieldImages', {'id': 'TextEdit', 'id_obs': 'TextEdit', 'Obs': 'TextEdit', 'Comuna': 'TextEdit', 'Origen': 'TextEdit', });
lyr_SubcuencasMaipo_1.set('fieldLabels', {'id': 'no label', 'OBJECTID': 'no label', 'ID_IDE': 'no label', 'REGION': 'no label', 'FUENTE': 'no label', 'FECHA_ACTU': 'no label', 'LEVANTAMIE': 'no label', 'COD_CUEN': 'no label', 'COD_SUBC': 'no label', 'NOM_SUBC': 'hidden field', 'COD_REGION': 'no label', 'COD_REG': 'no label', });
lyr_ReginMetropolitana_2.set('fieldLabels', {'id': 'no label', 'fid': 'no label', 'CUT_REG': 'no label', 'REGION': 'no label', 'SUPERFICIE': 'no label', });
lyr_ComunadeSantiago_3.set('fieldLabels', {'id': 'no label', 'fid': 'no label', 'CUT_REG': 'no label', 'CUT_PROV': 'no label', 'CUT_COM': 'no label', 'REGION': 'no label', 'PROVINCIA': 'no label', 'COMUNA': 'no label', 'SUPERFICIE': 'no label', });
lyr_Redhidrogrfica_4.set('fieldLabels', {'id': 'no label', 'cod_cuen': 'no label', 'cod_subc': 'no label', 'cod_ssubc': 'no label', 'nom_cuen': 'no label', 'nom_subc': 'no label', 'nom_ssubc': 'no label', 'strahler_n': 'no label', 'nombre_bcn': 'no label', 'tipo_bcn': 'no label', 'nombre_mop': 'hidden field', 'tipo_mop': 'no label', 'direccion': 'no label', 'shape_leng': 'no label', 'ident': 'no label', });
lyr_ZonasCriticas_5.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - visible with data', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'id2': 'no label', 'timestamp2': 'no label', 'begin2': 'no label', 'end2': 'no label', 'altitudeMode2': 'no label', 'tessellate2': 'no label', 'extrude2': 'no label', 'visibility2': 'no label', 'drawOrder2': 'no label', 'icon2': 'no label', 'COL5AFC1853DE3EA2F5': 'no label', 'COL5AFC1853DE19B3B9': 'no label', 'COL5AFC1853DEFF8F85': 'no label', 'COL5AFC1853DE6790E7': 'no label', 'COL5AFC1853DE6AA209': 'no label', 'COL5AFC1853DE6BEAD5': 'no label', 'COL5AFC1853DE67B49C': 'no label', });
lyr_Infraestructura_6.set('fieldLabels', {'id': 'no label', 'Name': 'inline label - always visible', 'description': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMode': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', 'id2': 'no label', 'timestamp2': 'no label', 'begin2': 'no label', 'end2': 'no label', 'altitudeMode2': 'no label', 'tessellate2': 'no label', 'extrude2': 'no label', 'visibility2': 'no label', 'drawOrder2': 'no label', 'icon2': 'no label', 'COL5AFC1853DE3EA2F5': 'no label', 'COL5AFC1853DE19B3B9': 'no label', 'COL5AFC1853DEFF8F85': 'no label', 'COL5AFC1853DE6790E7': 'no label', 'COL5AFC1853DE6AA209': 'no label', 'COL5AFC1853DE6BEAD5': 'no label', 'COL5AFC1853DE67B49C': 'no label', });
lyr_ZonasCrticas_7.set('fieldLabels', {'id': 'no label', 'Obs': 'inline label - always visible', });
lyr_ProyectosPositivos_8.set('fieldLabels', {'id': 'no label', 'id_obs': 'no label', 'Obs': 'inline label - always visible', 'Comuna': 'inline label - always visible', 'Origen': 'inline label - always visible', });
lyr_Inundaciones_9.set('fieldLabels', {'id': 'no label', 'id_obs': 'no label', 'Obs': 'inline label - always visible', 'Comuna': 'inline label - always visible', 'Origen': 'inline label - always visible', });
lyr_CortedeaguaBajapresin_10.set('fieldLabels', {'id': 'no label', 'id_obs': 'no label', 'Obs': 'inline label - always visible', 'Comuna': 'inline label - always visible', 'Origen': 'inline label - always visible', });
lyr_Contaminacin_11.set('fieldLabels', {'id': 'no label', 'id_obs': 'no label', 'Obs': 'header label - always visible', 'Comuna': 'header label - always visible', 'Origen': 'header label - always visible', });
lyr_Contaminacin_11.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});