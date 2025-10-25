<script>
  import { page } from '$app/stores';
  import { spots, updateSpot, deleteSpot } from '$lib/store.js';
  import { goto } from '$app/navigation';
  import SpotForm from '$lib/components/SpotForm.svelte';

  let spot;
  $: spot = $spots.find(s => s.id === $page.params.id);

  const handleSave = () => {
    updateSpot(spot.id, spot);
    goto('/spots');
  };

  const handleDelete = () => {
    if (confirm('Are you sure you want to delete this spot?')) {
      deleteSpot(spot.id);
      goto('/spots');
    }
  };
</script>

{#if spot}
  <h1 class="text-3xl font-bold mb-4">Edit Spot: {spot.name}</h1>
  <SpotForm spot={spot} onSave={handleSave} />
  <div class="mt-8 flex justify-end">
    <button on:click={handleDelete} class="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded mr-4">
      Delete
    </button>
  </div>
{:else}
  <p>Loading spot...</p>
{/if}
