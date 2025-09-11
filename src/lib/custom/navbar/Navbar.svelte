<script lang="ts">
  import { NavigationMenu } from "bits-ui";
  import { ChevronDown, Menu, X } from "lucide-svelte";
  import cn from "clsx";

	import Button from "$lib/components/ui/button/button.svelte";

  let mobileMenuOpen = false;
  let openAccordions: string[] = [];

  const toggleAccordion = (section: string) => {
    if (openAccordions.includes(section)) {
      openAccordions = openAccordions.filter(item => item !== section);
    } else {
      openAccordions = [...openAccordions, section];
    }
  };
 
  const components: { title: string; href: string; description: string }[] = [
    {
      title: "Event Tracking",
      href: "/event-tracking",
      description:
        "Real-time mapping of events, attendees, and activities for seamless coordination."
    },
    {
      title: "Indoor Mapping",
      href: "/indoor-mapping",
      description:
        "Step-by-step guidance through complex indoor spaces with precision."
    },
    {
      title: "AR navigation",
      href: "/ar-mapping",
      description:
        "Immersive 3D and augmented reality maps for interactive exploration and engagement."
    },
    {
      title: "Smart Emergency Evacuations",
      href: "/smart-evac",
      description: "Dynamic evacuation routes powered by live sensor data and digital twins."
    },
    
  ];
 const usecases: { title: string; href: string; description: string }[] = [
    {
      title: "Airports",
      href: "/airports",
      description:
        "Seamless passenger navigation, safety, and real-time monitoring for efficient travel experiences."
    },
    {
      title: "Malls and Retail",
      href: "/malls-retail",
      description:
        "Indoor navigation with targeted offers, analytics, and safety-first evacuation support."
    },
    {
      title: "Theme parks",
      href: "/theme-parks",
      description:
        "Smart maps that optimize rides, reduce wait times, and enhance visitor fun."
    },
    {
      title: "Universities",
      href: "/universities",
      description: "Helping students, parents, and visitors explore and engage with campuses effortlessly."
    },
    {
      title: "Government and Complexes",
      href: "/campuses",
      description:
        "Interactive maps for navigation, event booking, and emergency readiness."
    },
    {
      title: "Hospitals",
      href: "/hospitals",
      description:
        "Easy navigation for patients and staff, combined with critical emergency evacuation systems."
    }
  ];

  const ourMapsItems = [
    { href: "https://mit.nakshatramaps.com/", title: "MIT", content: "Interactive Map of MIT, Manipal" },
    { href: "https://openhorizonrobotics.github.io/", title: "MIT, Revels", content: "Event Tracking for Revels'25" },
    { href: "https://www.nakshatramaps.com/MapMIT%20v2.0.pdf", title: "MIT, Static Map", content: "MIT Static Map" }
  ];

  type ListItemProps = {
    className?: string;
    title: string;
    href: string;
    content: string;
  };
</script>
 
