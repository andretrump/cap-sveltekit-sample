<script lang="ts">
  import { LayerCake, Html } from "layercake";
  import { scaleBand } from "d3-scale";
  import BarLayer from "./BarLayer.svelte";

  type BarItem = { label: string; count: number; color: string };

  let { data, ssr = true }: { data: BarItem[]; ssr?: boolean } = $props();

  const xDomain = $derived([0, Math.max(...data.map((d) => d.count), 1)]);
  const yDomain = $derived(data.map((d) => d.label));
</script>

<div class="bar-chart-h" role="img" aria-label="Horizontal bar chart">
  <LayerCake
    {ssr}
    percentRange={true}
    x="count"
    y="label"
    yScale={scaleBand().paddingInner(0.3).paddingOuter(0.1)}
    {xDomain}
    {yDomain}
    {data}
    padding={{ left: 72, right: 40, top: 0, bottom: 0 }}
  >
    <Html label="Orders by status">
      <BarLayer />
    </Html>
  </LayerCake>
</div>

<style>
  .bar-chart-h {
    width: 100%;
    height: 180px;
  }
</style>
