<script lang="ts">
  import { openai, checkOpenAIAvailability } from "$lib/services/openai";

  let inputText = "";
  let outputText = "";
  let targetLanguage = "Spanish";
  let isLoading = false;
  let copied = false;
  let errorMsg = "";

  const languages = [
    "Spanish",
    "French",
    "German",
    "Italian",
    "Portuguese",
    "Japanese",
    "Korean",
    "Chinese (Simplified)",
    "Russian",
    "Arabic",
  ];

  async function handleTranslate() {
    if (!inputText.trim()) {
      errorMsg = "Please enter text to translate.";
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
            content: `Translate the following text to ${targetLanguage}. Return ONLY the translation.`,
          },
          { role: "user", content: inputText },
        ],
        temperature: 0.3,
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
  <h1>Translator</h1>
  <p>Translate text into dozens of languages using GPT-4o.</p>

  <div>
    <label>
      Target Language:
      <select bind:value={targetLanguage}>
        {#each languages as lang}
          <option value={lang}>{lang}</option>
        {/each}
      </select>
    </label>
  </div>

  <div
    style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem;"
  >
    <div>
      <label
        >Source Text:<br />
        <textarea
          bind:value={inputText}
          rows="12"
          style="width:100%;"
          placeholder="Enter text to translate..."
        ></textarea>
      </label>
      {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}
      <button
        on:click={handleTranslate}
        disabled={isLoading || !inputText.trim()}
      >
        {isLoading ? "Translating..." : "Translate"}
      </button>
    </div>

    <div>
      <strong>Translation ({targetLanguage}):</strong><br />
      <textarea value={outputText} readonly rows="12" style="width:100%;"
      ></textarea>
      <button on:click={copy} disabled={!outputText}
        >{copied ? "Copied!" : "Copy"}</button
      >
    </div>
  </div>
</div>
