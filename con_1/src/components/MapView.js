import 'leaflet/dist/leaflet.css';
import '../App.css';
import { useState, useEffect } from 'react';
import { MapContainer, GeoJSON, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapView = ({ incidents }) => {
  const [geoJsonData, setGeoJsonData] = useState(null);
  const [regionStatus, setRegionStatus] = useState({});

  // Mock coordinates for specific areas to place markers
  const MOCK_AREA_COORDINATES = {
    'T.Nagar': [13.0423, 80.2444],
    'Peraiyur': [9.845, 77.89],
    'Ettimadai': [10.90, 76.84],
    // Add more mock coordinates as needed
  };

  useEffect(() => {
    // Determine overall region status for GeoJSON coloring
    const newStatus = {};
    const regions = ['Chennai', 'Coimbatore', 'Madurai'];
    regions.forEach(region => {
      const hasPendingIncident = incidents.some(incident => incident.region === region && incident.status !== 'completed');
      newStatus[region] = hasPendingIncident ? 'down' : 'up';
    });
    setRegionStatus(newStatus);

    // Fetch GeoJSON data for all regions
    const fetchGeoJSON = async () => {
      try {
        const [chennai, coimbatore, madurai] = await Promise.all([
          fetch('/data/chennai.geojson').then(res => res.json()),
          fetch('/data/coimbatore.geojson').then(res => res.json()),
          fetch('/data/madurai.geojson').then(res => res.json()),
        ]);
        const combinedGeoJSON = {
          type: 'FeatureCollection',
          features: [
            ...chennai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Chennai' } })),
            ...coimbatore.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Coimbatore' } })),
            ...madurai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Madurai' } }))
          ]
        };
        setGeoJsonData(combinedGeoJSON);
      } catch (error) {
        console.error('Error fetching GeoJSON data:', error);
      }
    };
    fetchGeoJSON();
  }, [incidents]);

  // Style function for GeoJSON polygons
  const styleFeature = (feature) => {
    const region = feature.properties.name;
    const isDown = regionStatus[region] === 'down';
    return {
      fillColor: isDown ? '#ef4444' : '#22c55e',
      weight: 2,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.7
    };
  };

  // Popup logic for GeoJSON polygons
  const onEachFeature = (feature, layer) => {
    if (feature.properties && feature.properties.name) {
      const statusText = regionStatus[feature.properties.name];
      layer.bindPopup(`<b>${feature.properties.name}</b><br/>Status: ${statusText === 'up' ? '🟢 UP' : '🔴 DOWN'}`);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg h-[600px] flex flex-col">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Network Outage Map</h2>
      {geoJsonData ? (
        <MapContainer
          center={[10.7905, 78.7047]}
          zoom={8}
          className="w-full h-full rounded-lg"
          maxZoom={12}
          minZoom={7}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <GeoJSON
            data={geoJsonData}
            style={styleFeature}
            onEachFeature={onEachFeature}
          />
          {incidents.map((incident) => {
            if (incident.status !== 'completed' && MOCK_AREA_COORDINATES[incident.area]) {
              return (
                <Marker key={incident.incId} position={MOCK_AREA_COORDINATES[incident.area]}>
                  <Popup>
                    <b>Incident ID:</b> {incident.incId}<br/>
                    <b>Area:</b> {incident.area}<br/>
                    <b>Status:</b> {incident.status}
                  </Popup>
                </Marker>
              );
            }
            return null;
          })}
        </MapContainer>
      ) : (
        <div className="flex-grow flex items-center justify-center text-gray-500">
          Loading map data...
        </div>
      )}
    </div>
  );
};
export default MapView;

// const MapView = ({ incidents }) => {
//   const [geoJsonData, setGeoJsonData] = useState(null);
//   const [regionStatus, setRegionStatus] = useState({});

//   // Mock coordinates for specific areas to place markers
//   const MOCK_AREA_COORDINATES = {
//     'T.Nagar': [13.0423, 80.2444],
//     'Peraiyur': [9.845, 77.89],
//     'Ettimadai': [10.90, 76.84],
//     // Add more mock coordinates as needed
//   };

//   useEffect(() => {
//     // Determine overall region status for GeoJSON coloring
//     const newStatus = {};
//     const regions = ['Chennai', 'Coimbatore', 'Madurai'];
//     regions.forEach(region => {
//       const hasPendingIncident = incidents.some(incident => incident.region === region && incident.status !== 'completed');
//       newStatus[region] = hasPendingIncident ? 'down' : 'up';
//     });
//     setRegionStatus(newStatus);

//     // Fetch GeoJSON data for all regions
//     const fetchGeoJSON = async () => {
//       try {
//         const [chennai, coimbatore, madurai] = await Promise.all([
//           fetch('/data/chennai.geojson').then(res => res.json()),
//           fetch('/data/coimbatore.geojson').then(res => res.json()),
//           fetch('/data/madurai.geojson').then(res => res.json()),
//         ]);
//         const combinedGeoJSON = {
//           type: 'FeatureCollection',
//           features: [
//             ...chennai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Chennai' } })),
//             ...coimbatore.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Coimbatore' } })),
//             ...madurai.features.map(f => ({ ...f, properties: { ...f.properties, name: 'Madurai' } }))
//           ]
//         };
//         setGeoJsonData(combinedGeoJSON);
//       } catch (error) {
//         console.error('Error fetching GeoJSON data:', error);
//       }
//     };
//     fetchGeoJSON();
//   }, [incidents]);

//   // Style function for GeoJSON polygons
//   const styleFeature = (feature) => {
//     const region = feature.properties.name;
//     const isDown = regionStatus[region] === 'down';
//     return {
//       fillColor: isDown ? '#ef4444' : '#22c55e',
//       weight: 2,
//       opacity: 1,
//       color: 'white',
//       dashArray: '3',
//       fillOpacity: 0.7
//     };
//   };

//   // Popup logic for GeoJSON polygons
//   const onEachFeature = (feature, layer) => {
//     if (feature.properties && feature.properties.name) {
//       const statusText = regionStatus[feature.properties.name];
//       layer.bindPopup(`<b>${feature.properties.name}</b><br/>Status: ${statusText === 'up' ? '🟢 UP' : '🔴 DOWN'}`);
//     }
//   };

//   return (
//     <div className="bg-white p-6 rounded-xl shadow-lg h-[600px] flex flex-col">
//       <h2 className="text-2xl font-bold text-gray-800 mb-4">Network Outage Map</h2>
//       {geoJsonData ? (
//         <MapContainer
//           center={[10.7905, 78.7047]}
//           zoom={8}
//           className="w-full h-full rounded-lg"
//           maxZoom={12}
//           minZoom={7}
//         >
//           <TileLayer
//             attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
//             url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
//           />
//           <GeoJSON
//             data={geoJsonData}
//             style={styleFeature}
//             onEachFeature={onEachFeature}
//           />
//           {incidents.map((incident) => {
//             if (incident.status !== 'completed' && MOCK_AREA_COORDINATES[incident.area]) {
//               return (
//                 <Marker key={incident.incId} position={MOCK_AREA_COORDINATES[incident.area]}>
//                   <Popup>
//                     <b>Incident ID:</b> {incident.incId}<br/>
//                     <b>Area:</b> {incident.area}<br/>
//                     <b>Status:</b> {incident.status}
//                   </Popup>
//                 </Marker>
//               );
//             }
//             return null;
//           })}
//         </MapContainer>
//       ) : (
//         <div className="flex-grow flex items-center justify-center text-gray-500">
//           Loading map data...
//         </div>
//       )}
//     </div>
//   );
// };
// export default MapView;