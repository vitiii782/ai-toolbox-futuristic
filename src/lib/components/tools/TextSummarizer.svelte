<script lang="ts">
    import { openai, checkOpenAIAvailability } from "$lib/services/openai";

    let inputText = "";
    let outputText = "";
    let length: "short" | "medium" | "long" = "medium";
    let isLoading = false;
    let copied = false;
    let errorMsg = "";

    async function handleSummarize() {
        if (!inputText.trim()) {
            errorMsg = "Please enter text to summarize.";
            return;
        }
        errorMsg = "";
        try {
            checkOpenAIAvailability();
            isLoading = true;
            const lengthMap = {
                short: "1-2 sentences",
                medium: "1 paragraph",
                long: "2-3 paragraphs",
            };
            const response = await openai.chat.completions.create({
                model: "gpt-4o",
                messages: [
                    {
                        role: "system",
                        content: `Summarize the text in ${lengthMap[length]}.`,
                    },
                    { role: "user", content: inputText },
                ],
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
    <h1>Text Summarizer</h1>
    <p>Condense long texts into concise summaries.</p>

    <div>
        <label>
            Length:
            <select bind:value={length}>
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
            </select>
        </label>
    </div>

    <label style="display:block; margin-top:1rem;">
        Text to Summarize:<br />
        <textarea
            bind:value={inputText}
            rows="10"
            style="width:100%;"
            placeholder="Paste long text here..."
        ></textarea>
    </label>

    {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}

    <button
        on:click={handleSummarize}
        disabled={isLoading || !inputText.trim()}
    >
        {isLoading ? "Summarizing..." : "Summarize"}
    </button>

    {#if outputText}
        <div style="margin-top:1rem;">
            <strong>Summary:</strong>
            <p>{outputText}</p>
            <button on:click={copy}>{copied ? "Copied!" : "Copy"}</button>
        </div>
    {/if}
</div>
