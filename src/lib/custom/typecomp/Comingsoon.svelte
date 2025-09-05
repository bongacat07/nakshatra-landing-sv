<script lang="ts">
  import { onMount } from "svelte";

  export let text: string = "Coming Soon...";
  export let speed: number = 150; // typing speed in ms
  export let pause: number = 1000; // pause before restarting in ms

  let displayText = "";
  let index = 0;
  let forward = true;

  function typeWriter() {
    if (forward) {
      displayText += text[index];
      index++;
      if (index === text.length) {
        forward = false;
        setTimeout(typeWriter, pause);
        return;
      }
    } else {
      displayText = displayText.slice(0, -1);
      index--;
      if (index === 0) {
        forward = true;
      }
    }
    setTimeout(typeWriter, speed);
  }

  onMount(() => {
    typeWriter();
  });
</script>

<div class="w-full h-screen flex items-center justify-center ">
  <h1 class="font-mulish text-[#ABEDF8] text-4xl sm:text-5xl md:text-6xl text-center">
    {displayText}<span class="blinking-cursor">|</span>
  </h1>
</div>

<style>
  .blinking-cursor {
    display: inline-block;
    width: 1ch;
    animation: blink 1s infinite;
  }

  @keyframes blink {
    0%, 50% { opacity: 1; }
    50.01%, 100% { opacity: 0; }
  }
</style>
