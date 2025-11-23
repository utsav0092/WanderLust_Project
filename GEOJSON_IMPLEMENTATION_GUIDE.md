# 📍 GeoJSON Implementation Guide - WonderLust Project

## Table of Contents
1. [Overview](#overview)
2. [What is GeoJSON](#what-is-geojson)
3. [GeoJSON Format vs. Previous Format](#geojson-format-vs-previous-format)
4. [Implementation Details](#implementation-details)
5. [Code Changes](#code-changes)
6. [How It Works](#how-it-works)
7. [API References](#api-references)
8. [Verification Steps](#verification-steps)

---

## Overview

### What We Did:
Converted the WonderLust project from storing listing coordinates as separate `latitude` and `longitude` fields to the standardized **GeoJSON** format. This conversion makes the project more scalable, standards-compliant, and compatible with modern geospatial databases and tools.

### Key Benefits:
✅ **Standards-Compliant**: Follows the official GeoJSON RFC 7946 specification  
✅ **Scalability**: Ready for advanced geospatial queries (e.g., MongoDB geospatial indexes)  
✅ **Interoperability**: Compatible with mapping services, GIS tools, and databases  
✅ **Future-Proof**: Supports complex geometry types (Polygon, MultiPoint, etc.)  
✅ **Map Compatibility**: Works seamlessly with Leaflet.js and other mapping libraries  

---

## What is GeoJSON

### Definition:
**GeoJSON** is an open standard format for encoding geographic data structures. It uses JSON to represent geographic features and their spatial extents.

### Official Specification:
- **RFC 7946**: https://tools.ietf.org/html/rfc7946
- **Official Documentation**: https://geojson.org/

### Basic GeoJSON Structure:
```json
{
  "type": "Feature",
  "geometry": {
    "type": "Point",
    "coordinates": [longitude, latitude]
  },
  "properties": {
    "name": "Example Point"
  }
}
```

### Key Concept - Coordinate Order:
⚠️ **IMPORTANT**: GeoJSON uses **[longitude, latitude]** order (not [latitude, longitude])
- **Longitude** comes first (East-West, x-axis)
- **Latitude** comes second (North-South, y-axis)
- This follows the standard Cartesian coordinate system (x, y)

### Example Point:
```json
{
  "type": "Point",
  "coordinates": [2.3522, 48.8566]  // [longitude, latitude] = Paris
}
```

---

## GeoJSON Format vs. Previous Format

### Previous Implementation:
```javascript
// Old format - Separate latitude/longitude fields
{
  title: "Beautiful Apartment",
  location: "Paris, France",
  coordinates: {
    latitude: 48.8566,
    longitude: 2.3522
  }
}
```

### New Implementation:
```javascript
// New format - GeoJSON Point geometry
{
  title: "Beautiful Apartment",
  location: "Paris, France",
  geometry: {
    type: "Point",
    coordinates: [2.3522, 48.8566]  // [longitude, latitude]
  }
}
```

### Advantages of GeoJSON Format:
1. **Standards Compliance**: Recognized by databases, APIs, and GIS tools
2. **Geospatial Indexes**: MongoDB can create geospatial indexes on GeoJSON fields
3. **Spatial Queries**: Enable proximity searches like "find all listings within 5km"
4. **Integration**: Works with PostGIS (PostgreSQL), Elasticsearch, and other spatial databases
5. **Extensibility**: Can add more geometry types in the future (Polygon, MultiPoint, etc.)

---

## Implementation Details

### 1. Database Schema Update

**File**: `models/listing.js`

**Old Schema**:
```javascript
coordinates: {
    latitude: {
        type: Number,
        default: null,
    },
    longitude: {
        type: Number,
        default: null,
    }
}
```

**New Schema**:
```javascript
geometry: {
    type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
    },
    coordinates: {
        type: [Number], // [longitude, latitude]
        default: null,
        validate: {
            validator: function(v) {
                return v === null || (Array.isArray(v) && v.length === 2 && typeof v[0] === 'number' && typeof v[1] === 'number');
            },
            message: 'Coordinates must be [longitude, latitude]'
        }
    }
}
```

### 2. Geocoder Utility Update

**File**: `utils/geocoder.js`

Converted the geocoder to return GeoJSON Point format:

```javascript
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
```

**Key Changes**:
- Returns `{ type: 'Point', coordinates: [lng, lat] }` instead of `{ latitude, longitude }`
- Coordinates are in [longitude, latitude] order as per GeoJSON spec

### 3. Controller Updates

**File**: `controllers/listings.js`

**Create Listing**:
```javascript
// Get GeoJSON geometry from geocoder
const locationString = `${newListing.location}, ${newListing.country}`;
const geometry = await getCoordinates(locationString);
newListing.geometry = geometry;  // Assign GeoJSON geometry
```

**Update Listing**:
```javascript
// Geocode location if changed
if (updateData.location || updateData.country) {
    const locationString = `${listing.location}, ${listing.country}`;
    const geometry = await getCoordinates(locationString);
    listing.geometry = geometry;  // Assign GeoJSON geometry
    await listing.save();
}
```

### 4. Frontend View Update

**File**: `views/listings/show.ejs`

Updated map initialization to extract coordinates from GeoJSON:

```javascript
// Get coordinates from GeoJSON geometry
const geometry = <%= listing.geometry && listing.geometry.coordinates ? JSON.stringify(listing.geometry) : 'null' %>;
let latitude, longitude;

if (geometry && geometry.coordinates && geometry.coordinates.length === 2) {
    // GeoJSON format: [longitude, latitude]
    longitude = geometry.coordinates[0];
    latitude = geometry.coordinates[1];
} else {
    // Fallback to default coordinates
    latitude = 28.7041;
    longitude = 77.1025;
}

const coordinates = [latitude, longitude];
const map = L.map('map').setView(coordinates, 13);
```

**Key Points**:
- Extracts longitude from `coordinates[0]`
- Extracts latitude from `coordinates[1]`
- Maintains compatibility with Leaflet.js (which uses [lat, lng])

---

## Code Changes

### Summary of Files Modified:

| File | Changes |
|------|---------|
| `models/listing.js` | Replaced `coordinates` field with `geometry` (GeoJSON Point) |
| `utils/geocoder.js` | Updated to return GeoJSON Point format `{type, coordinates}` |
| `controllers/listings.js` | Updated `createListing` and `updateListing` to use `geometry` field |
| `views/listings/show.ejs` | Updated map script to extract coordinates from GeoJSON format |

### Backward Compatibility:
⚠️ **Important**: Existing listings in the database with old `coordinates` format will not display on the map until:
1. They are updated (location edited)
2. A migration script is run to convert old format to GeoJSON

**Simple Migration Command** (if using MongoDB):
```javascript
db.listings.updateMany(
  { coordinates: { $exists: true }, geometry: { $exists: false } },
  [{
    $set: {
      geometry: {
        type: "Point",
        coordinates: ["$coordinates.longitude", "$coordinates.latitude"]
      }
    }
  }]
);
```

---

## How It Works

### Workflow:

1. **User Creates/Edits Listing**
   - User enters location (e.g., "Paris, France")

2. **Geocoding Process**
   - `geocoder.getCoordinates()` queries OpenStreetMap
   - Returns: `{ type: 'Point', coordinates: [2.3522, 48.8566] }`

3. **Database Storage**
   - Listing saved with `geometry` field in GeoJSON format
   - MongoDB stores the data as:
     ```json
     {
       "geometry": {
         "type": "Point",
         "coordinates": [2.3522, 48.8566]
       }
     }
     ```

4. **Map Display**
   - Frontend retrieves listing data
   - Extracts coordinates from GeoJSON: `[longitude, latitude]`
   - Converts to Leaflet format: `[latitude, longitude]`
   - Renders map with marker

---

## API References

### Official GeoJSON Specification
- **RFC 7946**: https://tools.ietf.org/html/rfc7946
- **GeoJSON Homepage**: https://geojson.org/

### Point Geometry Documentation
- **RFC 7946 - Point**: https://tools.ietf.org/html/rfc7946#section-3.1.2
- **GeoJSON Spec - Position**: https://geojson.org/#positions

### Related Technologies

#### OpenStreetMap / Node-Geocoder
- **Node-Geocoder Docs**: https://github.com/nchaulet/node-geocoder
- **OpenStreetMap**: https://www.openstreetmap.org/

#### Leaflet.js
- **Leaflet Documentation**: https://leafletjs.com/
- **Leaflet Map Class**: https://leafletjs.com/reference.html#map

#### MongoDB Geospatial Queries
- **MongoDB Geospatial Query Operators**: https://docs.mongodb.com/manual/reference/operator/query-geospatial/
- **MongoDB 2dsphere Index**: https://docs.mongodb.com/manual/core/2dsphere/

### Validation
- **GeoJSON Linter**: https://geojsonlint.com/ - Validate GeoJSON online

---

## Verification Steps

### 1. Verify Database Schema
Check that the listing model uses `geometry` field:
```javascript
const listing = await Listing.findById(id);
console.log(listing.geometry);
// Output: { type: 'Point', coordinates: [longitude, latitude] }
```

### 2. Create a Test Listing
1. Create a new listing with a known location (e.g., "Paris, France")
2. Check the database:
```javascript
db.listings.findOne({ title: "Test Listing" }).geometry
// Should output: { type: "Point", coordinates: [2.3522, 48.8566] }
```

### 3. Verify Map Rendering
1. View the listing detail page
2. Check browser console for: "✅ Map initialized successfully with GeoJSON!"
3. Verify marker appears on the map at correct location

### 4. Test Coordinate Order
- Location: "New York, USA"
- Expected coordinates: [-74.0060, 40.7128] (longitude first!)
- Map should center on New York

---

## Troubleshooting

### Issue: Map not showing
**Solution**: 
- Check browser console for errors
- Verify `geometry` field exists: `console.log(listing.geometry)`
- Ensure coordinates are valid: `geometry.coordinates.length === 2`

### Issue: Marker in wrong location
**Solution**: 
- Verify coordinate order in GeoJSON: `[longitude, latitude]`
- Check that map uses `[latitude, longitude]` when displaying

### Issue: Existing listings not showing on map
**Solution**: 
- Edit and save the listing to regenerate GeoJSON coordinates
- Or run migration script to convert old format

---

## Future Enhancements

With GeoJSON format, you can now:

1. **Add MongoDB Geospatial Indexes**:
```javascript
listingSchema.index({ geometry: "2dsphere" });
```

2. **Implement Proximity Search**:
```javascript
// Find listings within 5km of coordinates
Listing.find({
  geometry: {
    $near: {
      $geometry: {
        type: "Point",
        coordinates: [longitude, latitude]
      },
      $maxDistance: 5000
    }
  }
});
```

3. **Support Complex Geometries**:
- Polygons (for service areas)
- MultiPoints (for multiple locations)
- LineStrings (for travel routes)

---

## Summary

✅ **Converted to GeoJSON Point format**  
✅ **Follows RFC 7946 specification**  
✅ **Maintains map functionality**  
✅ **Enables future geospatial queries**  
✅ **Standards-compliant and scalable**  

---

**Last Updated**: November 23, 2025  
**Status**: Implementation Complete
