<script lang="ts">
  import { openai, checkOpenAIAvailability } from "$lib/services/openai";

  let inputText = "";
  let outputText = "";
  let isLoading = false;
  let tone: "casual" | "professional" | "creative" = "casual";
  let copied = false;
  let errorMsg = "";

  async function handleHumanize() {
    if (!inputText.trim()) {
      errorMsg = "Please enter some text.";
      return;
    }
    errorMsg = "";
    try {
      checkOpenAIAvailability();
      isLoading = true;
      const response = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          {
            role: "system",
            content: `Rewrite the text to sound natural and human-written. Tone: ${tone}.`,
          },
          { role: "user", content: inputText },
        ],
        temperature: 0.8,
      });
      outputText = response.choices[0]?.message?.content || "";
      copied = false;
    } catch (e: any) {
      errorMsg = e.message || "Failed.";
    } finally {
      isLoading = false;
    }
  }

  async function copy() {
    if (!outputText) return;
    await navigator.clipboard.writeText(outputText);
    copied = true;
    setTimeout(() => (copied = false), 2000);
  }
</script>

<div>
  <h1>Text Humanizer</h1>
  <p>Make AI-generated text sound natural and human-written.</p>

  <div>
    <label>
      Tone:
      <select bind:value={tone}>
        <option value="casual">Casual</option>
        <option value="professional">Professional</option>
        <option value="creative">Creative</option>
      </select>
    </label>
  </div>

  <div
    style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem;"
  >
    <div>
      <label
        >Input Text:<br />
        <textarea
          bind:value={inputText}
          rows="12"
          style="width:100%;"
          placeholder="Paste AI text here..."
        ></textarea>
      </label>
      {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}
      <button
        on:click={handleHumanize}
        disabled={isLoading || !inputText.trim()}
      >
        {isLoading ? "Processing..." : "Humanize Text"}
      </button>
    </div>

    <div>
      <strong>Output:</strong><br />
      <textarea value={outputText} readonly rows="12" style="width:100%;"
      ></textarea>
      <button on:click={copy} disabled={!outputText}
        >{copied ? "Copied!" : "Copy"}</button
      >
    </div>
  </div>
</div>
