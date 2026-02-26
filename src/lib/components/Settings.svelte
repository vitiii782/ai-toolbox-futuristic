<script lang="ts">
    import { setBrowserApiKey, openai } from "$lib/services/openai";
    import { onMount } from "svelte";

    let apiKeyInput = "";
    let saved = false;
    let currentKeyExists = false;

    onMount(() => {
        const existingKey = localStorage.getItem("openai_api_key");
        if (existingKey) {
            apiKeyInput = existingKey;
            currentKeyExists = true;
        }
    });

    function handleSave() {
        if (!apiKeyInput.trim()) return;
        setBrowserApiKey(apiKeyInput.trim());
        saved = true;
        currentKeyExists = true;
        setTimeout(() => (saved = false), 3000);
    }

    function handleClear() {
        localStorage.removeItem("openai_api_key");
        apiKeyInput = "";
        currentKeyExists = false;
        // Note: This won't clear the environment variable if it exists
        window.location.reload(); // Reload to reset the openai instance
    }
</script>

<div class="settings-container">
    <h1>Settings</h1>
    <p>Configure your OpenAI API Key for the tools to work.</p>

    <div class="card">
        <h3>OpenAI API Key</h3>
        <p class="hint">
            Your key is stored <strong>locally in your browser</strong> and is never
            sent to our server or GitHub.
        </p>

        <div class="input-group">
            <input
                type="password"
                bind:value={apiKeyInput}
                placeholder="sk-..."
                class="api-input"
            />
            <button on:click={handleSave} class="save-btn">
                {saved ? "Saved!" : "Save Key"}
            </button>
        </div>

        {#if currentKeyExists}
            <button on:click={handleClear} class="clear-btn"
                >Clear Saved Key</button
            >
        {/if}

        <p class="info">
            Don't have a key? Get one at <a
                href="https://platform.openai.com/api-keys"
                target="_blank">OpenAI Platform</a
            >.
        </p>
    </div>
</div>

<style>
    .settings-container {
        max-width: 600px;
    }
    .card {
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        padding: 1.5rem;
        border-radius: 8px;
        margin-top: 1rem;
    }
    .hint {
        font-size: 0.9rem;
        opacity: 0.8;
        margin-bottom: 1rem;
    }
    .input-group {
        display: flex;
        gap: 0.5rem;
        margin-bottom: 1rem;
    }
    .api-input {
        flex: 1;
        padding: 0.5rem;
        border-radius: 4px;
        border: 1px solid #444;
        background: #1a1a1a;
        color: white;
    }
    .save-btn {
        padding: 0.5rem 1rem;
        background: #4f46e5;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
    }
    .save-btn:hover {
        background: #4338ca;
    }
    .clear-btn {
        background: transparent;
        color: #ef4444;
        border: 1px solid #ef4444;
        padding: 0.3rem 0.6rem;
        font-size: 0.8rem;
        border-radius: 4px;
        cursor: pointer;
    }
    .info {
        margin-top: 1rem;
        font-size: 0.85rem;
        opacity: 0.7;
    }
    a {
        color: #818cf8;
        text-decoration: none;
    }
    a:hover {
        text-decoration: underline;
    }
</style>
