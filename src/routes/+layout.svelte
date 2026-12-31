<script>
    import '../app.css'
    import 'xp.css/dist/98.css'
    import favicon from '$lib/assets/phone.png'
    import { page } from '$app/stores'
    import { base } from '$app/paths'

    let noteDialog

    const isActive = (path) => $page.url.pathname === `${base}${path}`
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<div class="window desktop-window">
    <header class="title-bar">
        <div class="title-bar-text">Digital Sensibility</div>
        <!-- Ingen funktion -->
        <div class="title-bar-controls" aria-hidden="true">
            <button tabindex="-1" aria-label="Minimize"></button>
            <button tabindex="-1" aria-label="Maximize"></button>
            <button tabindex="-1" aria-label="Close"></button>
        </div>
    </header>

    <!-- svelte-ignore slot_element_deprecated -->
    <main class="window-body">
        <div class="intro">
            <h1>Digital Sensibility</h1>
            <p>Find open source tools</p>
            <button type="button" onclick={() => noteDialog.showModal()}>
                Read me
            </button>
        </div>

        <dialog
            bind:this={noteDialog}
            class="window note"
            aria-labelledby="note-title"
        >
            <div class="title-bar">
                <div class="title-bar-text" id="note-title">Note</div>
                <div class="title-bar-controls">
                    <button
                        type="button"
                        aria-label="Close"
                        onclick={() => noteDialog.close()}
                    ></button>
                </div>
            </div>
            <div class="window-body">
                <h3>A quick note</h3>
                <p>
                    Just because something is open source does not automatically
                    mean it is secure, private or good. It just means that the
                    code is available to view and modify if you want.
                </p>
                <form method="dialog" class="note-actions">
                    <button>OK</button>
                </form>
            </div>
        </dialog>

        <slot />
    </main>
</div>

<style>
    :global(body) {
        margin: 0;
        padding: 1rem;
        min-height: 100vh;
        box-sizing: border-box;
        background: #008080;
    }

    .desktop-window {
        max-width: 820px;
        margin: 0 auto;
    }

    .intro {
        text-align: center;
        padding: 0.75rem 0 1.25rem;
    }

    .intro h1 {
        margin: 0;
        font-size: 24px;
    }

    .note {
        width: min(320px, calc(100% - 2rem));
        border: none;
    }

    .note::backdrop {
        background: rgba(0, 0, 0, 0.4);
    }

    .note-actions {
        text-align: center;
    }

    .note p {
        font-family: Verdana, Tahoma, sans-serif;
        font-size: 15px;
        line-height: 1.5;
        -webkit-font-smoothing: auto;
    }
</style>
