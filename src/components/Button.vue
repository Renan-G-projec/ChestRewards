<!-- Ad Maiorem Dei Gloriam!-->

<script setup lang="ts">
    import { ref } from 'vue';

    const props = defineProps<{
        image: string;
        alt: string;
        icon?: string;
        text?: string;
    }>();

    const emit = defineEmits<{
        (e: 'clicked'): void;
    }>();

    const clicked = ref<boolean>(false);
    const delay = 400;

    let onTimeout: boolean = false;

    function triggerClick(): void {
        if (!onTimeout) {
            clicked.value = true;
            onTimeout = true;
            setTimeout(() => {
                clicked.value = false;
                onTimeout = false;

                emitClick();
            }, delay);
        }
    }

    function emitClick(): void {
        emit("clicked");
    }
</script>

<template>
    <div class="button-container" @click="triggerClick">
        <button class="button">
            <img class="icon UI" v-if="icon" :class="{clicked}" :src="icon">
            <p class="lilita-font text UI" :class="{clicked}" v-if="text">{{ text }}</p>
        </button>
        <img :src="image" :alt="alt" class="frame" :class="{clicked}">
    </div>
</template>

<style scoped>
    .button-container {
        position: relative;
        display: inline-block;
        overflow: visible;
    }

    .button {
        position: absolute;
        left: 0;
        width: 100%;
        height: 100%;
        
        background-color: transparent;
        border: none;
        
        z-index: 2;
        cursor: pointer;
    }

    .frame {
        position: relative;
        top: 0;
        width: 100%;
        height: auto;

        filter: drop-shadow(1.25px 6px 0px #000000);
        transition: filter ease 0.1s, top ease 0.2s; 
    }

    .UI {
        position: relative;
        top: 0;
        transition: top ease 0.2s;
    }

    .frame.clicked,
    .UI.clicked {
        top: 6px;
    }

    .frame.clicked {
        filter: drop-shadow(0px 0px 0px black);
    }

    .text.UI {
        font-size: 20px;
        -webkit-text-stroke: 5px black;
        paint-order: stroke fill;
        filter: drop-shadow(2.5px 2.5px 0px black);

        width: 100%;
        margin: 0;

        text-align: center;
        vertical-align: center;
    }
</style>