import { useEffect, useRef, useState } from "react";
import mapboxgl from "mapbox-gl";
import "mapbox-gl/dist/mapbox-gl.css";
import "./MapComponent.css";

if (import.meta.env.VITE_MAPBOX_TOKEN) {
  mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN;
}

const MapComponent = ({
  center = [78.9629, 20.5937],
  zoom = 4,
  markers = [],
  style = "mapbox://styles/mapbox/standard-satellite",
  height = "500px",
  enableFullscreen = true,
  title = "Map"
}) => {
  const mapContainerRef = useRef(null);
  const mapRef = useRef(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [currentZoom, setCurrentZoom] = useState(zoom);
  const [currentCenter, setCurrentCenter] = useState(center);

  useEffect(() => {
    if (mapRef.current) return;

    mapRef.current = new mapboxgl.Map({
      container: mapContainerRef.current,
      style: style,
      center: center,
      zoom: zoom,
      pitch: 0,
      bearing: 0
    });

    mapRef.current.addControl(new mapboxgl.NavigationControl());

    if (enableFullscreen) {
      mapRef.current.addControl(new mapboxgl.FullscreenControl());
    }

    mapRef.current.addControl(
      new mapboxgl.ScaleControl({
        maxWidth: 80,
        unit: "metric"
      })
    );

    mapRef.current.on("load", () => {
      setIsLoaded(true);
    });

    mapRef.current.on("zoom", () => {
      setCurrentZoom(mapRef.current.getZoom());
    });

    mapRef.current.on("move", () => {
      const center = mapRef.current.getCenter();
      setCurrentCenter([center.lng, center.lat]);
    });

    markers.forEach((marker, index) => {
      const el = document.createElement("div");
      el.className = "marker";
      el.style.backgroundImage = `url('data:image/svg+xml;charset=utf-8,%3Csvg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="%236366f1" %3E%3Cpath d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z"/%3E%3C/svg%3E')`;
      el.style.backgroundSize = "90%";
      el.style.width = "32px";
      el.style.height = "32px";
      el.style.borderRadius = "50%";
      el.style.cursor = "pointer";

      const popupContent = document.createElement("div");
      popupContent.className = "popup-content";
      popupContent.innerHTML = `
        <div style="padding: 8px; font-size: 14px;">
          <strong>${marker.label || "Location"}</strong>
          ${marker.description ? `<p style="margin: 4px 0 0 0; font-size: 12px;">${marker.description}</p>` : ""}
          <p style="margin: 4px 0 0 0; font-size: 11px; color: #666;">
            ${marker.coordinates[0].toFixed(4)}, ${marker.coordinates[1].toFixed(4)}
          </p>
        </div>
      `;

      const popup = new mapboxgl.Popup({
        offset: 25,
        closeButton: true,
        closeOnClick: false
      }).setDOMContent(popupContent);

      new mapboxgl.Marker(el)
        .setLngLat(marker.coordinates)
        .setPopup(popup)
        .addTo(mapRef.current);
    });

    return () => {
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, [center, zoom, markers, style, enableFullscreen]);

  return (
    <div className="map-container-wrapper">
      <div className="map-header">
        <h3>{title}</h3>
        <div className="map-info">
          <span className="info-badge">Zoom: {currentZoom.toFixed(2)}</span>
          <span className="info-badge">Lat: {currentCenter[1].toFixed(4)}</span>
          <span className="info-badge">Lng: {currentCenter[0].toFixed(4)}</span>
        </div>
      </div>
      <div
        ref={mapContainerRef}
        className="map-container"
        style={{
          height: window.innerWidth <= 768 ? "350px" : height,
          width: "100%"
        }}
      />
      {!isLoaded && <div className="map-loader">Loading map...</div>}
    </div>
  );
};

export default MapComponent;
