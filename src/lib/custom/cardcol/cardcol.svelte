<script lang="ts">
  import { FerrisWheel, Landmark, Hospital, Plane, University, ScanBarcode } from "lucide-svelte";
</script>

<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 m-8">
  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <Plane size={32} color="#ABEDF8" /> Airports
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Gate, lounge, baggage navigation</li>
        <li>Quick access to food & shops</li>
        <li>Assist passengers & staff</li>
      </ul>
    </div>
  </div>

  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <FerrisWheel size={32} color="#ABEDF8" /> Theme Parks
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Map rides, shows, food zones</li>
        <li>Track wait times & paths</li>
        <li>Improve visitor flow</li>
      </ul>
    </div>
  </div>

  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <Hospital size={32} color="#ABEDF8" /> Hospitals
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Find wards, OPDs, diagnostics</li>
        <li>Emergency routes for staff</li>
        <li>Smart evacuation support</li>
      </ul>
    </div>
  </div>

  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <ScanBarcode size={32} color="#ABEDF8" /> Malls and Retail
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Locate stores & amenities</li>
        <li>Show live offers on map</li>
        <li>Drive footfall with promos</li>
      </ul>
    </div>
  </div>

  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <Landmark size={32} color="#ABEDF8" /> Government
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Department-level navigation</li>
        <li>Appointment & counter info</li>
        <li>Emergency guidance system</li>
      </ul>
    </div>
  </div>

  <div class="box">
    <div class="flex items-center gap-2 font-mulish font-semibold text-3xl text-[#ABEDF8]">
      <University size={32} color="#ABEDF8" /> Universities
    </div>
    <div>
      <ul class="text-xl leading-relaxed">
        <li>Navigate classrooms & labs</li>
        <li>View live event locations</li>
        <li>Assist students & visitors</li>
      </ul>
    </div>
  </div>
</div>
