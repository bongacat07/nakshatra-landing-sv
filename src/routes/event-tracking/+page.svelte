<script lang="ts">
    import Footer from "$lib/custom/footer/footer.svelte";
    import Navbar from "$lib/custom/navbar/Navbar.svelte";
    import Button from "$lib/components/ui/button/button.svelte";
    import heroImg from '$lib/assets/herosec2.png';
</script>




<Navbar />
<div class="] text-gray-200 font-mulish px-6 md:px-16 py-20">
  <!-- Section Heading -->
  <div class="text-center max-w-3xl mx-auto mb-16">
    <h2 class="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 text-white">
      Real-Time Event Tracking
    </h2>
    <p class="text-base sm:text-lg md:text-xl leading-relaxed text-gray-300">
      Managing events in large venues can be chaotic. Nakshatra’s Event Tracking provides live monitoring, attendee navigation, and analytics to ensure events run smoothly and safely.
    </p>
  </div>

  <!-- Key Features with icons -->
  <div class="grid gap-12 md:grid-cols-3 mb-16 text-center">
    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3M3 11h18M5 19h14v2H5v-2z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Live Monitoring</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Track attendees’ locations and movement patterns in real time to prevent overcrowding and ensure safety.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M3 6h18M3 14h18M3 18h18"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Attendee Navigation</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Provide visitors with interactive maps to reach sessions, booths, or points of interest quickly and efficiently.
      </p>
    </div>

    <div class="flex flex-col items-center">
      <div class="bg-[#0B2B55] p-4 rounded-full mb-4">
        <svg xmlns="http://www.w3.org/2000/svg" class="h-10 w-10 text-[#ABEDF8]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 17v-6h6v6m2 4H7a2 2 0 01-2-2V5a2 2 0 012-2h10a2 2 0 012 2v14a2 2 0 01-2 2z"/>
        </svg>
      </div>
      <h3 class="text-xl sm:text-2xl font-semibold text-[#ABEDF8] mb-2">Analytics & Insights</h3>
      <p class="text-gray-300 text-sm sm:text-base">
        Understand crowd flow, popular areas, and engagement levels to optimize future events and logistics.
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
          Manage student events, exhibitions, and orientations with real-time attendee tracking and smooth navigation.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Malls & Retail Events</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Ensure shoppers can locate promotions, booths, or live activities efficiently without congestion.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Exhibitions & Conferences</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Keep track of attendees, provide interactive navigation, and optimize booth engagement with live insights.
        </p>
      </div>
      <div class="p-6 bg-[#0B2B55] rounded-lg hover:scale-105 transition-transform duration-300">
        <h4 class="font-semibold text-[#ABEDF8] mb-2">Theme Parks & Entertainment</h4>
        <p class="text-gray-300 text-sm sm:text-base">
          Visitors can navigate attractions, shows, and facilities efficiently while operators monitor crowd density.
        </p>
      </div>
    </div>
  </div>
</div>

<Footer />
