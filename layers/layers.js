var wms_layers = [];


        var lyr_GoogleHybrid_0 = new ol.layer.Tile({
            'title': 'Google Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '<a href="https://www.google.at/permissions/geoguidelines/attr-guide.html">Map data ©2015 Google</a>',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Municipios_1 = new ol.format.GeoJSON();
var features_Municipios_1 = format_Municipios_1.readFeatures(json_Municipios_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Municipios_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Municipios_1.addFeatures(features_Municipios_1);
var lyr_Municipios_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Municipios_1, 
                style: style_Municipios_1,
                popuplayertitle: 'Municipios',
                interactive: true,
                title: '<img src="styles/legend/Municipios_1.png" /> Municipios'
            });
var format_FOGO202225_2 = new ol.format.GeoJSON();
var features_FOGO202225_2 = format_FOGO202225_2.readFeatures(json_FOGO202225_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FOGO202225_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FOGO202225_2.addFeatures(features_FOGO202225_2);
var lyr_FOGO202225_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FOGO202225_2, 
                style: style_FOGO202225_2,
                popuplayertitle: 'FOGO 2022 25%',
                interactive: true,
                title: '<img src="styles/legend/FOGO202225_2.png" /> FOGO 2022 25%'
            });
var format_FOGO202325_3 = new ol.format.GeoJSON();
var features_FOGO202325_3 = format_FOGO202325_3.readFeatures(json_FOGO202325_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FOGO202325_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FOGO202325_3.addFeatures(features_FOGO202325_3);
var lyr_FOGO202325_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FOGO202325_3, 
                style: style_FOGO202325_3,
                popuplayertitle: 'FOGO 2023 25%',
                interactive: true,
                title: '<img src="styles/legend/FOGO202325_3.png" /> FOGO 2023 25%'
            });
var format_FOGO202425_4 = new ol.format.GeoJSON();
var features_FOGO202425_4 = format_FOGO202425_4.readFeatures(json_FOGO202425_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_FOGO202425_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_FOGO202425_4.addFeatures(features_FOGO202425_4);
var lyr_FOGO202425_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_FOGO202425_4, 
                style: style_FOGO202425_4,
                popuplayertitle: 'FOGO 2024 25%',
                interactive: true,
                title: '<img src="styles/legend/FOGO202425_4.png" /> FOGO 2024 25%'
            });
var format_TerraIndigena_5 = new ol.format.GeoJSON();
var features_TerraIndigena_5 = format_TerraIndigena_5.readFeatures(json_TerraIndigena_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_TerraIndigena_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_TerraIndigena_5.addFeatures(features_TerraIndigena_5);
var lyr_TerraIndigena_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_TerraIndigena_5, 
                style: style_TerraIndigena_5,
                popuplayertitle: 'Terra Indigena',
                interactive: true,
                title: '<img src="styles/legend/TerraIndigena_5.png" /> Terra Indigena'
            });
var format_UnidadedeConservao_6 = new ol.format.GeoJSON();
var features_UnidadedeConservao_6 = format_UnidadedeConservao_6.readFeatures(json_UnidadedeConservao_6, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_UnidadedeConservao_6 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_UnidadedeConservao_6.addFeatures(features_UnidadedeConservao_6);
var lyr_UnidadedeConservao_6 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_UnidadedeConservao_6, 
                style: style_UnidadedeConservao_6,
                popuplayertitle: 'Unidade de Conservação',
                interactive: true,
                title: '<img src="styles/legend/UnidadedeConservao_6.png" /> Unidade de Conservação'
            });
var group_WEBMAP = new ol.layer.Group({
                                layers: [lyr_Municipios_1,lyr_FOGO202225_2,lyr_FOGO202325_3,lyr_FOGO202425_4,lyr_TerraIndigena_5,lyr_UnidadedeConservao_6,],
                                fold: 'open',
                                title: 'WEB MAP'});
