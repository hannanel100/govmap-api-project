import React from 'react';
import GovMap from './components/GovMap';

function App() {
  return (
    <div className="app">
      <h1>GovMap API Project</h1>
      <GovMap
        containerId="map"
        token="YOUR_API_TOKEN"
        layers={['GASSTATIONS', 'PARCEL_HOKS', 'KSHTANN_ASSETS', 'bus_stops', 'PARCEL_ALL']}
        showXY={true}
        identifyOnClick={true}
        isEmbeddedToggle={false}
        background="1"
        layersMode={1}
        zoomButtons={false}
      />
    </div>
  );
}

export default App;
