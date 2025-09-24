import React, { useState } from 'react';
import { MapContainer, TileLayer, FeatureGroup } from 'react-leaflet';
import { EditControl } from 'react-leaflet-draw';
import { Button } from '@/components/ui/button';
import { useNavigate } from 'react-router-dom';

// CSS and Leaflet Icon Fix (should already be here)
import 'leaflet/dist/leaflet.css';
import 'leaflet-draw/dist/leaflet.draw.css';
import L from 'leaflet';
import icon from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    iconRetinaUrl: iconRetina,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    tooltipAnchor: [16, -28],
    shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;


const MapWithDraw = () => {
  const navigate = useNavigate()
  const [drawnShapes, setDrawnShapes] = useState([]);

  // Log when a shape is successfully created
  const handleCreated = (e) => {
    console.log('--- Shape Created ---');
    console.log(e);
    const { layerType, layer } = e;
    const shapeData = layer.toGeoJSON();
    console.log(`Created a ${layerType} with GeoJSON data:`, shapeData);
    setDrawnShapes((prevShapes) => [...prevShapes, shapeData]);
  };

  // --- NEW DEBUG HANDLERS ---
  // Log when the user starts drawing
  const handleDrawStart = (e) => {
    console.log('--- Drawing Started ---');
    console.log('Tool type:', e.layerType);
  };

  // Log when the user stops drawing
  const handleDrawStop = (e) => {
    console.log('--- Drawing Stopped ---');
    console.log('Tool type:', e.layerType);
  };
  
  return (
    <div>
      <h2 className='text-center'>College boundary marking</h2>
      
      <MapContainer 
        center={[20.5937, 78.9629]}
        zoom={5} 
        className='h-[600px] w-full'
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        <FeatureGroup>
          <EditControl
            position="topright"
            onCreated={handleCreated}
            onDrawStart={handleDrawStart}
            onDrawStop={handleDrawStop}
            draw={{
              rectangle: false,
              polygon: false,
              circle: true,
              circlemarker: false,
              marker: false,
              polyline: false,
            }}
          />
        </FeatureGroup>
      </MapContainer>

      {/* Displaying the data remains the same */}
      <div className='mt-10 flex justify-between mx-10'>
        <h3>Mark the area of the college</h3>
        <Button variant="default" onClick={()=>navigate('/admin-dashboard')}>Save and Exit</Button>
      </div>
    </div>
  );
};

export default MapWithDraw;