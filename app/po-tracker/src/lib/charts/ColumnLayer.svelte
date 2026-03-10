<script>
  import { getContext } from "svelte";
  const { data, xGet, yGet, xScale } = getContext("LayerCake");
</script>

{#each $data as d}
  {@const colX = $xGet(d)}
  {@const colY = $yGet(d)}
  {@const bw = $xScale.bandwidth()}
  {@const barH = 100 - colY}
  <div
    class="column"
    style:left="{colX}%"
    style:top="{colY}%"
    style:width="{bw}%"
    style:height="{Math.max(barH, 0.5)}%"
  ></div>
  <div
    class="axis-label"
    style:left="{colX}%"
    style:width="{bw}%"
    style:top="100%"
  >
    {d.month}
  </div>
{/each}

<style>
  .column {
    position: absolute;
    background: var(--sapChart_OrderedColor_1, #5899da);
    opacity: 0.85;
    border-radius: 4px 4px 0 0;
  }
  .axis-label {
    position: absolute;
    margin-top: 4px;
    text-align: center;
    font-size: 0.7rem;
    color: var(--sapContent_LabelColor, currentColor);
    opacity: 0.7;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }
</style>
