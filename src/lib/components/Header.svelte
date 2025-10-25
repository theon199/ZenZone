<script>
  import AmbientPlayer from './AmbientPlayer.svelte';
</script>

<header class="bg-gray-800 text-white p-4 flex justify-between items-center">
  <div class="flex items-center">
    <a href="/" class="text-2xl font-bold">ZenZone</a>
    <nav class="ml-8">
      <a href="/" class="mr-4 hover:text-gray-300">Dashboard</a>
      <a href="/spots" class="mr-4 hover:text-gray-300">My Spots</a>
      <a href="/map" class="hover:text-gray-300">Map</a>
    </nav>
  </div>
  <div class="flex items-center">
    <AmbientPlayer />
    <a href="/spots/new" class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded ml-4">
      New Spot
    </a>
  </div>
</header>
