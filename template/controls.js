document.querySelector('.windy-dir').addEventListener('click', function () {
    var mapContainer = document.getElementById('windy-dir-container');
    if (mapContainer.style.visibility === 'hidden') {
        mapContainer.style.visibility = 'visible';
    } else {
        mapContainer.style.visibility = 'hidden';
    }
});

document.addEventListener('DOMContentLoaded', (event) => {
    const btn = document.getElementById('btn-spin');
    let isPlaying = false;

    btn.addEventListener('click', () => {
        isPlaying = !isPlaying;
        if (isPlaying) {
            btn.innerHTML = '<i class="fa fa-pause"></i> ';
            // Add your logic to start the rotation here
        } else {
            btn.innerHTML = '<i class="fa fa-play"></i> ';
            // Add your logic to pause the rotation here
        }
    });
});
//__________________________________________________________________________________________________________________________________________________________________________________________
// Function to toggle the visibility of the 'flood1-3' layer
function layervisibility(layerId) {
    var visibility = map.getLayoutProperty(layerId, 'visibility');

    if (visibility === 'visible') {
        map.setLayoutProperty(layerId, 'visibility', 'none');
    } else {
        map.setLayoutProperty(layerId, 'visibility', 'visible');
    }
}
//Function for adding glofas layers
function addGlofasLayer(id, layer) {
    map.addSource(id, {
        'type': 'raster',
        'tiles': [
            `https://globalfloods-ows.ecmwf.int/glofas-ows/ows.py?SERVICE=WMS&VERSION=1.3.0&REQUEST=GetMap&BBOX={bbox-epsg-3857}&CRS=EPSG:3857&WIDTH=1439&HEIGHT=602&LAYERS=${layer}&STYLES=&FORMAT=image/png&DPI=96&MAP_RESOLUTION=96&FORMAT_OPTIONS=dpi:96&TRANSPARENT=TRUE`
        ],
        'tileSize': 256
    });

    const firstSymbolLayer = map.getStyle().layers.find(layer => layer.type === 'symbol');
    map.addLayer({
        'id': id,
        'type': 'raster',
        'source': id,
        'paint': { 'raster-opacity': 1 }
    }, firstSymbolLayer ? firstSymbolLayer.id : undefined);

    map.setLayoutProperty(id, 'visibility', 'none');
}

function getNextNDays(days, format = 'YYYY-MM-DD') {
    const now = new Date();
    now.setDate(now.getDate() + days);
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

//___________________________________________________________________________________________________________________________________________
//For Lightning Forecast
document.addEventListener('DOMContentLoaded', () => {
    const timeSlider = document.getElementById('year-slider');
    const playPauseButton = document.getElementById('playPauseButton');
    const labelsContainer = document.querySelector('.year-labels');

    if (!timeSlider || !playPauseButton || !labelsContainer) {
        console.error('Slider, play/pause button, or labels container not found');
        return;
    }

    let isPlaying = false;
    let currentIndex = parseInt(timeSlider.value, 10);
    let playInterval;


    // Function to format date
    function formatDate(dateStr) {
        const date = new Date(dateStr);
        return `${date.getDate()}/${date.getMonth() + 1}`;
    }

    // Function to update year labels
    function updateYearLabels(index) {
        const labels = document.querySelectorAll('.year-label');
        labels.forEach((label, i) => {
            if (i === index) {
                label.classList.add('active'); // Add class for active label (optional)
            } else {
                label.classList.remove('active'); // Remove class for inactive labels (optional)
            }
        });
    }

    // Function to initialize slider labels
    function updateSliderLabels() {
        labelsContainer.innerHTML = '';
        tropicalStormLayers.forEach(layer => {
            const label = document.createElement('span');
            label.className = 'year-label';
            label.textContent = formatDate(layer.date); // Format date as needed
            labelsContainer.appendChild(label);
        });
        document.querySelector('#slider h5').textContent = 'Tropical Cyclone';
    }

    // Function to update the layers based on the slider value
    function updateLayers(index) {
        console.log(`Updating layers for index: ${index}`);
        tropicalStormLayers.forEach((layer, i) => {
            if (i === index) {
                console.log(`Layer ${layer.id}: Visibility visible`);
                map.setLayoutProperty(layer.id, 'visibility', 'visible');
            } else {
                console.log(`Layer ${layer.id}: Visibility none`);
                map.setLayoutProperty(layer.id, 'visibility', 'none');
            }
        });
    }

    // Handle slider input
    timeSlider.addEventListener('input', (e) => {
        currentIndex = parseInt(e.target.value, 10);
        updateLayers(currentIndex);
        updateYearLabels(currentIndex); // Update year labels based on slider
    });

    // Play/pause functionality
    function togglePlayPause() {
        isPlaying = !isPlaying;
        playPauseButton.textContent = isPlaying ? 'Pause' : 'Play';

        if (isPlaying) {
            playInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % tropicalStormLayers.length;
                timeSlider.value = currentIndex;
                updateLayers(currentIndex);
                updateYearLabels(currentIndex);
            }, 1000); // Adjust the interval time as needed
        } else {
            clearInterval(playInterval);
        }
    }

    // Add event listener for the play/pause button
    playPauseButton.addEventListener('click', togglePlayPause);

    // Initialize the layers, slider labels, and set the initial state
    map.on('load', () => {
        updateSliderLabels(); // Initialize slider labels
        updateLayers(currentIndex);
        updateYearLabels(currentIndex);
    });
});


