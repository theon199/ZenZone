<script>
  import SpotForm from '$lib/components/SpotForm.svelte';
  import { addSpot } from '$lib/store.js';
  import { goto } from '$app/navigation';

  let newSpot = {
    name: '',
    description: '',
    rating: 3,
    isFavorite: false,
    lat: 51.505,
    lng: -0.09,
    photoBase64: '',
    notes: ''
  };

  const handleSave = () => {
    addSpot(newSpot);
    goto('/spots');
  };
</script>

<h1 class="text-3xl font-bold mb-4">Add New Spot</h1>

<SpotForm spot={newSpot} onSave={handleSave} />
