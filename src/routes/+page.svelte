<script>
  import { getStats, importData, exportData } from '$lib/store.js';

  let stats;
  getStats.subscribe(value => {
    stats = value;
  });

  let fileInput;

  const handleImport = () => {
    const file = fileInput.files[0];
    if (file) {
      importData(file);
    }
  };
</script>

<h1 class="text-3xl font-bold mb-4">Dashboard</h1>

<div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
  <div class="bg-white p-4 rounded-lg shadow">
    <h2 class="text-xl font-bold mb-2">Total Spots</h2>
    <p class="text-3xl">{stats.totalSpots}</p>
  </div>
  <div class="bg-white p-4 rounded-lg shadow">
    <h2 class="text-xl font-bold mb-2">Favorite Spots</h2>
    <p class="text-3xl">{stats.favoriteSpots}</p>
  </div>
  <div class="bg-white p-4 rounded-lg shadow">
    <h2 class="text-xl font-bold mb-2">Average Rating</h2>
    <p class="text-3xl">{stats.averageRating}</p>
  </div>
</div>

<div class="bg-white p-4 rounded-lg shadow">
  <h2 class="text-xl font-bold mb-2">Settings</h2>
  <div class="flex items-center">
    <button on:click={exportData} class="bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 px-4 rounded mr-4">
      Backup (Export)
    </button>
    <input type="file" bind:this={fileInput} on:change={handleImport} accept=".json" class="hidden" id="import-file">
    <label for="import-file" class="bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded cursor-pointer">
      Restore (Import)
    </label>
  </div>
</div>
