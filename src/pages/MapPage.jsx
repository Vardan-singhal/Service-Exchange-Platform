import React from "react";
import MapView from "../map/MapView"; // existing file in repo
import MapMarkers from "../components/map/MapMarkers";

export default function MapPage() {
  // MapView exists; MapMarkers will inject markers into it via props
  return (
    <div className="h-screen">
      <MapView>
        <MapMarkers />
      </MapView>
    </div>
  );
}