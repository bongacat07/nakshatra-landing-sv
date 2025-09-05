<script lang="ts">
    import Footer from "$lib/custom/footer/footer.svelte";
    import Navbar from "$lib/custom/navbar/Navbar.svelte";
</script>

<Navbar />

<div class=" text-gray-200 font-mulish px-6 md:px-16 py-20">
  <!-- Section Heading -->
  <div class="text-center max-w-3xl mx-auto mb-16">
    <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
      Indoor Mapping Solutions
    </h2>
    <p class="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
      Large indoor spaces are often confusing and difficult to navigate. Nakshatra’s interactive indoor maps provide precise guidance, help optimize space usage, and enhance visitor experience.
    </p>
  </div>

  <!-- Key Features with icons -->
  <div class="grid gap-12 md:grid-cols-3 mb-16 text-center">
    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <!-- Example Icon -->
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12h18M3 6h18M3 18h18"/></svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Interactive Maps</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        High-precision 2D and 3D indoor maps make navigating large buildings simple and intuitive.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8c1.657 0 3-1.343 3-3S13.657 2 12 2 9 3.343 9 5s1.343 3 3 3zM12 14v4m0 0l2-2m-2 2l-2-2"/></svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">AR Navigation</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Augmented Reality guidance provides turn-by-turn directions indoors for seamless navigation.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3M3 11h18M5 19h14v2H5v-2z"/></svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Space Optimization</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Track usage patterns and optimize room booking, seating, and event management efficiently.
      </p>
    </div>
  </div>

  <!-- Industries / Use Cases -->
  <div class="max-w-5xl mx-auto space-y-12">
    <h3 class="text-2xl sm:text-3xl font-semibold text-white mb-6 text-center">Who Benefits</h3>
    <div class="grid gap-8 md:grid-cols-2">
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Universities & Schools</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Helps students, staff, and visitors find classrooms, labs, and event spaces without getting lost.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Hospitals</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Guides patients and staff to wards, labs, and consultation rooms efficiently.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Malls & Airports</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Visitors can easily locate shops, gates, lounges, and amenities, improving overall experience.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Industrial & Restricted Spaces</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Employees and contractors navigate safely and efficiently in large factories, labs, and refineries.
        </p>
      </div>
    </div>
  </div>
</div>

<Footer />
