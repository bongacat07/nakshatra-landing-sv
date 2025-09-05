<script lang="ts">
  import Footer from "$lib/custom/footer/footer.svelte";
  import Navbar from "$lib/custom/navbar/Navbar.svelte";
  import Button from "$lib/components/ui/button/button.svelte";
</script>

<Navbar />

<!-- Main Container -->
<div class="grid min-h-screen gap-6 grid-rows-[auto_auto_1fr] px-4 md:px-8 lg:px-16">
  
  <!-- First row (3 columns) -->
  <div class="grid grid-cols-1 md:grid-cols-[1fr_2fr_1fr] gap-4">
    <div class="flex items-center justify-center"></div>
    <div class="flex items-center justify-center"></div>
    <div class="flex items-center justify-center"></div>
  </div>

 <!-- Second row (center text) -->
<div class="flex flex-col items-center justify-center text-center gap-4 p-4 pt-16 md:pt-24">
  <h1 class="text-3xl sm:text-4xl md:text-6xl font-bold mb-2 animate-words leading-tight">
    Evacuate <span>Faster</span>. <span>Safer</span>. <span>Smarter</span>.
  </h1>

  <p class="text-sm sm:text-base md:text-lg text-gray-200 max-w-xl sm:max-w-2xl px-2">
    Real-time evacuation guidance and digital twin monitoring for your facility. Protect people, reduce risk, and stay compliant.
  </p>
</div>

  <!-- Third row (60/40 split) -->
  <div class="grid grid-cols-1 lg:grid-cols-[60%_40%] w-full h-full gap-6">
    <div class="flex items-center justify-center border h-40 lg:h-auto">
      <span class="text-white text-lg md:text-xl">6 (60% of screen)</span>
    </div>

    <div class="flex flex-col sm:flex-row items-center justify-center gap-4">
      <span class="text-white text-lg sm:text-xl font-mulish text-center">
        To see it in action
      </span>
      <Button class="font-mulish font-medium text-white px-6 py-3 rounded-lg 
        w-full sm:w-36 h-12 
        bg-[#05193A] 
        transition-all duration-300 transform 
        hover:bg-[#ABEDF8] hover:text-blue-600 
        hover:scale-105 hover:shadow-lg hover:shadow-blue-400/50">
        Contact Us
      </Button>
    </div>
  </div>
</div>

<!-- Footer + tagline -->
<div class="text-center mt-12 px-6">
  <p class="text-lg sm:text-xl md:text-2xl font-semibold text-gray-200 tracking-wide leading-relaxed">
    Transform your space into a <span class="text-[#ABEDF8]">safe haven</span> unlike ever before
  </p>
</div>
<div class=" text-gray-200 font-mulish px-6 md:px-16 py-16">
  <div class="grid gap-8 md:grid-cols-3 mb-12 text-center">
    <div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Dynamic Guidance</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Routes automatically adapt to hazards and blocked exits, guiding people safely in real time.
      </p>
    </div>
    <div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Sensor Integration</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Works with existing building sensors to detect fire, smoke, or obstacles and update evacuation paths instantly.
      </p>
    </div>
    <div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Management & Monitoring</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Security teams track last-known locations and coordinate rescues, improving efficiency and safety.
      </p>
    </div>
  </div>

  <!-- Industries / Use Cases -->
  <div class="max-w-5xl mx-auto space-y-8">
    <h3 class="text-2xl sm:text-3xl font-semibold text-white mb-4">Who Benefits</h3>
    <div class="grid gap-6 md:grid-cols-2">
      <div>
        <h4 class="font-semibold text-[#ABEDF8]">Universities & Schools</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Ensure students, staff, and visitors evacuate safely during fire drills or real emergencies in large campuses.
        </p>
      </div>
      <div>
        <h4 class="font-semibold text-[#ABEDF8]">Hospitals</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Patients and staff are guided along the safest routes, even when elevators and corridors are blocked.
        </p>
      </div>
      <div>
        <h4 class="font-semibold text-[#ABEDF8]">Malls & Airports</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Visitors avoid congestion, panic, and confusion during emergencies, keeping evacuations smooth.
        </p>
      </div>
      <div>
        <h4 class="font-semibold text-[#ABEDF8]">Industrial & Restricted Spaces</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Workers and visitors navigate safely through factories, refineries, or labs, adhering to strict safety standards.
        </p>
      </div>
    </div>
  </div>
</div>


<Footer />

<style>
  @keyframes wordHighlight {
    0%, 30%, 100% { color: inherit; }
    5%, 25% { color:#ABEDF8; }
  }

  .animate-words span {
    animation: wordHighlight 12s infinite;
    transition: color 0.5s ease;
  }

  .animate-words span:nth-child(1) {
    animation-delay: 0s;
  }
  .animate-words span:nth-child(2) {
    animation-delay: 4s;
  }
  .animate-words span:nth-child(3) {
    animation-delay: 8s;
  }
</style>
