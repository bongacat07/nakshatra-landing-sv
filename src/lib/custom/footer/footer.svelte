<script lang="ts">
  import Separator from "$lib/components/ui/separator/separator.svelte";
  import { Instagram, Linkedin, Mail } from "lucide-svelte";
</script>

<footer class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 p-6 border-t mt-36">
  
  <div>
    <h3>Company</h3>
    <ul>
      <li><a href="/about-us">About Us</a></li>
      
      <li><a href="/contact">Contact</a></li>
    </ul>
  </div>

  <div>
    <h3>Solutions</h3>
    <ul>
      <li><a href="/event-tracking">Event Tracking</a></li>
      <li><a href="/indoor-mapping">Indoor Mapping</a></li>
      <li><a href="/smartevac">Smart Emergency Evacuations</a></li>
      <li><a href="/ar-mapping">AR-Mapping</a></li>
    </ul>
  </div>

  <div>
    <h3>Our Maps</h3>
    <ul>
      <li><a href="/">India</a></li>
      <li><a href="/">Global</a></li>
      <li><a href="/">Custom Maps</a></li>
    </ul>
  </div>

  <div>
    <h3>Resources</h3>
    <ul>
      <li><a href="/blog">Blog</a></li>
      
      <li><a href="/">Support</a></li>
    </ul>
  </div>

  <div class="col-span-full">
    <Separator class="my-4" />

    <div class="font-mulish flex flex-col sm:flex-row justify-between items-center gap-y-4 sm:gap-y-0">
      <p class="text-sm text-center sm:text-left">
        &copy; {new Date().getFullYear()} Your Company. All rights reserved.
      </p>

      <div class="flex gap-12 social-icons">
        <a href="https://www.instagram.com/nakshatra.maps/" target="_blank" 
  rel="noopener noreferrer"><Instagram size={32} /></a>
        <a href="https://www.linkedin.com/company/nakshatra-mapping-solutions/posts/?feedView=all" target="_blank" 
  rel="noopener noreferrer"><Linkedin size={32} /></a>
        
      </div>
    </div>
  </div>

</footer>

<style>
  footer h3 {
    font-family: 'Mulish', sans-serif;
    font-size: 1.5rem;
    font-weight: 600;
    margin-bottom: 0.5rem;
    color: #ABEDF8;
  }

  footer ul {
    font-family: 'Mulish-light', sans-serif;
    font-size: 1rem;
    color: white;
    list-style: none;
    padding: 0;
  }

  footer ul li {
    margin-bottom: 0.25rem;
  }

  footer ul li a {
    color: white;
    text-decoration: none;
    transition: color 0.2s ease-in-out;
  }

  footer ul li a:hover {
    color: #1e3a8a;
    text-decoration: underline; /* dark blue on hover */
  }

  footer p {
    color: #ABEDF8;
  }

  .social-icons a {
    color: #ABEDF8;
    transition: color 0.2s ease-in-out;
  }

  .social-icons a:hover {
    color: #1e3a8a; /* dark blue on hover */
  }
</style>
