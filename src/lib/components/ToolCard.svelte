<script>
    // svelte-ignore legacy_mode_deprecated
    export let name
    export let description
    export let url
    export let platforms = []
</script>

<article class="window card">
    <div class="title-bar">
        <h3 class="title-bar-text">{name}</h3>
    </div>

    <div class="window-body body">
        <p class="description">{description}</p>

        <a href={url} target="_blank" rel="noopener noreferrer" class="link">
            Visit website
        </a>
    </div>

    {#if platforms.length > 0}
        <div class="status-bar platforms">
            {#each platforms as platform}
                <span class="status-bar-field">{platform}</span>
            {/each}
        </div>
    {/if}
</article>

<style>
    .card {
        display: flex;
        flex-direction: column;
    }

    h3 {
        margin: 0;
        font-size: 11px;
    }

    .body {
        display: flex;
        flex-direction: column;
        flex: 1;
        gap: 10px;
    }

    .description {
        margin: 0;
        line-height: 1.6;
        flex: 1;
    }

    /* XP.css only styles real <button> elements, so the link copies the 98 look */
    .link {
        align-self: flex-end;
        padding: 5px 12px;
        background: silver;
        color: #222;
        text-decoration: none;
        box-shadow:
            inset -1px -1px #0a0a0a,
            inset 1px 1px #fff,
            inset -2px -2px grey,
            inset 2px 2px #dfdfdf;
    }

    .link:active {
        box-shadow:
            inset -1px -1px #fff,
            inset 1px 1px #0a0a0a,
            inset -2px -2px #dfdfdf,
            inset 2px 2px grey;
    }

    .link:focus-visible {
        outline: 1px dotted #000;
        outline-offset: -4px;
    }

    .platforms {
        flex-wrap: wrap;
    }

    .status-bar-field {
        white-space: nowrap;
    }
</style>