// Function to toggle the visibility of layers
function hideCamsT850Layers(map) {
    tropicalStormLayers.forEach(layer => {
        // Check if the layer exists on the map
        if (map.getLayer(layer.id)) {
            // Set the layer's visibility to 'none'
            map.setLayoutProperty(layer.id, 'visibility', 'none');
            console.log(`Visibility of layer ${layer.id} set to 'none'.`);
        } else {
            console.log(`Layer ${layer.id} does not exist.`);
        }
    });
}

// Function to toggle the visibility of the slider and layers
function toggleSliderVisibilityforCams() {
    var slider = document.getElementById('slider');
    console.log(slider.style.display);

    if (slider.style.display === 'block') {
        slider.style.display = 'none';
        hideCamsT850Layers(map);
    } else {
        slider.style.display = 'block';
    }
    console.log(slider.style.display);
}

document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('lightning').addEventListener('click', toggleSliderVisibilityforCams);
});
//______________________________________________________________________________________________________________________________
function toggleFullmap() {
    // Access the #map element
    const mapElement = document.getElementById('map');

    // Check the current width and toggle between 95% and 30%
    if (mapElement.style.width === '95%') {
        mapElement.style.width = '46%';   // Set width back to 30%
        mapElement.style.zIndex = '1';   // Set width to 95%

    } else {
        mapElement.style.width = '95%';   // Set width to 95%
        mapElement.style.zIndex = '3';   // Set width to 95%
    }
}
function toggleFullwindy() {
    // Access the #map element
    const mapElement = document.getElementById('windy-container');

    // Check the current width and toggle between 95% and 30%
    if (mapElement.style.width === '95%') {
        mapElement.style.width = '30%';   // Set width back to 30%
        mapElement.style.left = '35vw';   // Set width back to 30%
        mapElement.style.zIndex = '1';   // Set width to 95%

    } else {
        mapElement.style.width = '95%';   // Set width to 95%
        mapElement.style.zIndex = '3';   // Set width to 95%
        mapElement.style.left = '2.5vw';   // Set width back to 30%
    }
}
function toggleFullaws() {
    // Access the #map element
    const mapElement = document.getElementById('aws-container');

    // Check the current width and toggle between 95% and 30%
    if (mapElement.style.width === '95%') {
        mapElement.style.width = '46%';   // Set width back to 30%
        mapElement.style.right = '2.5vw';   // Set width back to 30%
        mapElement.style.zIndex = '1';   // Set width to 95%

    } else {
        mapElement.style.width = '95%';   // Set width to 95%
        mapElement.style.zIndex = '3';   // Set width to 95%
        mapElement.style.right = '2.5vw';   // Set width back to 30%
    }
}



