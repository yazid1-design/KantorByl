var wms_layers = [];


        var lyr_OpenStreetMap_0 = new ol.layer.Tile({
            'title': 'OpenStreetMap',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_building_1 = new ol.format.GeoJSON();
var features_building_1 = format_building_1.readFeatures(json_building_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_1.addFeatures(features_building_1);
var lyr_building_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_1, 
                style: style_building_1,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_1.png" /> building'
            });
var format_building_2 = new ol.format.GeoJSON();
var features_building_2 = format_building_2.readFeatures(json_building_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_building_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_building_2.addFeatures(features_building_2);
var lyr_building_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_building_2, 
                style: style_building_2,
                popuplayertitle: 'building',
                interactive: true,
                title: '<img src="styles/legend/building_2.png" /> building'
            });

lyr_OpenStreetMap_0.setVisible(true);lyr_building_1.setVisible(true);lyr_building_2.setVisible(true);
var layersList = [lyr_OpenStreetMap_0,lyr_building_1,lyr_building_2];
lyr_building_1.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'building:levels': 'building:levels', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', });
lyr_building_2.set('fieldAliases', {'full_id': 'full_id', 'osm_id': 'osm_id', 'osm_type': 'osm_type', 'building': 'building', 'shop': 'shop', 'addr:street': 'addr:street', 'landuse': 'landuse', 'religion': 'religion', 'amenity': 'amenity', 'name': 'name', 'building:levels': 'building:levels', 'addr:subdistrict': 'addr:subdistrict', 'addr:province': 'addr:province', 'addr:postcode': 'addr:postcode', 'addr:district': 'addr:district', 'addr:country': 'addr:country', });
lyr_building_1.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'building:levels': '', 'addr:subdistrict': '', 'addr:province': '', 'addr:postcode': '', 'addr:district': '', 'addr:country': '', });
lyr_building_2.set('fieldImages', {'full_id': '', 'osm_id': '', 'osm_type': '', 'building': '', 'shop': '', 'addr:street': '', 'landuse': '', 'religion': '', 'amenity': '', 'name': '', 'building:levels': '', 'addr:subdistrict': '', 'addr:province': '', 'addr:postcode': '', 'addr:district': '', 'addr:country': '', });
lyr_building_1.set('fieldLabels', {'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'building': 'inline label - visible with data', 'building:levels': 'inline label - visible with data', 'addr:subdistrict': 'inline label - visible with data', 'addr:province': 'inline label - visible with data', 'addr:postcode': 'inline label - visible with data', 'addr:district': 'inline label - visible with data', 'addr:country': 'inline label - visible with data', });
lyr_building_2.set('fieldLabels', {'full_id': 'hidden field', 'osm_id': 'hidden field', 'osm_type': 'hidden field', 'building': 'inline label - visible with data', 'shop': 'inline label - visible with data', 'addr:street': 'inline label - visible with data', 'landuse': 'hidden field', 'religion': 'hidden field', 'amenity': 'hidden field', 'name': 'inline label - visible with data', 'building:levels': 'inline label - visible with data', 'addr:subdistrict': 'inline label - visible with data', 'addr:province': 'inline label - visible with data', 'addr:postcode': 'inline label - visible with data', 'addr:district': 'inline label - visible with data', 'addr:country': 'inline label - visible with data', });
lyr_building_2.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});