<script lang="ts">
  export let variant: "primary" | "secondary" | "danger" | "ghost" = "primary";
  export let disabled = false;
  export let className = "";
</script>

<button {disabled} on:click style="cursor:pointer; padding: 0.5rem 1rem;">
  <slot />
</button>
