<!-- Ad Maiorem Dei Gloriam!-->

<script setup lang="ts">
    import { ref } from 'vue';

    defineProps<{
        image: string;
        alt: string;
        icon?: string;
        text?: string;
    }>();

    const clicked = ref<boolean>(false);
    const delay = 400;

    function triggerClick(): void {
        clicked.value = true;

        setTimeout(() => {
            clicked.value = false;
        }, delay)

        // Emit some events...
    }
</script>

<template>
    <div class="button-container" @click="triggerClick">
        <button class="button">
            <img class="icon" v-if="icon" :src="icon">
            <p class="lilita-font" v-if="text">{{ text }}</p>
        </button>
        <img :src="image" :alt="alt" class="frame" :class="{clicked}">
    </div>
</template>

<style scoped>
    .button-container {
        position: absolute;

        overflow: hidden;
        cursor: pointer;
    }

    .button {
        position: absolute;
        width: 100%;
        height: 100%;

        background-color: transparent;
        border: none;
    }

    .frame {
        position: relative;
        top: 0;

        transition: top ease 0.2s;
    }

    .frame.clicked {
        top: 10px;
    }
</style>