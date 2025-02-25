<script lang="ts">
    export let direction: "row" | "column" = "column";
    export let spacing: number = 0;
    export let align: "start" | "center" | "end" | "stretch" = "stretch";
    export let justify:
      | "start"
      | "center"
      | "end"
      | "between"
      | "around"
      | "evenly"
      | "stretch" = "start";
    export let grow = false;
  
    // Mapping props to Tailwind classes
    const flexDirection = direction === "row" ? "flex-row" : "flex-col";
    const gapClass = spacing ? `gap-${spacing}` : "";
    const alignClass = {
      start: "items-start",
      center: "items-center",
      end: "items-end",
      stretch: "items-stretch",
    }[align];
  
    const justifyClass = {
      start: "justify-start",
      center: "justify-center",
      end: "justify-end",
      between: "justify-between",
      around: "justify-around",
      evenly: "justify-evenly",
      stretch: "justify-stretch",
    }[justify];

    let className = "";
    export { className as class };
</script>
  
<div class="min-h-0 min-w-0 h-full w-full flex overflow-hidden {flexDirection} {gapClass} {alignClass} {justifyClass} {className} {grow ? 'flex-1' : ''}">
    <slot />
</div>