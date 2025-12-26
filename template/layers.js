mapboxgl.accessToken = 'pk.eyJ1Ijoic2FyaW0yNDAiLCJhIjoiY2xxbnZhbGNtMWNtZzJrcDl2amk5bndjbiJ9.K-VQe8qVvIij9URoQR0WaA';

//______________________________________________________________________________________________________

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    // style: 'mapbox://styles/mapbox/satellite-streets-v12',
    projection: 'mercator',
    zoom: 2,
    center: [30.3753, 69.3451]
});

const nav = new mapboxgl.NavigationControl();
map.addControl(nav, 'top-right');

const layers = [
    { id: 'flood1-3', layer: 'sumAL41EGE',label:'Flood (1-3 Days)' },
    { id: 'flood4-10', layer: 'sumAL42EGE', label: 'Flood (4-10 Days)' },
    { id: 'flood11-30', layer: 'sumAL43EGE', label: 'Flood (11-30 Days)' },
    { id: 'precip50', layer: 'EGE_probRgt50', label: 'Precipitation (50mm)' },
    { id: 'precip150', layer: 'EGE_probRgt150', label: 'Precipitation (150mm)' },
    { id: 'precip300', layer: 'EGE_probRgt300', label: 'Precipitation (300mm)' },
    { id: 'temp', layer: 'temp', label: 'Temperature Anomaly' },
    { id: 'snowcover', layer: 'snowCoverInstAnomaly', label: 'Snow Cover Anomaly' },
    { id: 'major-basins', layer: 'MajorRiverBasins', label: 'Major River Basins' },
    { id: 'major-rivers', layer: 'MajorRivers1', label: 'Major Rivers' },
    { id: 'lakes-resevoirs', layer: 'GlofasLakesReservoirs', label: 'Lakes & Resevoirs' }
];
const camsT850Layers = [
    { id: 'cams_t850_public_one', sourceId: 'cams_t850_public_one', date: getNextNDays(0, "short"), opacity: 1 },
];
const tropicalStormLayers = [
    { id: 't_Storm_one', sourceId: 't_Storm_one', date: getNextNDays(0, "short"), opacity: 1 },
    { id: 't_Storm_two', sourceId: 't_Storm_two', date: getNextNDays(1, "short"), opacity: 1 },
    { id: 't_Storm_three', sourceId: 't_Storm_three', date: getNextNDays(2, "short"), opacity: 1 },
    { id: 't_Storm_four', sourceId: 't_Storm_four', date: getNextNDays(3, "short"), opacity: 1 },
    { id: 't_Storm_five', sourceId: 't_Storm_five', date: getNextNDays(4, "short"), opacity: 1 },
    { id: 't_Storm_six', sourceId: 't_Storm_six', date: getNextNDays(5, "short"), opacity: 1 },
    { id: 't_Storm_seven', sourceId: 't_Storm_seven', date: getNextNDays(6, "short"), opacity: 1 },
    { id: 't_Storm_eight', sourceId: 't_Storm_eight', date: getNextNDays(7, "short"), opacity: 1 },
    { id: 't_Storm_nine', sourceId: 't_Storm_nine', date: getNextNDays(8, "short"), opacity: 1 },

];
const ecmwfLightningLayers = [
    { id: 'ecmwf_lightning_one', sourceId: 'ecmwf_lightning_one', date: getNextNDays(0, "short"), opacity: 1 },
    // { id: 'ecmwf_lightning_two', sourceId: 'ecmwf_lightning_two', date: getNextNDays(1, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_three', sourceId: 'ecmwf_lightning_three', date: getNextNDays(2, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_four', sourceId: 'ecmwf_lightning_four', date: getNextNDays(3, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_five', sourceId: 'ecmwf_lightning_five', date: getNextNDays(4, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_six', sourceId: 'ecmwf_lightning_six', date: getNextNDays(5, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_seven', sourceId: 'ecmwf_lightning_seven', date: getNextNDays(6, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_eight', sourceId: 'ecmwf_lightning_eight', date: getNextNDays(7, "short"), opacity: 0 },
    // { id: 'ecmwf_lightning_nine', sourceId: 'ecmwf_lightning_nine', date: getNextNDays(8, "short"), opacity: 0 },
];


