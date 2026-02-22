import { useEffect, useCallback } from 'react';
import { useQuery } from '@tanstack/react-query';
import { loadGovMapScript } from '../api/govmap';

/**
 * Custom React hook for loading the GovMap API and (optionally) initialising a map.
 *
 * Uses React Query for:
 * - Automatic retries with exponential backoff
 * - Request deduplication across components
 * - Caching (the script only loads once)
 * - Built-in loading / error states
 *
 * @param {object}  [mapOptions]                     — options forwarded to `govmap.createMap`
 * @param {string}  [mapOptions.containerId='map']   — DOM id of the map container
 * @param {string}  [mapOptions.token]               — GovMap API token
 * @param {Array}   [mapOptions.layers=[]]            — initial visible layers
 * @param {boolean} [mapOptions.showXY=true]
 * @param {boolean} [mapOptions.identifyOnClick=true]
 * @param {boolean} [mapOptions.isEmbeddedToggle=false]
 * @param {string}  [mapOptions.background='1']
 * @param {number}  [mapOptions.layersMode=1]
 * @param {boolean} [mapOptions.zoomButtons=false]
 *
 * @returns {{ isLoading: boolean, error: Error|null, govmap: object|null, initMap: Function }}
 */
export function useGovMap(mapOptions = {}) {
  const {
    containerId = 'map',
    token,
    layers = [],
    showXY = true,
    identifyOnClick = true,
    isEmbeddedToggle = false,
    background = '1',
    layersMode = 1,
    zoomButtons = false,
  } = mapOptions;

  // Load the GovMap API script via React Query.
  // The query is shared across all hook consumers — the script loads only once.
  const {
    data: govmap,
    isLoading,
    error,
  } = useQuery({
    queryKey: ['govmap-script'],
    queryFn: loadGovMapScript,
    staleTime: Infinity,    // script never goes stale
    gcTime: Infinity,       // keep cached forever
    retry: 3,               // automatic retries with exponential backoff
    refetchOnWindowFocus: false,
  });

  // Once the API is loaded, create the map
  useEffect(() => {
    if (!govmap) return;

    govmap.createMap(containerId, {
      token,
      layers,
      showXY,
      identifyOnClick,
      isEmbeddedToggle,
      background,
      layersMode,
      zoomButtons,
    });
  }, [govmap, containerId, token]);

  /**
   * Imperatively (re-)initialise the map. Useful when consumers need to
   * recreate the map without remounting the component.
   */
  const initMap = useCallback(
    (overrides = {}) => {
      if (!govmap) {
        console.warn('GovMap API not loaded yet');
        return;
      }
      govmap.createMap(overrides.containerId ?? containerId, {
        token,
        layers,
        showXY,
        identifyOnClick,
        isEmbeddedToggle,
        background,
        layersMode,
        zoomButtons,
        ...overrides,
      });
    },
    [govmap, containerId, token, layers, showXY, identifyOnClick, isEmbeddedToggle, background, layersMode, zoomButtons],
  );

  return { isLoading, error, govmap: govmap ?? null, initMap };
}
