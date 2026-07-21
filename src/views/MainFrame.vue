<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import Button from '@/components/Button.vue';

    import ButtonImg from "@/assets/icons/open-button.png";
    import Chest from "@/assets/icons/closed-chest.svg";

    const emit = defineEmits<{
        (e: 'openModal'): void;
    }>();

    function openModal(): void {
        emit("openModal");
    }
</script>

<template>
    <div class="main-frame">
        <div class="container">
            <img :src="Chest" alt="Baú">
            <Button :image="ButtonImg" alt="back" text="ABRIR" @clicked="openModal"/>
        </div>
    </div>
</template>

<style scoped>
    .main-frame {
        position: relative;
        display: flex;

        height: 100%;
        width: 100%;

        justify-content: center;
        align-items: center;

        z-index: 2;
    }

    .container {
        display: flex;
        flex-direction: column;

        width: 213px;
    }

    img {
        height: 213px;
        width: 213px;
    }
</style>