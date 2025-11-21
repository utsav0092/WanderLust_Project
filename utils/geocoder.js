const NodeGeocoder = require('node-geocoder');

// Configure the geocoder with OpenStreetMap provider
const options = {
    provider: 'openstreetmap'
};

const geocoder = NodeGeocoder(options);

/**
 * Convert location string to coordinates
 * @param {string} location - Location string (e.g., "New York, USA")
 * @returns {Promise<Object>} - Object with latitude and longitude
 */
module.exports.getCoordinates = async (location) => {
    try {
        const results = await geocoder.geocode(location);
        
        if (!results || results.length === 0) {
            console.log(`No coordinates found for: ${location}`);
            return { latitude: null, longitude: null };
        }

        const { latitude, longitude } = results[0];
        console.log(`Geocoded ${location} -> ${latitude}, ${longitude}`);
        
        return {
            latitude: latitude,
            longitude: longitude
        };
    } catch (error) {
        console.error(`Geocoding error for "${location}":`, error.message);
        return { latitude: null, longitude: null };
    }
};
