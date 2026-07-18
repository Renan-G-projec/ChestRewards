<script setup lang="ts">
    import { ref } from 'vue';

    // Views
    import Navbar from './views/Navbar.vue';
    import MainFrame from './views/MainFrame.vue';
    import Footer from './views/Footer.vue';

    const isModalOpen = ref<boolean>(false);
</script>

<template>
    <Navbar/>
    <MainFrame/>
    <Footer/>
</template>