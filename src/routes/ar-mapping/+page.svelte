<script lang="ts">
    import Footer from "$lib/custom/footer/footer.svelte";
    import Navbar from "$lib/custom/navbar/Navbar.svelte";
</script>

<Navbar />

<div class=" text-gray-200 font-mulish px-6 md:px-16 py-20">
  <!-- Section Heading -->
  <div class="text-center max-w-3xl mx-auto mb-16">
    <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
      Augmented Reality (AR) Mapping
    </h2>
    <p class="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
      Large indoor and complex spaces are often difficult to navigate with traditional maps. AR Mapping overlays directions and points of interest directly onto your surroundings, making navigation intuitive, interactive, and engaging.
    </p>
  </div>

  <!-- Key Features with icons -->
  <div class="grid gap-12 md:grid-cols-3 mb-16 text-center">
    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 19V6h13M9 6l-3 3m0 0L3 3m3 6v12"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Immersive Navigation</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Provides turn-by-turn directions overlaid on the real environment for intuitive indoor and outdoor navigation.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6 3V7a2 2 0 00-2-2h-1V3H6v2H5a2 2 0 00-2 2v12a2 2 0 002 2h14a2 2 0 002-2z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Enhanced Engagement</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Highlights points of interest, shops, rooms, or attractions directly in AR, enhancing user experience and interaction.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8m-9 13V9"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Smart Indoor & Outdoor Use</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Works in campuses, malls, airports, museums, and industrial spaces to make orientation easier than ever.
      </p>
    </div>
  </div>

  <!-- Industries / Use Cases -->
  <div class="max-w-5xl mx-auto space-y-12">
    <h3 class="text-2xl sm:text-3xl font-semibold text-white mb-6 text-center">Who Benefits</h3>
    <div class="grid gap-8 md:grid-cols-2">
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Universities & Campuses</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Students and visitors navigate large campuses with AR directions, finding classrooms, labs, and event spaces easily.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Malls & Airports</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Shoppers and travelers locate stores, gates, lounges, and amenities using AR overlays for smooth navigation.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Museums & Attractions</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Visitors explore exhibits and points of interest interactively, with AR highlighting key information and directions.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Industrial & Restricted Spaces</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Contractors and staff navigate complex indoor layouts safely, with AR overlays marking zones, equipment, and hazards.
        </p>
      </div>
    </div>
  </div>
</div>

<Footer />
