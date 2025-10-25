<script>
  import { onMount } from 'svelte';
  import { browser } from '$app/environment';
  import 'leaflet/dist/leaflet.css';

  export let spot;
  export let onSave;

  let mapElement;
  let map;
  let marker;
  let L;

  onMount(async () => {
    if (browser) {
      const leaflet = await import('leaflet');
      L = leaflet.default;

      map = L.map(mapElement).setView([spot.lat, spot.lng], 13);
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
      marker = L.marker([spot.lat, spot.lng]).addTo(map);

      map.on('click', (e) => {
        spot.lat = e.latlng.lat;
        spot.lng = e.latlng.lng;
        marker.setLatLng(e.latlng);
      });

      setTimeout(() => {
        map.invalidateSize();
      }, 0);
    }
  });

  const handlePhotoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        spot.photoBase64 = event.target.result;
      };
      reader.readAsDataURL(file);
    }
  };
</script>

<div class="grid grid-cols-1 md:grid-cols-2 gap-8">
  <div>
    <div class="mb-4">
      <label for="name" class="block font-bold mb-2">Name</label>
      <input type="text" id="name" bind:value={spot.name} class="p-2 border rounded w-full">
    </div>
    <div class="mb-4">
      <label for="description" class="block font-bold mb-2">Description</label>
      <textarea id="description" bind:value={spot.description} class="p-2 border rounded w-full" rows="4"></textarea>
    </div>
    <div class="mb-4">
      <label for="rating" class="block font-bold mb-2">Rating</label>
      <input type="number" id="rating" bind:value={spot.rating} min="1" max="5" class="p-2 border rounded w-full">
    </div>
    <div class="mb-4">
      <label class="flex items-center">
        <input type="checkbox" bind:checked={spot.isFavorite} class="mr-2">
        Favorite
      </label>
    </div>
    <div class="mb-4">
      <label for="notes" class="block font-bold mb-2">Notes</label>
      <textarea id="notes" bind:value={spot.notes} class="p-2 border rounded w-full" rows="4"></textarea>
    </div>
    <div class="mb-4">
      <label for="photo" class="block font-bold mb-2">Photo</label>
      <input type="file" id="photo" on:change={handlePhotoUpload} accept="image/*">
      {#if spot.photoBase64}
        <img src={spot.photoBase64} alt="Spot preview" class="mt-4 rounded-lg shadow-md w-full h-auto object-cover">
      {/if}
    </div>
  </div>
  <div>
    <div bind:this={mapElement} class="w-full h-96 rounded-lg shadow-md"></div>
  </div>
</div>
<div class="mt-8 flex justify-end">
  <button on:click={onSave} class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded">
    Save
  </button>
</div>
