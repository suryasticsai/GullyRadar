import { isValidLatLng } from '../../utils/format.js';

export function placeActionsFor(place) {
  if (!place || !isValidLatLng(Number(place.lat), Number(place.lng))) return [];
  const name = place.name || 'Destination';
  return [
    { type: 'open_map', label: 'Open map', icon: 'map-location-dot', lat: Number(place.lat), lng: Number(place.lng), name, zoom: 15 },
    { type: 'navigate', label: 'Navigate', icon: 'diamond-turn-right', lat: Number(place.lat), lng: Number(place.lng), name },
    { type: 'preview_route', label: 'Preview route', icon: 'route', lat: Number(place.lat), lng: Number(place.lng), name },
  ];
}
