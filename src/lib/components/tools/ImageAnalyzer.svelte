<script lang="ts">
  import { openai, checkOpenAIAvailability } from "$lib/services/openai";

  let selectedImage: string | null = null;
  let analysisResult: string | null = null;
  let isAnalyzing = false;
  let fileInput: HTMLInputElement;
  let errorMsg = "";

  const handleFileSelect = (e: Event) => {
    const target = e.target as HTMLInputElement;
    if (target.files && target.files[0]) processFile(target.files[0]);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer?.files[0]) processFile(e.dataTransfer.files[0]);
  };

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      errorMsg = "Must be an image file.";
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      selectedImage = e.target?.result as string;
      analysisResult = null;
      errorMsg = "";
    };
    reader.readAsDataURL(file);
  };

  async function analyzeImage() {
    if (!selectedImage) return;
    try {
      checkOpenAIAvailability();
      isAnalyzing = true;
      errorMsg = "";
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "user",
            content: [
              {
                type: "text",
                text: "Analyze this image. Describe: what you see, dominant colors, objects, any text visible, and the overall mood/setting. Use clear headings and bullet points.",
              },
              { type: "image_url", image_url: { url: selectedImage } },
            ],
          },
        ],
      });
      analysisResult =
        response.choices[0]?.message?.content || "Analysis failed.";
    } catch (e: any) {
      errorMsg = e.message || "Failed.";
    } finally {
      isAnalyzing = false;
    }
  }
</script>

<div>
  <h1>Image Analyzer</h1>
  <p>Upload an image and get a detailed AI analysis using GPT-4o Vision.</p>

  {#if !selectedImage}
    <div
      style="border: 2px dashed #ccc; padding: 3rem; text-align: center; cursor:pointer; margin-top:1rem;"
      on:dragover|preventDefault
      on:drop={handleDrop}
      on:click={() => fileInput.click()}
      role="button"
      tabindex="0"
      on:keydown={(e) => e.key === "Enter" && fileInput.click()}
    >
      <p>Drag & drop an image here, or click to browse</p>
    </div>
    <input
      type="file"
      accept="image/*"
      style="display:none;"
      bind:this={fileInput}
      on:change={handleFileSelect}
    />
  {:else}
    <div style="margin-top:1rem;">
      <!-- svelte-ignore a11y-missing-attribute -->
      <img
        src={selectedImage}
        style="max-width:100%; max-height:400px; object-fit:contain;"
      />
      <br />
      <button
        on:click={() => {
          selectedImage = null;
          analysisResult = null;
        }}>Clear Image</button
      >
      <button
        on:click={analyzeImage}
        disabled={isAnalyzing}
        style="margin-left:0.5rem;"
      >
        {isAnalyzing ? "Analyzing..." : "Analyze Image"}
      </button>
    </div>
  {/if}

  {#if errorMsg}<p style="color:red; margin-top:1rem;">{errorMsg}</p>{/if}

  {#if analysisResult}
    <div style="margin-top:1.5rem; padding:1rem; border:1px solid #ccc;">
      <strong>Analysis Result:</strong>
      <pre
        style="white-space:pre-wrap; margin-top:0.5rem;">{analysisResult}</pre>
    </div>
  {/if}
</div>