map.on('style.load', () => {
    layers.forEach(({ id, layer }) => addGlofasLayer(id, layer));

    const firstSymbolLayer = map.getStyle().layers.find(layer => layer.type === 'symbol');
    camsT850Layers.forEach(layer => {
        // Add sources
        map.addSource(layer.sourceId, {
            type: 'raster',
            tiles: [
                `https://eccharts.ecmwf.int/wms/?token=public&SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&FORMAT=image/png&TRANSPARENT=true&WIDTH=256&HEIGHT=256&CRS=EPSG:3857&BBOX={bbox-epsg-3857}&LAYERS=t850_public&TIME=${layer.date}T00:00:00Z`
            ]
        });
        
        // Add layers
        map.addLayer({
            id: layer.id,
            type: 'raster',
            source: layer.sourceId,
            layout: { 
                visibility: 'none' 
            }
        }, firstSymbolLayer ? firstSymbolLayer.id : undefined);
    });
    tropicalStormLayers.forEach(layer => {
        // Add sources
        map.addSource(layer.sourceId, {
            type: 'raster',
            tiles: [
                `https://eccharts.ecmwf.int/wms/?token=public&SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&FORMAT=image/png&TRANSPARENT=true&WIDTH=256&HEIGHT=256&CRS=EPSG:3857&BBOX={bbox-epsg-3857}&LAYERS=genesis_td&TIME=${layer.date}T00:00:00Z`
            ]
        });
        
        // Add layers
        map.addLayer({
            id: layer.id,
            type: 'raster',
            source: layer.sourceId,
            layout: { 
                visibility: 'none' 
            }
        }, firstSymbolLayer ? firstSymbolLayer.id : undefined);
    });
    ecmwfLightningLayers.forEach(layer => {
        // Add sources
        map.addSource(layer.sourceId, {
            type: 'raster',
            tiles: [
                `https://ies-ows.jrc.ec.europa.eu/gwis?service=WMS&request=GetMap&layers=ecmwf.extra.lightning&version=1.3.0&format=image/png&transparent=true&width=256&height=256&crs=EPSG:3857&bbox={bbox-epsg-3857}&TIME=${layer.date}T00:00:00Z`
            ]
        });
        
        map.addLayer({
            id: layer.id,
            type: 'raster',
            source: layer.sourceId,
            layout: { 
                visibility: 'none' 
            }
        }, firstSymbolLayer ? firstSymbolLayer.id : undefined);
    });
    map.setFog({});
});



//________________________________________________________________________________________________________

document.addEventListener('DOMContentLoaded', () => {
    const toggleSidebarBtn = document.getElementById('toggle-sidebar-btn');
    const sidebar = document.getElementById('sidebar');
    const legendContainer = document.getElementById('legend-container');

    toggleSidebarBtn.addEventListener('click', () => {
        sidebar.classList.toggle('hidden');
        sidebar.classList.toggle('visible');
    });

    layers.forEach(({ id, layer, label }) => {
        const checkbox = document.getElementById(id);
        checkbox.addEventListener('change', () => {
            if (checkbox.checked) {
                map.setLayoutProperty(id, 'visibility', 'visible');
                addLegend(id, layer,label);
            } else {
                map.setLayoutProperty(id, 'visibility', 'none');
                removeLegend(id);
            }
        });
    });

    function addLegend(id, layer, label) {
        const legendUrl = `https://ows.globalfloods.eu/glofas-ows/ows.py?version=1.3.0&service=WMS&request=GetLegendGraphic&sld_version=1.1.0&layer=${layer}&format=image/png&STYLE=default`;
        const legendElement = document.createElement('div');
        legendElement.id = `${id}-legend`;
        legendElement.className = 'legend';
        legendElement.innerHTML = `
            <p>${label}</p>
            <img class="legend" src="${legendUrl}" alt="${id} legend">
        `;
        legendContainer.appendChild(legendElement);
    }

    function removeLegend(id) {
        const legendElement = document.getElementById(`${id}-legend`);
        if (legendElement) {
            legendContainer.removeChild(legendElement);
        }
    }
});

