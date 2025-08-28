// src/components/MapComponent.jsx
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Home, Hospital } from 'lucide-react';
import { Icon } from 'leaflet';
import ReactDOMServer from 'react-dom/server';

// Custom icons for the map
const userIcon = new Icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(ReactDOMServer.renderToString(<Home color="#1E90FF" />))}`,
  iconSize: [25, 25],
});

const hospitalIcon = new Icon({
  iconUrl: `data:image/svg+xml;base64,${btoa(ReactDOMServer.renderToString(<Hospital color="#DC143C" />))}`,
  iconSize: [25, 25],
});


const MapComponent = ({ center, markers }) => {
  return (
    <div className="h-96 w-full rounded-lg shadow-lg z-0">
      <MapContainer center={center} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {markers.map((marker, index) => (
          <Marker key={index} position={marker.position} icon={marker.type === 'user' ? userIcon : hospitalIcon}>
            <Popup>{marker.popupText}</Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default MapComponent;