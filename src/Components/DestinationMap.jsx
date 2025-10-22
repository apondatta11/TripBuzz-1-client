import { useEffect, useRef } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { ExternalLink } from 'lucide-react';
import { Button } from './ui/button';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const DestinationMap = ({ destination, departureLocation, className = "h-80 rounded-lg" }) => {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);

  const destinationCoords = {
    'kashmir': { lat: 34.0837, lon: 74.7973, name: 'Kashmir, India' },
    'bangkok': { lat: 13.7563, lon: 100.5018, name: 'Bangkok, Thailand' },
    'sydney': { lat: -33.8688, lon: 151.2093, name: 'Sydney, Australia' },
    'paris': { lat: 48.8566, lon: 2.3522, name: 'Paris, France' },
    'dubai': { lat: 25.2048, lon: 55.2708, name: 'Dubai, UAE' },
    'maldives': { lat: 3.2028, lon: 73.2207, name: 'Maldives' },
    'bali': { lat: -8.4095, lon: 115.1889, name: 'Bali, Indonesia' },
    'tokyo': { lat: 35.6762, lon: 139.6503, name: 'Tokyo, Japan' },
    'new york': { lat: 40.7128, lon: -74.0060, name: 'New York, USA' },
    'london': { lat: 51.5074, lon: -0.1278, name: 'London, UK' },
    'india': { lat: 20.5937, lon: 78.9629, name: 'India' },
    'thailand': { lat: 15.8700, lon: 100.9925, name: 'Thailand' }
  };

  const bangladeshCities = {
    'dhaka': { lat: 23.8103, lon: 90.4125, name: 'Dhaka' },
    'chittagong': { lat: 22.3569, lon: 91.7832, name: 'Chittagong' },
    'sylhet': { lat: 24.8910, lon: 91.8700, name: 'Sylhet' },
    'khulna': { lat: 22.8456, lon: 89.5403, name: 'Khulna' },
    'rajshahi': { lat: 24.3745, lon: 88.6042, name: 'Rajshahi' }
  };

  const getGoogleMapsUrl = (lat, lon, label) => {
    return `https://www.google.com/maps?q=${lat},${lon}&ll=${lat},${lon}&z=10&basemap=terrain&label=${encodeURIComponent(label)}`;
  };

  useEffect(() => {
    if (!mapRef.current) return;

    const destKey = destination?.toLowerCase();
    const departureKey = departureLocation?.toLowerCase();
    
    let destCoords, departureCoords;
    let displayDestName = destination;
    let displayDepartureName = departureLocation;

    if (destinationCoords[destKey]) {
      destCoords = [destinationCoords[destKey].lat, destinationCoords[destKey].lon];
      displayDestName = destinationCoords[destKey].name;
    } else {
      const foundKey = Object.keys(destinationCoords).find(key => 
        destKey?.includes(key) || key.includes(destKey)
      );
      if (foundKey) {
        destCoords = [destinationCoords[foundKey].lat, destinationCoords[foundKey].lon];
        displayDestName = destinationCoords[foundKey].name;
      } else {
        destCoords = [23.8103, 90.4125]; // Default to Dhaka
        displayDestName = destination || 'Destination';
      }
    }

    if (bangladeshCities[departureKey]) {
      departureCoords = [bangladeshCities[departureKey].lat, bangladeshCities[departureKey].lon];
      displayDepartureName = bangladeshCities[departureKey].name;
    } else {
      departureCoords = [23.8103, 90.4125]; // Default to Dhaka
      displayDepartureName = departureLocation || 'Departure Point';
    }

    if (!mapInstance.current) {
      const centerLat = (destCoords[0] + departureCoords[0]) / 2;
      const centerLon = (destCoords[1] + departureCoords[1]) / 2;
      
      mapInstance.current = L.map(mapRef.current).setView([centerLat, centerLon], 3);
      
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors'
      }).addTo(mapInstance.current);

      const departureIcon = L.divIcon({
        html: `
          <div class="bg-blue-500 text-white p-1 rounded-full shadow-lg border-2 border-white text-xs">
            <span>🚀</span>
          </div>
        `,
        className: 'custom-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      });

      const destinationIcon = L.divIcon({
        html: `
          <div class="bg-green-500 text-white p-1 rounded-full shadow-lg border-2 border-white text-xs">
            <span>📍</span>
          </div>
        `,
        className: 'custom-marker',
        iconSize: [30, 30],
        iconAnchor: [15, 30],
      });

      const departureMarker = L.marker(departureCoords, { icon: departureIcon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div class="p-2 min-w-32">
            <h4 class="font-bold text-blue-600 mb-1 text-sm">Departure</h4>
            <p class="text-xs">${displayDepartureName}</p>
            <a href="${getGoogleMapsUrl(departureCoords[0], departureCoords[1], displayDepartureName)}" 
               target="_blank" 
               class="text-xs text-blue-500 hover:text-blue-700 mt-1 inline-block">
              Open in Google Maps
            </a>
          </div>
        `);

      const destinationMarker = L.marker(destCoords, { icon: destinationIcon })
        .addTo(mapInstance.current)
        .bindPopup(`
          <div class="p-2 min-w-32">
            <h4 class="font-bold text-green-600 mb-1 text-sm">Destination</h4>
            <p class="text-xs">${displayDestName}</p>
            <a href="${getGoogleMapsUrl(destCoords[0], destCoords[1], displayDestName)}" 
               target="_blank" 
               class="text-xs text-blue-500 hover:text-blue-700 mt-1 inline-block">
              Open in Google Maps
            </a>
          </div>
        `)
        .openPopup();

      const polyline = L.polyline([departureCoords, destCoords], {
        color: '#7357C6',
        weight: 2,
        opacity: 0.6,
        dashArray: '8, 12'
      }).addTo(mapInstance.current);

      const bounds = L.latLngBounds([departureCoords, destCoords]);
      mapInstance.current.fitBounds(bounds, { padding: [30, 30] });

    }

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, [destination, departureLocation]);

  const openDestinationInGoogleMaps = () => {
    const destKey = destination?.toLowerCase();
    let coords = [23.8103, 90.4125]; // Default to Dhaka
    
    if (destinationCoords[destKey]) {
      coords = [destinationCoords[destKey].lat, destinationCoords[destKey].lon];
    } else {
      const foundKey = Object.keys(destinationCoords).find(key => 
        destKey?.includes(key) || key.includes(destKey)
      );
      if (foundKey) {
        coords = [destinationCoords[foundKey].lat, destinationCoords[foundKey].lon];
      }
    }
    
    window.open(getGoogleMapsUrl(coords[0], coords[1], destination), '_blank');
  };

  return (
    <div className={`bg-card border border-border rounded-xl shadow-lg overflow-hidden ${className}`}>
      <div className="p-4 border-b border-border bg-gradient-to-r from-primary/5 to-accent/5">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="font-semibold text-foreground flex items-center gap-2">
              <span className="text-primary">🗺️</span>
              Journey Map
            </h3>
            <p className="text-sm text-muted-foreground">
              From {departureLocation} to {destination}
            </p>
          </div>
          <Button
            onClick={openDestinationInGoogleMaps}
            variant="outline"
            size="sm"
            className="flex items-center gap-2"
          >
            <ExternalLink className="h-4 w-4" />
            Google Maps
          </Button>
        </div>
      </div>
      
      <div ref={mapRef} className="w-full h-64 bg-muted/30" />
      
      <div className="p-3 bg-muted/20 border-t border-border">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 text-xs text-muted-foreground">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Departure</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Destination</span>
            </div>
          </div>
          <div className="text-xs text-muted-foreground">
            Click markers for details
          </div>
        </div>
      </div>
    </div>
  );
};

export default DestinationMap;