//________________________________________________________________________________________________________

const toggleViewBtn = document.getElementById('view-btn-3D');
let is3D = false;

toggleViewBtn.addEventListener('click', () => {
    if (is3D) {
        map.easeTo({ pitch: 0, bearing: 0, zoom:2 });
        is3D = false;
        toggleViewBtn.innerText = '3D';
    } else {
        map.easeTo({ pitch: 70, bearing: 60, zoom:5, exaggeration:2.5 });
        is3D = true;
        toggleViewBtn.innerText = '2D';
    }
});


//________________________________________________________________________________________________________

// At low zooms, complete a revolution every two minutes.
const secondsPerRevolution = 120;
// Above zoom level 5, do not rotate.
const maxSpinZoom = 5;
// Rotate at intermediate speeds between zoom levels 3 and 5.
const slowSpinZoom = 3;

let userInteracting = false;
let spinEnabled = true;

function spinGlobe() {
    const zoom = map.getZoom();
    if (spinEnabled && !userInteracting && zoom < maxSpinZoom) {
        let distancePerSecond = 360 / secondsPerRevolution;
        if (zoom > slowSpinZoom) {
            const zoomDif = (maxSpinZoom - zoom) / (maxSpinZoom - slowSpinZoom);
            distancePerSecond *= zoomDif;
        }
        const center = map.getCenter();
        center.lng -= distancePerSecond;
        map.easeTo({ center, duration: 1000, easing: (n) => n });
    }
}

map.on('mousedown', () => { userInteracting = true; });
map.on('mouseup', () => { userInteracting = false; spinGlobe(); });
map.on('dragend', () => { userInteracting = false; spinGlobe(); });
map.on('pitchend', () => { userInteracting = false; spinGlobe(); });
map.on('rotateend', () => { userInteracting = false; spinGlobe(); });
map.on('moveend', () => { spinGlobe(); });

document.getElementById('btn-spin').addEventListener('click', (e) => {
    spinEnabled = !spinEnabled;
    if (spinEnabled) {
        spinGlobe();
        e.target.innerHTML = 'Pause rotation';
    } else {
        map.stop();
        e.target.innerHTML = 'Resume rotation';
    }
});

spinGlobe();

//________________________________________________________________________________________________________
document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('temp850');
    checkbox.addEventListener('change', function() {
        const legendContainer = document.getElementById('legend-container');
        const imageUrl = "https://eccharts.ecmwf.int/streaming/20240806-0630/77/legend-worker-commands-5f94cc8d68-7x56x-6fe5cac1a363ec1525f54343b6cc9fd8-Sas3Zf.png";

        if (this.checked) {
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = "Temperature Legend";
            img.id = "temp850-legend";
            legendContainer.appendChild(img);
        } else {
            const img = document.getElementById('temp850-legend');
            if (img) {
                legendContainer.removeChild(img);
            }
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const checkbox = document.getElementById('t_hazard');
    checkbox.addEventListener('change', function() {
        const legendContainer = document.getElementById('legend-container');
        const imageUrl = "data/pr-legend.png";

        if (this.checked) {
            // Create and append span element
            const span = document.createElement('span');
            span.id = "t_Storm-span";
            span.textContent = "Lightning Probability";
            legendContainer.appendChild(span);
            
            // Create and append image element
            const img = document.createElement('img');
            img.src = imageUrl;
            img.alt = "Tropical Storm Probability Legend";
            img.id = "t_Storm-legend";
            legendContainer.appendChild(img);


        } else {
            // Remove image element
            const img = document.getElementById('t_Storm-legend');
            if (img) {
                legendContainer.removeChild(img);
            }

            // Remove span element
            const span = document.getElementById('t_Storm-span');
            if (span) {
                legendContainer.removeChild(span);
            }
        }
    });
});
