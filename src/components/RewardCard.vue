<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    const props = defineProps<{
        icon: string;
        alt: string;
        quantity: number;
        delay: number;
    }>();
</script>

<template>
    <div class="card appear" :style="`animation-delay: ${delay}ms`">
        <img :src="icon" :alt="alt" class="icon">
        <p class="lilita-font label">x{{ quantity }}</p>
    </div>
</template>

<style scoped>
    .card {
        position: relative;
        display: flex;
        justify-content: center;

        border-radius: 11.2px;
        border: 2.1px solid #F6F6F6;

        z-index: 4;
        width: 70px;
        height: 77px;

        overflow: hidden;
    }

    /* The light around the reward */
    .card::before {
        content: "";
        position: absolute;

        width: 120%;
        height: 120%;
        
        background-image: url(/src/assets/icons/chest-light.svg);
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
    }

    /* Clip effect */
    .card::after {
        content: "";
        position: absolute;
        width: 100%;
        height: 100%;

        background-image: url(/src/assets/icons/bg-dot-effect.png);
        background-size: cover;
        opacity: 5%;
    }

    .label {
        position: absolute;
        margin: 0;
        top: 45px;
        right: 4px;

        text-transform: lowercase;

        font-size: 24px;
        -webkit-text-stroke: 2.4px black;
        paint-order: stroke fill;
        filter: drop-shadow(1.6px 1.6px 0px black);
        z-index: 3;
    }

    .icon {
        width: 58px;
        height: auto;
        z-index: 2;

        object-fit: contain;
        flex-shrink: 0;
    }
</style>