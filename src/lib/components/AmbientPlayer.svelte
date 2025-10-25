<script>
  import { onMount } from 'svelte';
  import * as Tone from 'tone';
  import { Play, Pause } from 'lucide-svelte';

  let isPlaying = false;
  let synth;
  let reverb;

  onMount(() => {
    // create a polysynth
    synth = new Tone.PolySynth(Tone.Synth, {
      oscillator: {
        type: 'fatsawtooth',
        count: 3,
        spread: 30
      },
      envelope: {
        attack: 1,
        decay: 0.1,
        sustain: 0.5,
        release: 4,
        attackCurve: 'exponential'
      }
    });

    // create a reverb
    reverb = new Tone.Reverb({
      decay: 4,
      wet: 0.4
    }).toDestination();

    // connect the synth to the reverb
    synth.connect(reverb);

    // create a loop
    const loop = new Tone.Loop(time => {
      const chord = ['C4', 'E4', 'G4', 'B4'][Math.floor(Math.random() * 4)];
      synth.triggerAttackRelease(chord, '8n', time);
    }, '4n');

    // set the loop to start at the beginning of the transport
    loop.start(0);

    return () => {
      // dispose of the synth and reverb when the component is destroyed
      synth.dispose();
      reverb.dispose();
      Tone.Transport.stop();
      Tone.Transport.clear(loop);
    };
  });

  const togglePlayback = async () => {
    if (Tone.context.state !== 'running') {
      await Tone.start();
    }
    if (isPlaying) {
      Tone.Transport.pause();
    } else {
      Tone.Transport.start();
    }
    isPlaying = !isPlaying;
  };
</script>

<button on:click={togglePlayback} class="p-2 rounded-full bg-gray-700 hover:bg-gray-600">
  {#if isPlaying}
    <Pause class="w-6 h-6" />
  {:else}
    <Play class="w-6 h-6" />
  {/if}
</button>
