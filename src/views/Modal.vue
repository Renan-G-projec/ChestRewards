<!-- Ad Maiorem Dei Gloriam! -->

<script setup lang="ts">
    import Button from '@/components/Button.vue';
    import RewardGroup from '@/components/RewardGroup.vue';

    import cards from '@/assets/ts/rewardBuffer';

    /* Images */
    import ButtonImg from "@/assets/icons/open-button.png";
    import received from "@/assets/icons/received.png";
    import openChest from "@/assets/icons/opened-chest.svg";
    import light from "@/assets/icons/chest-light.svg";

    const emit = defineEmits<{
        (e: 'close'): void;
    }>();

    function emitCloseEvent() {
        emit("close");
    }
</script>

<template>
    <div class="modal-bg">
        <Transition name="pop-modal" appear>
            <div class="modal">
                <div class="frame">
                    <img :src="openChest" alt="Bau aberto" class="chest">
                    <img :src="light" class="light spin">
                    <img :src="received" alt="Label" class="label">
                </div>
                <RewardGroup :cards="cards" class="rewards"/>
                <Button :image="ButtonImg" alt="Resgatar" text="RESGATAR" class="claim-reward-btn" @clicked="emitCloseEvent"/>
            </div>
        </Transition>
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

    .modal {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;

        width: 402px;
        height: 514px;

        background-image: url(/src/assets/backgrounds/modal-bg.png);
        background-size: 354px 442px;
        background-position: center bottom;
        background-repeat: no-repeat;
    }

    .frame {
        position: relative;
        width: 344px;
        height: fit-content;

        width: 100%;
    }

    .frame img {
        position: absolute;
        left: 50%;
        transform: translate(-50%, 0%);
    }

    .frame .chest {
        top: 20px;

        width: 154px;
        height: 154px;

        z-index: 5;
    }

    .frame .label {
        top: 142.12px;

        width: 262.01px;
        height: 64.72px;
        z-index: 6;
    }

    .rewards {
        top: 237px;
    }

    .claim-reward-btn {
        position: absolute;
        width: 214px;
        top: 421px;
    }

    .spin {
        animation: spin-rotate 12s linear infinite;
    }

    @keyframes spin-rotate {
        from {
            transform: translate(-50%, 0%) rotate(0deg);
        }
        to {
            transform: translate(-50%, 0%) rotate(360deg);
        }
    }

    .pop-modal-enter-active {
        transition: all 0.3s ease-out;
    }

    .pop-modal-leave-active {
        transition: all 0.2s ease-in;
    }

    .pop-modal-enter-from,
    .pop-modal-leave-to {
        opacity: 0;
        transform: scale(0.9);
    }
</style>