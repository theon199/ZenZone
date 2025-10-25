<script>
  import { onMount } from 'svelte';
  import 'leaflet/dist/leaflet.css';
  import { browser } from '$app/environment';

  export let spots;
  let mapElement;
  let map;
  let L;

  onMount(async () => {
    if (browser) {
      const leaflet = await import('leaflet');
      L = leaflet.default;

      map = L.map(mapElement).setView([51.505, -0.09], 13);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      }).addTo(map);

      // It's important to invalidate the size of the map after the container has been rendered
      // and the dimensions are set.
      setTimeout(() => {
        map.invalidateSize();
      }, 0);
    }
  });

  $: if (map && spots) {
    // Clear existing markers
    map.eachLayer(layer => {
      if (layer instanceof L.Marker) {
        map.removeLayer(layer);
      }
    });

    // Add new markers
    spots.forEach(spot => {
      const marker = L.marker([spot.lat, spot.lng]).addTo(map);
      marker.bindPopup(`<b>${spot.name}</b><br><a href="/spots/${spot.id}">View details</a>`);
    });

    // Adjust map view to fit all markers
    if (spots.length > 0) {
      const group = new L.featureGroup(spots.map(spot => L.marker([spot.lat, spot.lng])));
      map.fitBounds(group.getBounds().pad(0.5));
    }
  }
</script>

<div bind:this={mapElement} class="w-full h-full" style="height: 100%;"></div>
