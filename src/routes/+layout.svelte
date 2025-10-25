<script>
  import Header from '$lib/components/Header.svelte';
  import '../app.css';
</script>

<Header />

<main class="p-8">
  <slot />
</main>
