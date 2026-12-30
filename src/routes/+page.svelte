<script>
    import ToolCard from '$lib/components/ToolCard.svelte'
    import { toolSections } from '$lib/tools.js'

    let selected = 0
    let query = ''

    // svelte-ignore legacy_mode_deprecated
    $: totalTools = toolSections.reduce((sum, s) => sum + s.tools.length, 0)

    $: filteredTools = query.trim()
        ? toolSections[selected].tools.filter(
              (t) =>
                  t.name.toLowerCase().includes(query.toLowerCase()) ||
                  t.description.toLowerCase().includes(query.toLowerCase())
          )
        : toolSections[selected].tools

    function select(i) {
        selected = i
        query = ''
    }

    // Navigera mellan kategorier
    function handleKeydown(event) {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key]
        if (!step) return
        event.preventDefault()
        select((selected + step + toolSections.length) % toolSections.length)
        event.currentTarget.parentElement.children[selected].focus()
    }
</script>

<!-- Kategorier -->
<menu role="tablist" aria-label="Tool categories">
    {#each toolSections as section, i}
        <!-- svelte-ignore event_directive_deprecated -->
        <button
            type="button"
            role="tab"
            id="tab-{i}"
            aria-selected={i === selected}
            aria-controls="tool-panel"
            tabindex={i === selected ? 0 : -1}
            on:click={() => select(i)}
            on:keydown={handleKeydown}
        >
            {section.title}
        </button>
    {/each}
</menu>

<div
    class="panel"
    role="tabpanel"
    id="tool-panel"
    aria-labelledby="tab-{selected}"
>
    <div class="section-header">
        <h2>{toolSections[selected].title}</h2>
        <span>
            {filteredTools.length} tool{filteredTools.length !== 1 ? 's' : ''}
        </span>
    </div>

    {#if filteredTools.length > 0}
        <div class="grid">
            {#each filteredTools as tool (tool.name)}
                <ToolCard {...tool} />
            {/each}
        </div>
    {:else}
        <p class="empty">No match for "<em>{query}</em>" in this category.</p>
    {/if}
</div>

<div class="status-bar">
    <p class="status-bar-field">{totalTools} tools available</p>
    <p class="status-bar-field">{toolSections.length} categories</p>
</div>

<style>
    menu {
        flex-wrap: wrap;
        row-gap: 4px;
        padding-right: 0;
    }

    .section-header {
        display: flex;
        align-items: baseline;
        justify-content: space-between;
        margin-bottom: 12px;
    }

    h2 {
        font-size: 14px;
        margin: 0;
    }

    .grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(min(240px, 100%), 1fr));
        gap: 12px;
    }

    .empty {
        padding: 2rem 0;
    }
</style>
