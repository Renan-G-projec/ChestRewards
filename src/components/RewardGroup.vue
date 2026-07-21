<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import RewardCard from './RewardCard.vue';

    type Color = "blue" | "purple" | "green" | "shine";
    type RewardType = "coins" | "gems" | "fire tokens" | "shine tokens";

    interface Card {
        icon: string;
        color: Color;
        alt: RewardType;
        quantity: number;
    };

    const props = defineProps<{ cards: Card[] }>();
</script>

<template>
    <div class="reward-group">
        <RewardCard v-for="card in cards" :icon="card.icon" :class="`${card.color}-bg`" :alt="card.alt" :quantity="card.quantity"/>
    </div>
</template>

<style scoped>
    .reward-group {
        position: absolute;
        top: 0px;

        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: 10px;
    }
</style>
