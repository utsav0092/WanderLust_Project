const NodeGeocoder = require('node-geocoder');

// Configure the geocoder with OpenStreetMap provider
const options = {
    provider: 'openstreetmap'
};

const geocoder = NodeGeocoder(options);

/**
 * Convert location string to GeoJSON Point coordinates
 * @param {string} location - Location string (e.g., "New York, USA")
 * @returns {Promise<Object>} - GeoJSON Point object with type and coordinates [longitude, latitude]
 * @reference https://geojson.org/ - GeoJSON specification
 */
module.exports.getCoordinates = async (location) => {
    try {
        const results = await geocoder.geocode(location);
        
        if (!results || results.length === 0) {
            console.log(`No coordinates found for: ${location}`);
            return {
                type: 'Point',
                coordinates: null
            };
        }

        const { latitude, longitude } = results[0];
        console.log(`Geocoded ${location} -> ${latitude}, ${longitude}`);
        
        // GeoJSON format: [longitude, latitude]
        return {
            type: 'Point',
            coordinates: [longitude, latitude]
        };
    } catch (error) {
        console.error(`Geocoding error for "${location}":`, error.message);
        return {
            type: 'Point',
            coordinates: null
        };
    }
};

