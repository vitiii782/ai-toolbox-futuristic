<script lang="ts">
  import "./app.css";
  import { onMount } from "svelte";
  import HudSidebar from "./lib/components/HudSidebar.svelte";
  import Dashboard from "./lib/components/Dashboard.svelte";
  import TextToImage from "./lib/components/tools/TextToImage.svelte";
  import TextHumanizer from "./lib/components/tools/TextHumanizer.svelte";
  import TextSummarizer from "./lib/components/tools/TextSummarizer.svelte";
  import GrammarChecker from "./lib/components/tools/GrammarChecker.svelte";
  import CodeFormatter from "./lib/components/tools/CodeFormatter.svelte";
  import Translator from "./lib/components/tools/Translator.svelte";
  import ImageAnalyzer from "./lib/components/tools/ImageAnalyzer.svelte";
  import TextToVideo from "./lib/components/tools/TextToVideo.svelte";
  import Settings from "./lib/components/Settings.svelte";

  let currentRoute = "/";
  let isSidebarOpen = true;

  onMount(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace("#", "") || "/";
      currentRoute = hash;
    };
    window.addEventListener("hashchange", handleHashChange);
    handleHashChange();
    return () => window.removeEventListener("hashchange", handleHashChange);
  });
</script>

<div style="display:flex; height:100vh; width:100%; font-family: sans-serif;">
  <HudSidebar isOpen={isSidebarOpen} bind:currentRoute />

  <main style="flex:1; overflow-y:auto; padding: 2rem;">
    {#if currentRoute === "/"}
      <Dashboard />
    {:else if currentRoute === "/text-to-image"}
      <TextToImage />
    {:else if currentRoute === "/humanizer"}
      <TextHumanizer />
    {:else if currentRoute === "/summarizer"}
      <TextSummarizer />
    {:else if currentRoute === "/grammar"}
      <GrammarChecker />
    {:else if currentRoute === "/code"}
      <CodeFormatter />
    {:else if currentRoute === "/translator"}
      <Translator />
    {:else if currentRoute === "/vision"}
      <ImageAnalyzer />
    {:else if currentRoute === "/text-to-video"}
      <TextToVideo />
    {:else if currentRoute === "/settings"}
      <Settings />
    {:else}
      <p>Select a tool from the sidebar.</p>
    {/if}
  </main>
</div>
