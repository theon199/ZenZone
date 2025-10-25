<script>
  export let spot;
  import { Star } from 'lucide-svelte';

  const maxDescriptionLength = 100;

  $: snippet = spot.description.length > maxDescriptionLength
    ? spot.description.substring(0, maxDescriptionLength) + '...'
    : spot.description;
</script>

<a href={`/spots/${spot.id}`} class="block border rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300">
  <img src={spot.photoBase64} alt={spot.name} class="w-full h-48 object-cover">
  <div class="p-4">
    <h3 class="text-xl font-bold mb-2">{spot.name}</h3>
    <div class="flex items-center mb-2">
      {#each { length: 5 } as _, i}
        <Star class="w-5 h-5" fill={i < spot.rating ? 'gold' : 'none'} stroke="gold" />
      {/each}
    </div>
    <p class="text-gray-600">{snippet}</p>
  </div>
</a>
