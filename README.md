[No content]
# esriJsonToGeojson

Convert ESRI JSON geometries and feature sets to GeoJSON format in TypeScript.

## Overview

This project provides utility functions to convert ESRI JSON geometries (point, polyline, polygon) and feature sets into standard GeoJSON objects. It is useful for interoperability between ESRI-based systems and applications that consume GeoJSON.

## Features

- Converts ESRI geometry objects (`__esri.Geometry`) to GeoJSON features
- Converts ESRI feature sets (`__esri.FeatureSet`) to GeoJSON FeatureCollections
- Supports Point, LineString, and Polygon geometries
- Throws errors for unsupported geometry types or non-WGS84 spatial references

## Usage

### Example

```typescript
import { convertToGeoJSON } from "./src/index";

const featureSet = {
	geometryType: "esriGeometryPolygon",
	spatialReference: { wkid: 4326 },
	features: [
		{
			geometry: {
				type: "point",
				x: -122.4,
				y: 37.78,
				spatialReference: { wkid: 4326 },
			},
			attributes: { id: 1 },
		},
		// ... more features ...
	],
};

const geojson = convertToGeoJSON(featureSet as unknown as __esri.FeatureSet);
console.log(JSON.stringify(geojson));
```

## API

### `convertGeometryToGeoJSON(geometry: __esri.Geometry): GeoJSONFeature`
Converts a single ESRI geometry to a GeoJSON feature.

### `convertToGeoJSON(input: __esri.Geometry | __esri.FeatureSet): GeoJSONFeature | GeoJSONFeatureCollection`
Converts an ESRI geometry or feature set to GeoJSON.

## Requirements

- TypeScript
- `@arcgis/core` (for ESRI geometry types)

## Limitations

- Only supports WGS84 (WKID 4326) spatial reference. Other references will throw an error.
- Only Point, Polyline, and Polygon geometries are supported.

## License

MIT
r