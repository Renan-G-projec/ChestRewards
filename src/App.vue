<script setup lang="ts">
    import { ref } from 'vue';

    // Views
    import Navbar from './views/Navbar.vue';
    import MainFrame from './views/MainFrame.vue';
    import Footer from './views/Footer.vue';
    import RewardCard from './components/RewardCard.vue';

    const isModalOpen = ref<boolean>(false);

    function openModal(): void {
        isModalOpen.value = true;
    }

    function closeModal(): void {
        isModalOpen.value = false;
    }
</script>

<template>
    <!--<Modal v-if="isModalOpen" @close="closeModal">-->
    <Navbar/>
    <MainFrame @open-modal="openModal"/>
    <Footer/>
</template>