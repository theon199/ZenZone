<script>
  import Map from '$lib/components/Map.svelte';
  import { spots } from '$lib/store.js';
</script>

<div class="w-full h-full" style="height: calc(100vh - 8rem);">
  <Map spots={$spots} />
</div>
