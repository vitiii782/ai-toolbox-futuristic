<script lang="ts">
    import { openai, checkOpenAIAvailability } from "$lib/services/openai";

    let inputCode = "";
    let outputResult = "";
    let mode: "format" | "explain" = "format";
    let isLoading = false;
    let copied = false;
    let errorMsg = "";

    async function handleProcess() {
        if (!inputCode.trim()) {
            errorMsg = "Please enter code.";
            return;
        }
        errorMsg = "";
        try {
            checkOpenAIAvailability();
            isLoading = true;
            const systemPrompt =
                mode === "format"
                    ? "Format this code beautifully and fix indentation. Return ONLY the formatted code in a markdown code block."
                    : "Explain this code step-by-step. Break down its logic with bullet points.";
            const response = await openai.chat.completions.create({
                model: "gpt-4o",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: inputCode },
                ],
                temperature: 0.1,
            });
            outputResult = response.choices[0]?.message?.content || "";
            copied = false;
        } catch (e: any) {
            errorMsg = e.message || "Failed.";
        } finally {
            isLoading = false;
        }
    }

    async function copy() {
        if (!outputResult) return;
        await navigator.clipboard.writeText(outputResult);
        copied = true;
        setTimeout(() => (copied = false), 2000);
    }
</script>

<div>
    <h1>Code Formatter & Explainer</h1>
    <p>Format messy code or get a detailed explanation of how it works.</p>

    <div>
        <label
            ><input type="radio" bind:group={mode} value="format" /> Format Code</label
        >
        <label
            ><input type="radio" bind:group={mode} value="explain" /> Explain Code</label
        >
    </div>

    <div
        style="display:grid; grid-template-columns:1fr 1fr; gap:1rem; margin-top:1rem;"
    >
        <div>
            <label
                >Your Code:<br />
                <textarea
                    bind:value={inputCode}
                    rows="16"
                    style="width:100%; font-family:monospace;"
                    placeholder="Paste code here..."
                    spellcheck="false"
                ></textarea>
            </label>
            {#if errorMsg}<p style="color:red;">{errorMsg}</p>{/if}
            <button
                on:click={handleProcess}
                disabled={isLoading || !inputCode.trim()}
            >
                {isLoading
                    ? "Processing..."
                    : mode === "format"
                      ? "Format Code"
                      : "Explain Code"}
            </button>
        </div>

        <div>
            <strong>Result:</strong><br />
            <textarea
                value={outputResult}
                readonly
                rows="16"
                style="width:100%; font-family:monospace;"
            ></textarea>
            <button on:click={copy} disabled={!outputResult}
                >{copied ? "Copied!" : "Copy"}</button
            >
        </div>
    </div>
</div>