{#snippet ListItem({ className, title, content, href }: ListItemProps)}
  <li>
    <NavigationMenu.Link
      class={cn(
        "hover:bg-white/10 hover:text-white focus:bg-white/10 focus:text-white outline-hidden block select-none space-y-2 rounded-md p-3 leading-none no- transition-all duration-300",
        className
      )}
      {href}
    >
      <div class="text-xl font-medium  text-[#ABEDF8] leading-none">{title}</div>
      <p class="text-white  line-clamp-2 text-sm leading-snug">
        {content}
      </p>
    </NavigationMenu.Link>
  </li>
{/snippet}

<!-- Floating Navigation Container -->
<div class="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 w-full max-w-7xl px-4">
  <NavigationMenu.Root
  class="font-mulish font-light bg-black/20 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl shadow-black/25" style="#ABEDF8"
>

    <div class="flex items-center justify-between px-8 py-5">
      <!-- Logo Section -->
      <a href="/" class="flex items-center gap-2 flex-shrink-0">
        <img src="src/lib/assets/hero.png" alt="Logo" class="h-8 w-auto" />
      </a>

      <!-- Desktop Navigation Menu -->
      <NavigationMenu.List class="hidden lg:flex list-none items-center justify-center gap-8">
        
        <!-- Home Link -->
        <NavigationMenu.Item>
          <NavigationMenu.Link
            class="text-[#ABEDF8] text-lg hover:text-blue-900 hover:bg-white/10 hover:outline  hover:outline-white/10 focus:bg-white/10 focus:text-blue-900 focus:outline-hidden inline-flex h-10 w-max items-center justify-center rounded-xl bg-transparent px-4 py-2  font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50"
            href="/"
          >
            Home
          </NavigationMenu.Link>
        </NavigationMenu.Item>
      
        <!-- Use Cases Dropdown -->
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            class="text-[#ABEDF8] hover:text-blue-900 hover:bg-white/10 hover:outline  hover:outline-white/10 focus-visible:bg-white/10 focus-visible:text-blue-900 focus-visible:outline-hidden group inline-flex h-10 w-max items-center justify-center rounded-xl bg-transparent px-4 py-2 text-lg font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-white/10 data-[state=open]:text-blue-900"
          >
            Use Casess
            <ChevronDown
              class="relative top-[1px] ml-1 size-3 transition-transform duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content
            class="data-[motion=from-end]:animate-enter-from-right data-[motion=from-start]:animate-enter-from-left data-[motion=to-end]:animate-exit-to-right data-[motion=to-start]:animate-exit-to-left absolute left-0 top-0 w-full sm:w-auto"
          >
            <div class="bg-black border-2 border-white/10 rounded-2xl shadow-2xl mt-2">
              <ul class="grid gap-3 p-6 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                {#each usecases as usecase (usecase.title)}
                  {@render ListItem({
                    href: usecase.href,
                    title: usecase.title,
                    content: usecase.description
                  })}
                {/each}
              </ul>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <!-- Solutions Dropdown -->
        <NavigationMenu.Item>
          <NavigationMenu.Trigger
            class="text-[#ABEDF8] hover:text-blue-900 hover:bg-white/10 hover:outline  hover:outline-white/10 focus-visible:bg-white/10 focus-visible:text-blue-900 focus-visible:outline-hidden group inline-flex h-10 w-max items-center justify-center rounded-xl bg-transparent px-4 py-2 text-lg font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-white/10 data-[state=open]:text-blue-900"
          >
            Solutions
            <ChevronDown
              class="relative top-[1px] ml-1 size-3 transition-transform duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content
            class="data-[motion=from-end]:animate-enter-from-right data-[motion=from-start]:animate-enter-from-left data-[motion=to-end]:animate-exit-to-right data-[motion=to-start]:animate-exit-to-left absolute left-0 top-0 w-full sm:w-auto"
          >
            <div class="bg-black border-2 border-white/10 rounded-2xl shadow-2xl mt-2">
              <ul class="grid gap-3 p-6 sm:w-[400px] md:w-[500px] md:grid-cols-2 lg:w-[600px]">
                {#each components as component (component.title)}
                  {@render ListItem({
                    href: component.href,
                    title: component.title,
                    content: component.description
                  })}
                {/each}
              </ul>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>

        <!-- Our Maps Dropdown -->
        <NavigationMenu.Item value="getting-started">
          <NavigationMenu.Trigger
            class="text-[#ABEDF8] hover:text-blue-900 hover:bg-white/10 hover:outline  hover:outline-white/10 focus-visible:bg-white/10 focus-visible:text-blue-900 focus-visible:outline-hidden group inline-flex h-10 w-max items-center justify-center rounded-xl bg-transparent px-4 py-2 text-lg font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50 data-[state=open]:bg-white/10 data-[state=open]:text-blue-900"
          >
            Our Maps
            <ChevronDown
              class="relative top-[1px] ml-1 size-3 transition-transform duration-300 group-data-[state=open]:rotate-180"
              aria-hidden="true"
            />
          </NavigationMenu.Trigger>
          <NavigationMenu.Content
            class="data-[motion=from-end]:animate-enter-from-right data-[motion=from-start]:animate-enter-from-left data-[motion=to-end]:animate-exit-to-right data-[motion=to-start]:animate-exit-to-left absolute left-0 top-0 w-full sm:w-auto"
          >
            <div class="bg-black border-2 border-white/10 rounded-2xl shadow-2xl mt-2">
              <ul class="m-0 grid list-none gap-x-2.5 p-6 sm:w-[600px] sm:grid-flow-col sm:grid-rows-3">
                <li class="row-span-3 mb-2 sm:mb-0">
                  <NavigationMenu.Link
                    href="/"
                    class="bg-gradient-to-b from-white/5 to-white/10 outline-hidden flex h-full w-full select-none flex-col justify-end rounded-xl p-6 no- focus:shadow-md hover:from-white/10 hover:to-white/20 transition-all duration-300"
                  >
                    <div class="mb-2 mt-4 text-lg font-medium text-white">Nakshatra</div>
                    <p class="text-gray-300 text-sm leading-tight">
                      Mapping spaces others can't reach.
                    </p>
                  </NavigationMenu.Link>
                </li>
       
              {#each ourMapsItems as item}
  {@render ListItem(item)}
{/each}
              </ul>
            </div>
          </NavigationMenu.Content>
        </NavigationMenu.Item>
        
        <!-- Documentation Link -->
        <NavigationMenu.Item>
          <NavigationMenu.Link
            class="text-[#ABEDF8] hover:text-blue-900 hover:bg-white/10 hover:outline  hover:outline-white/10 focus:bg-white/10 focus:text-blue-900 focus:outline-hidden inline-flex h-10 w-max items-center justify-center rounded-xl bg-transparent px-4 py-2 text-lg font-medium transition-all duration-300 disabled:pointer-events-none disabled:opacity-50"
            href="/docs"
          >
            Pricing
          </NavigationMenu.Link>
        </NavigationMenu.Item>
        
        <NavigationMenu.Indicator
          class="data-[state=hidden]:animate-fade-out data-[state=visible]:animate-fade-in top-full z-10 flex h-2.5 items-end justify-center overflow-hidden opacity-100 transition-[all,transform_250ms_ease] duration-200 data-[state=hidden]:opacity-0"
        >
          <div class="bg-white/20 relative top-[70%] size-2.5 rotate-[45deg] rounded-tl-[2px]"></div>
        </NavigationMenu.Indicator>
      </NavigationMenu.List>

      <!-- Mobile Hamburger Menu Button -->
      <button 
        class="lg:hidden text-[#ABEDF8] hover:text-white p-2 rounded-xl hover:bg-white/10 transition-all duration-300"
        on:click={() => mobileMenuOpen = !mobileMenuOpen}
      >
        {#if mobileMenuOpen}
          <X class="h-6 w-6" />
        {:else}
          <Menu class="h-6 w-6" />
        {/if}
      </button>

      <!-- Desktop Contact Button -->
      <div class="flex-shrink-0 hidden lg:block">
        <Button class="bg-[#05193A] hover:bg-[#ABEDF8] text-white hover:text-blue-700 transition-all duration-300 rounded-xl px-6">
          Contact Us
        </Button>
      </div>
    </div>

    <!-- Desktop Viewport for dropdowns -->
    <div class="perspective-[2000px] absolute left-0 top-full flex w-full justify-center">
      <NavigationMenu.Viewport
        class="relative mt-2.5 h-[var(--bits-navigation-menu-viewport-height)] w-full origin-[top_center] overflow-hidden transition-[width,_height] duration-300 sm:w-[var(--bits-navigation-menu-viewport-width)]"
      />
    </div>
  </NavigationMenu.Root>
</div>

<!-- Mobile Menu Overlay -->
{#if mobileMenuOpen}
  <button class="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 lg:hidden" on:click={() => mobileMenuOpen = false} aria-label="Close mobile menu"></button>
  
  <!-- Mobile Menu -->
  <div class="fixed top-20 left-4 right-4 h-screen bg-black/90 backdrop-blur-lg border border-white/10 rounded-2xl shadow-2xl z-50 lg:hidden overflow-y-auto">
    <div class="p-6">
      
      <!-- Home Link -->
      <a href="/" class="block text-[#ABEDF8] text-lg font-medium py-4 px-4 hover:bg-white/10 rounded-xl transition-all duration-300">
        Home
      </a>

      <!-- Use Cases Accordion -->
      <div class="border-b border-white/10">
        <button 
          class="flex items-center justify-between w-full text-[#ABEDF8] text-lg font-medium py-4 px-4 hover:bg-white/10 rounded-xl transition-all duration-300"
          on:click={() => toggleAccordion('usecases')}
        >
          Use Cases
          <ChevronDown class={`size-4 transition-transform duration-300 ${openAccordions.includes('usecases') ? 'rotate-180' : ''}`} />
        </button>
        {#if openAccordions.includes('usecases')}
          <div class="pb-4">
            {#each usecases as usecase}
              <a 
                href={usecase.href}
                class="block p-4 mx-2 mb-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                on:click={() => mobileMenuOpen = false}
              >
                <div class="text-[#ABEDF8] font-medium mb-1">{usecase.title}</div>
                <div class="text-white text-sm opacity-80 line-clamp-2">{usecase.description}</div>
              </a>
            {/each}
          </div>
        {/if}
      </div>

      <!-- Solutions Accordion -->
      <div class="border-b border-white/10">
        <button 
          class="flex items-center justify-between w-full text-[#ABEDF8] text-lg font-medium py-4 px-4 hover:bg-white/10 rounded-xl transition-all duration-300"
          on:click={() => toggleAccordion('solutions')}
        >
          Solutions
          <ChevronDown class={`size-4 transition-transform duration-300 ${openAccordions.includes('solutions') ? 'rotate-180' : ''}`} />
        </button>
        {#if openAccordions.includes('solutions')}
          <div class="pb-4">
            {#each components as component}
              <a 
                href={component.href}
                class="block p-4 mx-2 mb-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                on:click={() => mobileMenuOpen = false}
              >
                <div class="text-[#ABEDF8] font-medium mb-1">{component.title}</div>
                <div class="text-white text-sm opacity-80 line-clamp-2">{component.description}</div>
              </a>
            {/each}
          </div>
        {/if}
      </div>

      <!-- Our Maps Accordion -->
      <div class="border-b border-white/10">
        <button 
          class="flex items-center justify-between w-full text-[#ABEDF8] text-lg font-medium py-4 px-4 hover:bg-white/10 rounded-xl transition-all duration-300"
          on:click={() => toggleAccordion('ourmaps')}
        >
          Our Maps
          <ChevronDown class={`size-4 transition-transform duration-300 ${openAccordions.includes('ourmaps') ? 'rotate-180' : ''}`} />
        </button>
        {#if openAccordions.includes('ourmaps')}
          <div class="pb-4">
            <!-- Featured Item -->
            <a 
              href="/"
              class="block p-4 mx-2 mb-4 rounded-xl bg-gradient-to-b from-white/5 to-white/10 hover:from-white/10 hover:to-white/20 transition-all duration-300"
              on:click={() => mobileMenuOpen = false}
            >
              <div class="text-white font-medium mb-1">Nakshatra</div>
              <div class="text-gray-300 text-sm">Mapping spaces others can't reach.</div>
            </a>
            
            {#each ourMapsItems as item}
              <a 
                href={item.href}
                class="block p-4 mx-2 mb-2 rounded-xl hover:bg-white/10 transition-all duration-300"
                on:click={() => mobileMenuOpen = false}
              >
                <div class="text-[#ABEDF8] font-medium mb-1">{item.title}</div>
                <div class="text-white text-sm opacity-80 line-clamp-2">{item.content}</div>
              </a>
            {/each}
          </div>
        {/if}
      </div>

      <!-- Pricing Link -->
      <a href="/docs" class="block text-[#ABEDF8] text-lg font-medium py-4 px-4 hover:bg-white/10 rounded-xl transition-all duration-300">
        Pricing
      </a>

      <!-- Mobile Contact Button -->
      <div class="pt-4">
        <Button class="w-full bg-[#05193A] hover:bg-[#ABEDF8] text-white hover:text-blue-700 transition-all duration-300 rounded-xl px-6">
          Contact Us
        </Button>
      </div>

    </div>
  </div>
{/if}