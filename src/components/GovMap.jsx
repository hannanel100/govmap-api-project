import { useRef, useMemo } from 'react';
import { useGovMap } from '../hooks/useGovMap';

/**
 * GovMap component - loads the GovMap API script and creates the map.
 *
 * Props:
 * - containerId: string - the id for the map div element
 * - token: string - your GovMap API token
 * - layers: string[] - layer names to display
 * - showXY: boolean - show coordinates
 * - identifyOnClick: boolean - identify features on click
 * - isEmbeddedToggle: boolean - embedded toggle mode
 * - background: string - background map type
 * - layersMode: number - layers display mode
 * - zoomButtons: boolean - show zoom buttons
 * - width: string - map container width (default: '600px')
 * - height: string - map container height (default: '600px')
 */
function GovMap({
  containerId = 'map',
  token,
  layers = [],
  showXY = true,
  identifyOnClick = true,
  isEmbeddedToggle = false,
  background = '1',
  layersMode = 1,
  zoomButtons = false,
  width = '600px',
  height = '600px',
}) {
  const mapRef = useRef(null);

  const mapOptions = useMemo(
    () => ({
      containerId,
      token,
      layers,
      showXY,
      identifyOnClick,
      isEmbeddedToggle,
      background,
      layersMode,
      zoomButtons,
    }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [containerId, token, JSON.stringify(layers), showXY, identifyOnClick, isEmbeddedToggle, background, layersMode, zoomButtons],
  );

  const { isLoading, error } = useGovMap(mapOptions);

  if (error) {
    return <div className="govmap-error">שגיאה בטעינת המפה: {error.message}</div>;
  }

  return (
    <div>
      {isLoading && <div className="govmap-loading">טוען מפה...</div>}
      <div
        id={containerId}
        ref={mapRef}
        style={{ width, height }}
      />
    </div>
  );
}

export default GovMap;
