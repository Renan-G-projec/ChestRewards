<script setup lang="ts">
    import { ref } from 'vue';

    // Views
    import Navbar from './views/Navbar.vue';
    import Button from './components/Button.vue';
    import Footer from './views/Footer.vue';

    const isModalOpen = ref<boolean>(false);
</script>

<template>
    <Navbar/>
    <!--<MainFrame>-->
    <Footer/>
    <Button image="/src/assets/icons/open-button.png" alt="back" text="ABRIR"/>
</template>