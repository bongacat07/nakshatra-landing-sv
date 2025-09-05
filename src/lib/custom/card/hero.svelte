<script>
  import heroImg from '$lib/assets/herosec2.png';
  import Button from '$lib/components/ui/button/button.svelte';
</script>

<div class="min-h-screen flex flex-col lg:flex-row pt-20 lg:pt-0">
  <!-- Left section -->
  <div class="p-6 lg:p-12 w-full lg:w-3/5 flex flex-col justify-center">
<div class="space-y-6 text-center lg:text-left flex flex-col">
  <!-- Nav Card -->
  <div class="order-2 lg:order-1 flex justify-center lg:justify-start">
    <div class="nav-card">
      Smart navigation for complex spaces.
    </div>
  </div>

  <!-- Heading -->
  <div class="order-1 lg:order-2 font-mulish font-bold text-4xl sm:text-5xl lg:text-6xl">
    Find your Way. Stay Informed. <br class="hidden sm:block" />Stay Safe
  </div>

  <!-- Paragraph -->
  <div class="order-3 font-mulish font-light leading-relaxed text-base sm:text-lg lg:text-[18px]">
    We map the spaces others can't reach. Interactive navigation, live safety
    monitoring, and emergency evacuation systems for 
    airports, hospitals, universities, and industrial facilities. Stop losing
    visitors in your complex—start guiding them safely.
  </div>

  <!-- Button -->
  <div class="order-4">
    <Button
      class="font-mulish font-medium text-white px-6 py-3 rounded-lg transition-colors bg-[#05193A] hover:bg-[#ABEDF8] w-36 h-12 hover:text-blue-600"
    >
      <a
  href="/contact-us"
  class="font-mulish font-medium text-white px-6 py-3 rounded-lg transition-colors bg-[#05193A] hover:bg-[#ABEDF8] w-36 h-12 hover:text-blue-600 flex items-center justify-center"
>
  Contact Us
</a>

    </Button>
  </div>
</div>

  </div>

  <!-- Right section -->
  <div class="p-6 w-full lg:w-2/5 flex items-center justify-center">
    <img
      src={heroImg}
      alt="Hero"
      class="max-w-full h-auto drop-shadow-[0_10px_25px_rgba(0,0,0,0.75)]"
    />
  </div>
</div>

<style>
  .nav-card {
    font-family: 'Mulish', sans-serif;
    font-weight: 300;
    background-color: hsl(0, 0%, 5%);
    border-radius: 1rem;
    padding: 0.5rem 1rem;
    display: inline-flex;
    position: relative;
    align-items: center;
  }
  @property --angle {
    syntax: "<angle>";
    initial-value: 0deg;
    inherits: false;
  }
  .nav-card::after,
  .nav-card::before {
    content: '';
    position: absolute;
    top: -3px;
    left: -3px;
    right: -3px;
    bottom: -3px;
    background: conic-gradient(from var(--angle), transparent 0.5%, #ABEDF8);
    z-index: -1;
    border-radius: 1rem;
    animation: 3s spin linear infinite;
  }
  .nav-card::before {
    filter: blur(1.5rem);
    opacity: 0.5;
  }
  @keyframes spin {
    from {
      --angle: 0deg;
    }
    to {
      --angle: 360deg;
    }
  }
</style>
