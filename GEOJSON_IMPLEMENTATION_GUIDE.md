# 📍 GeoJSON Implementation Guide - WonderLust Project

## Table of Contents
1. [Overview](#overview)
2. [What is GeoJSON](#what-is-geojson)
3. [GeoJSON Format vs. Previous Format](#geojson-format-vs-previous-format)
4. [Implementation Details](#implementation-details)
5. [Code Changes](#code-changes)
6. [How It Works](#how-it-works)
7. [Bug Fixes and Enhancements](#bug-fixes-and-enhancements)
8. [API References](#api-references)
9. [Verification Steps](#verification-steps)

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

## Bug Fixes and Enhancements

### 1. **Fixed Syntax Error in Map Initialization** ✅

**Issue**: `Uncaught SyntaxError: Unexpected token '&'`
- When EJS rendered the GeoJSON JSON with HTML entities (like `&copy;`), it was escaping them, causing invalid JavaScript syntax

**File**: `views/listings/show.ejs`

**Original Code** (Line 307):
```javascript
const geometry = <%= listing.geometry && listing.geometry.coordinates ? JSON.stringify(listing.geometry) : 'null' %>;
```

**Fixed Code**:
```javascript
const geometry = <%- listing.geometry && listing.geometry.coordinates ? JSON.stringify(listing.geometry) : 'null' %>;
```

**Explanation**:
- Changed `<%=` to `<%-` 
- `<%=` escapes HTML entities
- `<%-` outputs raw content without escaping
- This prevents JSON special characters from being escaped, keeping the JSON valid

**Result**: Map now displays correctly after editing a listing

---

### 2. **Enhanced Image Preview and Upload in Edit Form** ✅

**Issue**: Users couldn't see a preview of a new image before submitting the edit form, and the image upload functionality needed improvement

**File**: `views/listings/edit.ejs`

**Enhancements Added**:

#### A) Improved File Input
```html
<div class="mb-3">
    <label for="img" class="form-label">Upload New Image (Optional)</label>
    <input type="file" class="form-control" name="listing[img]" id="img" accept="image/*">
    <small class="form-text text-muted d-block mt-2">Leave blank to keep the current image</small>
</div>
```

**Changes**:
- Added `accept="image/*"` to filter file selection to images only
- Updated label to "Upload New Image (Optional)" for clarity
- Added helper text: "Leave blank to keep the current image"

#### B) New Image Preview Container
```html
<div id="newImagePreviewContainer" style="display: none; margin-bottom: 15px;">
    <label>New Image Preview</label><br>
    <img id="newImagePreview" src="" alt="new image preview" 
         style="max-width: 300px; max-height: 250px; object-fit: cover; 
                 border-radius: 4px; display: block; margin-bottom: 10px; 
                 border: 2px solid #28a745;">
</div>
```

**Features**:
- Only shows when a file is selected (initially `display: none`)
- Green border (`#28a745`) distinguishes it from the original image
- Same dimensions as original image preview for consistency

#### C) Live Image Preview Script
```javascript
document.addEventListener('DOMContentLoaded', function() {
    const imageInput = document.getElementById('img');
    const newImagePreview = document.getElementById('newImagePreview');
    const newImagePreviewContainer = document.getElementById('newImagePreviewContainer');

    // Listen for file input changes
    imageInput.addEventListener('change', function(e) {
        const file = e.target.files[0];
        
        if (file) {
            // Validate file is an image
            if (!file.type.startsWith('image/')) {
                alert('Please select a valid image file');
                this.value = ''; // Clear the input
                newImagePreviewContainer.style.display = 'none';
                return;
            }

            // Create FileReader to preview the image
            const reader = new FileReader();
            
            reader.onload = function(event) {
                newImagePreview.src = event.target.result;
                newImagePreviewContainer.style.display = 'block';
            };
            
            reader.readAsDataURL(file);
        } else {
            // If no file selected, hide the preview
            newImagePreviewContainer.style.display = 'none';
            newImagePreview.src = '';
        }
    });
});
```

**Functionality**:
- **Real-time preview**: Shows image immediately when selected (no page refresh needed)
- **File validation**: Ensures only image files are accepted
- **Clear feedback**: Shows alert if non-image file is selected
- **Dynamic display**: Preview container shows/hides based on file selection

#### D) Drag and Drop Support
```javascript
// Optional: Also allow drag and drop
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    form.addEventListener(eventName, preventDefaults, false);
});

form.addEventListener('drop', (e) => {
    const dt = e.dataTransfer;
    const files = dt.files;
    
    if (files.length > 0) {
        imageInput.files = files;
        // Trigger change event to show preview
        imageInput.dispatchEvent(new Event('change', { bubbles: true }));
    }
}, false);
```

**Features**:
- Users can drag and drop images directly onto the form
- Visual feedback with border color and background color change
- Preview updates automatically after drop

---

### 3. **Image Upload Controller Fixes** ✅

**File**: `controllers/listings.js`

**Original URL Transformation** (Line 76):
```javascript
originalImageURL = originalImageURL.replace("/uploads", "/uploads/h_300, w_250");
```

**Issue**: Space in Cloudinary parameters (`h_300, w_250`) made the URL invalid

**Fixed Code**:
```javascript
originalImageURL = originalImageURL.replace("/uploads", "/uploads/h_300,w_250");
```

**Result**: Images now display correctly in edit form preview

---

### Summary of Fixes:

| Issue | File | Fix |
|-------|------|-----|
| Map syntax error with `&copy;` | `show.ejs` | Changed `<%=` to `<%-` for raw JSON output |
| Map not showing after edit | `show.ejs` | Fixed JSON escaping issue |
| Image preview lowering layout | `edit.ejs` | Added proper CSS styling (max-width, max-height, object-fit) |
| No new image preview | `edit.ejs` | Added live image preview with FileReader API |
| Invalid Cloudinary URL | `controllers/listings.js` | Removed space in transformation parameters |
| Limited image upload UX | `edit.ejs` | Added drag-and-drop, file validation, helper text |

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

#### JavaScript APIs
- **FileReader API**: https://developer.mozilla.org/en-US/docs/Web/API/FileReader - For reading file contents and creating previews
- **Drag and Drop API**: https://developer.mozilla.org/en-US/docs/Web/API/HTML_Drag_and_Drop_API - For drag-and-drop functionality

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

### 3. Test Map After Edit
1. Edit an existing listing (change location or other fields)
2. Open browser console (F12)
3. Verify message appears: `✅ Map initialized successfully with GeoJSON!`
4. Confirm map displays with marker at correct location
5. **No JavaScript errors** should appear

### 4. Test Image Upload Preview
1. Go to Edit Listing page
2. Select a new image file
3. Verify:
   - New image preview appears below with green border
   - Original image still visible above
   - Preview updates immediately (no page refresh needed)
4. Try drag-and-drop:
   - Drag an image onto the form
   - Form background should change color
   - Preview should update automatically
5. Submit the form and verify image uploads correctly

---

## Troubleshooting

### Issue: Map not showing
**Solution**: 
- Check browser console for errors
- Verify `geometry` field exists: `console.log(listing.geometry)`
- Ensure coordinates are valid: `geometry.coordinates.length === 2`
- Make sure EJS template uses `<%-` instead of `<%=` for JSON output

### Issue: Map syntax error "Unexpected token '&'"
**Solution**: 
- Verify `views/listings/show.ejs` line 307 uses `<%-` not `<%=`
- The `<%-` tag outputs raw content without HTML escaping
- This is necessary for valid JSON in JavaScript

### Issue: Marker in wrong location
**Solution**: 
- Verify coordinate order in GeoJSON: `[longitude, latitude]`
- Check that map uses `[latitude, longitude]` when displaying

### Issue: Existing listings not showing on map
**Solution**: 
- Edit and save the listing to regenerate GeoJSON coordinates
- Or run migration script to convert old format

### Issue: New image preview not showing
**Solution**: 
- Verify browser console has no errors
- Check that file input has `id="img"` and `accept="image/*"`
- Ensure preview container has `id="newImagePreviewContainer"`
- Try selecting a different image file format (JPG, PNG, GIF)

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

4. **Enhance Image Upload**:
- Implement image cropping before upload
- Add support for multiple images per listing
- Implement image compression for faster loading

---

## Summary

✅ **Converted to GeoJSON Point format**  
✅ **Follows RFC 7946 specification**  
✅ **Maintains map functionality with bug fixes**  
✅ **Enhanced image upload with live preview**  
✅ **Added drag-and-drop image support**  
✅ **Enables future geospatial queries**  
✅ **Standards-compliant and scalable**  

---

**Last Updated**: November 23, 2025  
**Status**: Implementation Complete with Bug Fixes and Enhancements
