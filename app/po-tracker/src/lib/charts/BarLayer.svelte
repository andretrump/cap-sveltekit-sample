<script>
  import { getContext } from "svelte";
  const { data, xGet, yGet, yScale } = getContext("LayerCake");
</script>

{#each $data as d}
  {@const barW = Math.max($xGet(d), 0.5)}
  {@const barY = $yGet(d)}
  {@const bw = $yScale.bandwidth()}
  <div
    class="axis-label"
    style:top="{barY}%"
    style:height="{bw}%"
  >
    {d.label}
  </div>
  <div
    class="bar"
    style:top="{barY}%"
    style:width="{barW}%"
    style:height="{bw}%"
    style:background={d.color}
  ></div>
  <div
    class="value"
    style:top="{barY}%"
    style:left="{barW}%"
    style:height="{bw}%"
  >
    {d.count}
  </div>
{/each}

<style>
  .axis-label {
    position: absolute;
    right: calc(100% + 8px);
    display: flex;
    align-items: center;
    font-size: 0.75rem;
    color: var(--sapContent_LabelColor, currentColor);
    opacity: 0.7;
    white-space: nowrap;
  }
  .bar {
    position: absolute;
    left: 0;
    opacity: 0.85;
    border-radius: 4px;
  }
  .value {
    position: absolute;
    padding-left: 6px;
    display: flex;
    align-items: center;
    font-size: 0.75rem;
    font-weight: 600;
    color: var(--sapTextColor, currentColor);
    white-space: nowrap;
  }
</style>
