<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import Button from '@/components/Button.vue';
    import RewardGroup from '@/components/RewardGroup.vue';

    import cards from '@/assets/ts/rewardBuffer';
</script>

<template>
    <div class="modal">
        <RewardGroup :cards="cards"/>
    </div>
</template>