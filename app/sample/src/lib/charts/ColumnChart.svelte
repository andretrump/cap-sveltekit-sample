<script lang="ts">
  import { LayerCake, Html } from "layercake";
  import { scaleBand, scaleLinear } from "d3-scale";
  import ColumnLayer from "./ColumnLayer.svelte";

  type ColumnItem = { month: string; amount: number };

  let { data, ssr = true }: { data: ColumnItem[]; ssr?: boolean } = $props();

  const yDomain = $derived([0, Math.max(...data.map((d) => d.amount), 1)]);
  const xDomain = $derived(data.map((d) => d.month));
</script>

<div class="column-chart" role="img" aria-label="Monthly order volume chart">
  <LayerCake
    {ssr}
    percentRange={true}
    x="month"
    y="amount"
    {data}
    xScale={scaleBand().paddingInner(0.3)}
    yScale={scaleLinear()}
    {xDomain}
    {yDomain}
    yReverse={true}
    padding={{ left: 0, right: 0, top: 0, bottom: 20 }}
  >
    <Html label="Monthly order volume">
      <ColumnLayer />
    </Html>
  </LayerCake>
</div>

<style>
  .column-chart {
    width: 100%;
    height: 200px;
  }
</style>
