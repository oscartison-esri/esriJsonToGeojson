import {
  GeoJSONFeature,
  GeoJSONFeatureCollection,
  GeoJSONFeatureLineString,
  GeoJSONFeaturePoint,
  GeoJSONFeaturePolygon,
} from "./types";

import Geometry from "@arcgis/core/geometry/Geometry.js";

function convertGeometryToGeoJSON(geometry: __esri.Geometry) {
  if (geometry.spatialReference.wkid !== 4326) {
    throw new Error(
      "Geometry is not in WGS84, implement a conversion to WGS84 first."
    );
  }

  switch (geometry.type) {
    case "point":
      return {
        type: "Feature",
        geometry: {
          type: "Point",
          coordinates: [
            (geometry as __esri.Point).x,
            (geometry as __esri.Point).y,
          ],
        },
        properties: {}, // Add properties as needed
      } as GeoJSONFeaturePoint;

    case "polyline":
      return {
        type: "Feature",
        geometry: {
          type: "LineString",
          coordinates: (geometry as __esri.Polyline).paths.map((path) =>
            path.map((point) => point as [number, number])
          ),
        },
        properties: {},
      } as unknown as GeoJSONFeatureLineString;

    case "polygon":
      return {
        type: "Feature",
        geometry: {
          type: "Polygon",
          coordinates: (geometry as __esri.Polygon).rings.map((ring) =>
            ring.map((point) => point as [number, number])
          ),
        },
        properties: {},
      } as GeoJSONFeaturePolygon;

    default:
      throw new Error("Unsupported geometry type: " + geometry.type);
  }
}

function convertToGeoJSON(
  input: __esri.Geometry | __esri.FeatureSet
): GeoJSONFeature | GeoJSONFeatureCollection {
  if ((input as __esri.FeatureSet).features) {
    const featureSet = input as __esri.FeatureSet;

    const features = featureSet.features.map((f) => {
      if (!f.geometry) {
        throw new Error("Feature is missing geometry.");
      }
      return convertGeometryToGeoJSON(f.geometry);
    });

    return {
      type: "FeatureCollection",
      features,
    };
  }

  return convertGeometryToGeoJSON(input as __esri.Geometry);
}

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
    {
      geometry: {
        type: "polyline",
        paths: [
          [
            [-122.5, 37.7],
            [-122.3, 37.75],
          ],
        ],
        spatialReference: { wkid: 4326 },
      },
      attributes: { id: 2 },
    },
    {
      geometry: {
        type: "polygon",
        rings: [
          [
            [-122.52, 37.7],
            [-122.35, 37.7],
            [-122.35, 37.83],
            [-122.52, 37.83],
            [-122.52, 37.7],
          ],
        ],
        spatialReference: { wkid: 4326 },
      },
      attributes: { id: 3 },
    },
  ],
};

const geojson = convertToGeoJSON(featureSet as unknown as __esri.FeatureSet);

console.log(JSON.stringify(geojson));
