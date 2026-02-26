<script lang="ts">
  export let currentRoute: string = "/";
  export let isOpen: boolean = true;

  const tools = [
    { name: "Dashboard", path: "/" },
    { name: "Holo-Image Generator", path: "/text-to-image" },
    { name: "Video Generator", path: "/text-to-video" },
    { name: "Text Humanizer", path: "/humanizer" },
    { name: "Image Analyzer", path: "/vision" },
    { name: "Grammar Checker", path: "/grammar" },
    { name: "Text Summarizer", path: "/summarizer" },
    { name: "Code Formatter", path: "/code" },
    { name: "Translator", path: "/translator" },
    { name: "Settings", path: "/settings" },
  ];

  function handleNavigate(path: string) {
    window.location.hash = path;
  }
</script>

<aside
  style="width: {isOpen
    ? '220px'
    : '60px'}; border-right: 1px solid #ccc; display:flex; flex-direction:column; padding: 1rem; overflow:hidden; transition: width 0.3s;"
>
  <div style="margin-bottom: 1rem;">
    <strong>AI ToolBox</strong>
    <button on:click={() => (isOpen = !isOpen)} style="margin-left: 0.5rem;"
      >☰</button
    >
  </div>

  <nav>
    {#each tools as tool}
      <div
        role="button"
        tabindex="0"
        on:click={() => handleNavigate(tool.path)}
        on:keydown={(e) => e.key === "Enter" && handleNavigate(tool.path)}
        style="padding: 0.5rem; cursor:pointer; font-weight: {currentRoute ===
        tool.path
          ? 'bold'
          : 'normal'}; background: {currentRoute === tool.path
          ? '#eee'
          : 'transparent'}; margin-bottom: 4px;"
      >
        {#if isOpen}{tool.name}{:else}●{/if}
      </div>
    {/each}
  </nav>
</aside>
