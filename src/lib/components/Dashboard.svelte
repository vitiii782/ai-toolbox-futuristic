<script lang="ts">
  function openTool(path: string) {
    window.location.hash = path;
  }

  const tools = [
    {
      name: "Holo-Image Generator",
      path: "/text-to-image",
      desc: "Create images from text using DALL-E 3",
    },
    {
      name: "Text Humanizer",
      path: "/humanizer",
      desc: "Make AI text sound natural",
    },
    {
      name: "Image Analyzer",
      path: "/vision",
      desc: "Analyze images with GPT-4o Vision",
    },
    {
      name: "Grammar Checker",
      path: "/grammar",
      desc: "Fix grammar and spelling",
    },
    {
      name: "Text Summarizer",
      path: "/summarizer",
      desc: "Summarize long texts",
    },
    { name: "Code Formatter", path: "/code", desc: "Format and explain code" },
    {
      name: "Translator",
      path: "/translator",
      desc: "Translate to multiple languages",
    },
    { name: "Video Generator", path: "/text-to-video", desc: "Coming soon" },
  ];
</script>

<div>
  <h1>AI ToolBox Pro</h1>
  <p>Select a tool below to get started.</p>

  <div
    style="display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 1rem; margin-top: 1.5rem;"
  >
    {#each tools as tool}
      <div
        style="border: 1px solid #ccc; padding: 1rem; cursor: pointer;"
        role="button"
        tabindex="0"
        on:click={() => openTool(tool.path)}
        on:keydown={(e) => e.key === "Enter" && openTool(tool.path)}
      >
        <h3>{tool.name}</h3>
        <p>{tool.desc}</p>
        <button on:click|stopPropagation={() => openTool(tool.path)}
          >Open →</button
        >
      </div>
    {/each}
  </div>
</div>
