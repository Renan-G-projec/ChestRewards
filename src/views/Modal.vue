<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import Button from '@/components/Button.vue';
    import RewardGroup from '@/components/RewardGroup.vue';

    import cards from '@/assets/ts/rewardBuffer';
</script>

<template>
    <div class="modal-bg">
        <div class="modal">
            <RewardGroup :cards="cards"/>
        </div>
    </div>
</template>

<style scoped>
    .modal-bg {
        position: absolute;
        background-color: rgba(0, 0, 0, 0.9);
        width: 100%;
        height: 100%;

        display: flex;
        justify-content: center;
        align-items: center;

        z-index: 4;
    }
</style>