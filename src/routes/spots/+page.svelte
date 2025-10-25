<script>
  import { spots } from '$lib/store.js';
  import SpotCard from '$lib/components/SpotCard.svelte';

  let searchTerm = '';
  let ratingFilter = 0;
  let favoritesOnly = false;

  $: filteredSpots = $spots.filter(spot => {
    const searchMatch = spot.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                        spot.description.toLowerCase().includes(searchTerm.toLowerCase());
    const ratingMatch = ratingFilter === 0 || spot.rating >= ratingFilter;
    const favoritesMatch = !favoritesOnly || spot.isFavorite;
    return searchMatch && ratingMatch && favoritesMatch;
  });
</script>

<h1 class="text-3xl font-bold mb-4">My Spots</h1>

<div class="bg-white p-4 rounded-lg shadow mb-8">
  <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
    <input type="text" placeholder="Search..." bind:value={searchTerm} class="p-2 border rounded">
    <select bind:value={ratingFilter} class="p-2 border rounded">
      <option value={0}>All Ratings</option>
      <option value={1}>1+ Stars</option>
      <option value={2}>2+ Stars</option>
      <option value={3}>3+ Stars</option>
      <option value={4}>4+ Stars</option>
      <option value={5}>5 Stars</option>
    </select>
    <label class="flex items-center">
      <input type="checkbox" bind:checked={favoritesOnly} class="mr-2">
      Favorites Only
    </label>
  </div>
</div>

<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
  {#each filteredSpots as spot}
    <SpotCard {spot} />
  {/each}
</div>
