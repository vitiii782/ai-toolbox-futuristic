<script lang="ts">
  export let title: string = "";
  export let highlight: string = "";
  export let className: string = "";
</script>

<div style="border: 1px solid #ccc; padding: 1rem; margin-bottom: 1rem;">
  <div
    style="display:flex; align-items:center; justify-content:space-between; margin-bottom: 0.75rem; border-bottom: 1px solid #eee; padding-bottom: 0.5rem;"
  >
    <span style="font-weight: bold;">{title}</span>
    <span><slot name="icon" /></span>
  </div>
  <slot />
</div>
