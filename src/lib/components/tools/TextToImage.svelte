<script lang="ts">
  import { openai, checkOpenAIAvailability } from "$lib/services/openai";

  let prompt = "";
  let imageUrl: string | null = null;
  let isLoading = false;
  let style: "vivid" | "natural" = "vivid";
  let errorMsg = "";

  async function handleGenerate() {
    if (!prompt.trim()) {
      errorMsg = "Please enter a description.";
      return;
    }
    errorMsg = "";
    try {
      checkOpenAIAvailability();
      isLoading = true;
      const response = await openai.images.generate({
        model: "dall-e-3",
        prompt,
        n: 1,
        size: "1024x1024",
        quality: "standard",
        style,
      });
      imageUrl = response.data?.[0]?.url || null;
    } catch (error: any) {
      errorMsg = error.message || "Image generation failed.";
    } finally {
      isLoading = false;
    }
  }

  async function handleDownload() {
    if (!imageUrl) return;
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `image-${Date.now()}.png`;
    a.click();
  }
</script>

<div>
  <h1>Text to Image Generator</h1>
  <p>Generate images from text descriptions using DALL-E 3.</p>

  <div>
    <label>
      Prompt:<br />
      <textarea
        bind:value={prompt}
        rows="5"
        style="width:100%;"
        placeholder="Describe the image..."
      ></textarea>
    </label>

    <div>
      <label
        ><input type="radio" bind:group={style} value="vivid" /> Vivid</label
      >
      <label
        ><input type="radio" bind:group={style} value="natural" /> Natural</label
      >
    </div>

    {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}

    <button on:click={handleGenerate} disabled={isLoading || !prompt.trim()}>
      {isLoading ? "Generating..." : "Generate Image"}
    </button>
  </div>

  {#if imageUrl}
    <div style="margin-top: 1rem;">
      <!-- svelte-ignore a11y-missing-attribute -->
      <img src={imageUrl} style="max-width: 100%;" />
      <br />
      <button on:click={handleDownload}>Download</button>
    </div>
  {/if}
</div>
