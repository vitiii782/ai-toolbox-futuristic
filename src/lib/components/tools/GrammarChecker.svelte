<script lang="ts">
    import { openai, checkOpenAIAvailability } from "$lib/services/openai";

    let inputText = "";
    let outputText = "";
    let isLoading = false;
    let copied = false;
    let errorMsg = "";

    async function handleCheck() {
        if (!inputText.trim()) {
            errorMsg = "Please enter text.";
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
                        content:
                            "You are an expert grammar checker. Correct any spelling, grammar, or punctuation errors. Return ONLY the corrected text.",
                    },
                    { role: "user", content: inputText },
                ],
                temperature: 0.1,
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
    <h1>Grammar Checker</h1>
    <p>Fix grammar, spelling and punctuation errors in your text.</p>

    <div
        style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem;"
    >
        <div>
            <label
                >Input:<br />
                <textarea
                    bind:value={inputText}
                    rows="12"
                    style="width:100%;"
                    placeholder="Paste text with errors..."
                ></textarea>
            </label>
            {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}
            <button
                on:click={handleCheck}
                disabled={isLoading || !inputText.trim()}
            >
                {isLoading ? "Checking..." : "Check Grammar"}
            </button>
        </div>

        <div>
            <strong>Corrected Text:</strong><br />
            <textarea value={outputText} readonly rows="12" style="width:100%;"
            ></textarea>
            <button on:click={copy} disabled={!outputText}
                >{copied ? "Copied!" : "Copy"}</button
            >
        </div>
    </div>
</div>
