# GovMap API Project

A React application for integrating with the [GovMap API](https://www.govmap.gov.il/sites/api/index.html) — Israel's official government mapping platform. Built with React 19 and Vite 6.

## Project Structure

```
govmap-api-project
├── index.html                # HTML entry point
├── package.json              # Project configuration and scripts
├── vite.config.js            # Vite configuration
├── README.md
└── src
    ├── main.jsx              # Application entry point
    ├── App.jsx               # Root component
    ├── index.css             # Global styles
    ├── api
    │   └── govmap.js         # Singleton GovMap API script loader with retry logic
    ├── components
    │   └── GovMap.jsx        # Map component (loads API script & creates map)
    ├── hooks
    │   └── useGovMap.js      # Custom hook — provides { loading, error, govmap }
    └── utils
        └── helpers.js        # Utility functions (isValidToken, formatCoordinates)
```

## Prerequisites

- **Node.js** ≥ 18
- **GovMap API token** — register at the [GovMap API portal](https://www.govmap.gov.il/sites/api/index.html) to obtain a token. Tokens are tied to a specific domain.

## Setup

```bash
# Clone the repository
git clone <repository-url>
cd govmap-api-project

# Install dependencies
npm install

# Start the development server
npm run dev
```

Before running, replace `YOUR_API_TOKEN` in `src/App.jsx` with your registered GovMap API token.

### Available Scripts

| Command           | Description                        |
| ----------------- | ---------------------------------- |
| `npm run dev`     | Start Vite dev server              |
| `npm run build`   | Build for production               |
| `npm run preview` | Preview the production build       |

## Usage

### GovMap Component

Drop the `<GovMap />` component into any React tree to render an interactive map:

```jsx
import GovMap from './components/GovMap';

function App() {
  return (
    <GovMap
      token="YOUR_API_TOKEN"
      layers={['PARCEL_ALL', 'bus_stops']}
      showXY={true}
      identifyOnClick={true}
      background="1"
      layersMode={1}
      zoomButtons={false}
      width="800px"
      height="600px"
    />
  );
}
```

### useGovMap Hook

Use the `useGovMap` hook when you need direct access to the `govmap` API object:

```jsx
import { useGovMap } from './hooks/useGovMap';

function MapControls() {
  const { loading, error, govmap } = useGovMap();

  if (loading) return <p>Loading GovMap API…</p>;
  if (error) return <p>Error: {error}</p>;

  // Use govmap API methods directly
  const handleZoom = () => govmap.zoomToXY({ x: 200000, y: 600000, level: 5 });

  return <button onClick={handleZoom}>Zoom to Location</button>;
}
```

## Configuration

### GovMap Component Props

| Prop               | Type       | Default   | Description                                      |
| ------------------ | ---------- | --------- | ------------------------------------------------ |
| `token`            | `string`   | —         | **Required.** Your GovMap API token.              |
| `containerId`      | `string`   | `'map'`   | HTML `id` for the map container element.          |
| `layers`           | `string[]` | `[]`      | Layer names to display on the map.                |
| `showXY`           | `boolean`  | `true`    | Show coordinate display on the map.               |
| `identifyOnClick`  | `boolean`  | `true`    | Identify features when clicking on the map.       |
| `background`       | `string`   | `'1'`     | Background map type.                              |
| `layersMode`       | `number`   | `1`       | Layers display mode.                              |
| `zoomButtons`      | `boolean`  | `false`   | Show zoom control buttons.                        |
| `width`            | `string`   | `'600px'` | Map container width.                              |
| `height`           | `string`   | `'600px'` | Map container height.                             |

## Important Notes

- **Domain-bound token** — GovMap API tokens are registered to a specific domain. Your token will only work on the domain you registered it for. For local development, register `localhost` (or the appropriate dev URL) as your domain.
- **Remote script only** — The GovMap API script is loaded at runtime from `https://www.govmap.gov.il/govmap/api/govmap.api.js`. Do **not** download or bundle it locally; always load it from the official URL to ensure compatibility with the latest version.

## API Documentation

Official GovMap API documentation: [https://www.govmap.gov.il/sites/api/index.html](https://www.govmap.gov.il/sites/api/index.html)

## License

This project is licensed under the [MIT License](LICENSE).