<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import ReturnButton from "@/assets/icons/return-button.png"
    import Button from "@/components/Button.vue";
</script>

<template>
    <div class="footer">
        <div class="bg">
            <Button :image="ReturnButton" alt="Return" class="return-btn" style="width: 69px;"/>
        </div>
    </div>
</template>

<style scoped>
    .footer {
        position: absolute;
        bottom: 0;
        left: 0;
        width: 100%;

        z-index: 2;
    }

    .bg {
        position: absolute;
        left: 0;
        bottom: 0;

        border-image: url(../assets/icons/footer-ui-bg.svg) 29 8 6 103 fill / 29px 8px 6px 103px;
        padding: 29px 8px 6px 103px;
        width: 100%;
        height: 40px;
    }

    .return-btn {
        position: absolute;
        left: 8px;
        top: 8px;
    }
</style>