var group_Municpio = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Município'});
var group_Rodovias = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Rodovias'});
var group_TerrasIndgenas = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Terras Indígenas'});
var group_UnidadesdeConservao = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Unidades de Conservação'});

lyr_GoogleHybrid_0.setVisible(true);lyr_Municipios_1.setVisible(true);lyr_FOGO202225_2.setVisible(true);lyr_FOGO202325_3.setVisible(true);lyr_FOGO202425_4.setVisible(true);lyr_TerraIndigena_5.setVisible(true);lyr_UnidadedeConservao_6.setVisible(true);
var layersList = [lyr_GoogleHybrid_0,group_WEBMAP];
lyr_Municipios_1.set('fieldAliases', {'CD_MUN': 'CD_MUN', 'NM_MUN': 'NM_MUN', 'CD_RGI': 'CD_RGI', 'NM_RGI': 'NM_RGI', 'CD_RGINT': 'CD_RGINT', 'NM_RGINT': 'NM_RGINT', 'CD_UF': 'CD_UF', 'NM_UF': 'NM_UF', 'SIGLA_UF': 'SIGLA_UF', 'CD_REGIAO': 'CD_REGIAO', 'NM_REGIAO': 'NM_REGIAO', 'SIGLA_RG': 'SIGLA_RG', 'CD_CONCURB': 'CD_CONCURB', 'NM_CONCURB': 'NM_CONCURB', 'AREA_KM2': 'AREA_KM2', });
lyr_FOGO202225_2.set('fieldAliases', {'DN': 'DN', });
lyr_FOGO202325_3.set('fieldAliases', {'DN': 'DN', });
lyr_FOGO202425_4.set('fieldAliases', {'DN': 'DN', });
lyr_TerraIndigena_5.set('fieldAliases', {'gid': 'gid', 'terrai_cod': 'terrai_cod', 'terrai_nom': 'terrai_nom', 'etnia_nome': 'etnia_nome', 'municipio_': 'municipio_', 'uf_sigla': 'uf_sigla', 'superficie': 'superficie', 'fase_ti': 'fase_ti', 'modalidade': 'modalidade', 'reestudo_t': 'reestudo_t', 'cr': 'cr', 'faixa_fron': 'faixa_fron', 'undadm_cod': 'undadm_cod', 'undadm_nom': 'undadm_nom', 'undadm_sig': 'undadm_sig', 'dominio_un': 'dominio_un', 'data_atual': 'data_atual', 'epsg': 'epsg', });
lyr_UnidadedeConservao_6.set('fieldAliases', {'ID_UC0': 'ID_UC0', 'NOME_UC1': 'NOME_UC1', 'ID_WCMC2': 'ID_WCMC2', 'CATEGORI3': 'CATEGORI3', 'GRUPO4': 'GRUPO4', 'ESFERA5': 'ESFERA5', 'ANO_CRIA6': 'ANO_CRIA6', 'GID7': 'GID7', 'QUALIDAD8': 'QUALIDAD8', 'ATO_LEGA9': 'ATO_LEGA9', 'DT_ULTIM10': 'DT_ULTIM10', 'CODIGO_U11': 'CODIGO_U11', 'NOME_ORG12': 'NOME_ORG12', });
lyr_Municipios_1.set('fieldImages', {'CD_MUN': 'TextEdit', 'NM_MUN': 'TextEdit', 'CD_RGI': 'TextEdit', 'NM_RGI': 'TextEdit', 'CD_RGINT': 'TextEdit', 'NM_RGINT': 'TextEdit', 'CD_UF': 'TextEdit', 'NM_UF': 'TextEdit', 'SIGLA_UF': 'TextEdit', 'CD_REGIAO': 'TextEdit', 'NM_REGIAO': 'TextEdit', 'SIGLA_RG': 'TextEdit', 'CD_CONCURB': 'TextEdit', 'NM_CONCURB': 'TextEdit', 'AREA_KM2': 'TextEdit', });
lyr_FOGO202225_2.set('fieldImages', {'DN': 'Range', });
lyr_FOGO202325_3.set('fieldImages', {'DN': 'Range', });
lyr_FOGO202425_4.set('fieldImages', {'DN': 'Range', });
lyr_TerraIndigena_5.set('fieldImages', {'gid': 'Range', 'terrai_cod': 'Range', 'terrai_nom': 'TextEdit', 'etnia_nome': 'TextEdit', 'municipio_': 'TextEdit', 'uf_sigla': 'TextEdit', 'superficie': 'TextEdit', 'fase_ti': 'TextEdit', 'modalidade': 'TextEdit', 'reestudo_t': 'TextEdit', 'cr': 'TextEdit', 'faixa_fron': 'TextEdit', 'undadm_cod': 'TextEdit', 'undadm_nom': 'TextEdit', 'undadm_sig': 'TextEdit', 'dominio_un': 'TextEdit', 'data_atual': 'TextEdit', 'epsg': 'Range', });
lyr_UnidadedeConservao_6.set('fieldImages', {'ID_UC0': 'TextEdit', 'NOME_UC1': 'TextEdit', 'ID_WCMC2': 'TextEdit', 'CATEGORI3': 'TextEdit', 'GRUPO4': 'TextEdit', 'ESFERA5': 'TextEdit', 'ANO_CRIA6': 'TextEdit', 'GID7': 'TextEdit', 'QUALIDAD8': 'TextEdit', 'ATO_LEGA9': 'TextEdit', 'DT_ULTIM10': 'TextEdit', 'CODIGO_U11': 'TextEdit', 'NOME_ORG12': 'TextEdit', });
lyr_Municipios_1.set('fieldLabels', {'CD_MUN': 'inline label - always visible', 'NM_MUN': 'inline label - always visible', 'CD_RGI': 'no label', 'NM_RGI': 'no label', 'CD_RGINT': 'no label', 'NM_RGINT': 'no label', 'CD_UF': 'no label', 'NM_UF': 'no label', 'SIGLA_UF': 'no label', 'CD_REGIAO': 'no label', 'NM_REGIAO': 'no label', 'SIGLA_RG': 'no label', 'CD_CONCURB': 'no label', 'NM_CONCURB': 'no label', 'AREA_KM2': 'inline label - always visible', });
lyr_FOGO202225_2.set('fieldLabels', {'DN': 'no label', });
lyr_FOGO202325_3.set('fieldLabels', {'DN': 'no label', });
lyr_FOGO202425_4.set('fieldLabels', {'DN': 'no label', });
lyr_TerraIndigena_5.set('fieldLabels', {'gid': 'no label', 'terrai_cod': 'inline label - always visible', 'terrai_nom': 'inline label - always visible', 'etnia_nome': 'inline label - always visible', 'municipio_': 'no label', 'uf_sigla': 'no label', 'superficie': 'no label', 'fase_ti': 'no label', 'modalidade': 'no label', 'reestudo_t': 'no label', 'cr': 'no label', 'faixa_fron': 'no label', 'undadm_cod': 'no label', 'undadm_nom': 'no label', 'undadm_sig': 'no label', 'dominio_un': 'no label', 'data_atual': 'no label', 'epsg': 'no label', });
lyr_UnidadedeConservao_6.set('fieldLabels', {'ID_UC0': 'inline label - always visible', 'NOME_UC1': 'inline label - always visible', 'ID_WCMC2': 'no label', 'CATEGORI3': 'inline label - always visible', 'GRUPO4': 'no label', 'ESFERA5': 'no label', 'ANO_CRIA6': 'inline label - always visible', 'GID7': 'no label', 'QUALIDAD8': 'no label', 'ATO_LEGA9': 'inline label - always visible', 'DT_ULTIM10': 'no label', 'CODIGO_U11': 'inline label - always visible', 'NOME_ORG12': 'no label', });
lyr_UnidadedeConservao_6.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});