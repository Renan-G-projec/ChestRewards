// Ad Maiorem Dei Gloriam!
import { ref } from "vue";

export type Color = "blue" | "purple" | "green" | "shine";
export type RewardType = "coins" | "gems" | "fire tokens" | "shine tokens";

export interface Card {
    icon: string;
    color: Color;
    alt: RewardType;
    quantity: number;
    delay: number;
};

export default ref<Array<Card>>([
    {
        icon: '/src/assets/icons/coins.png',
        color: 'blue',
        alt: "coins",
        quantity: 100,
        delay: 0
    },
    {
        icon: '/src/assets/icons/gems.png',
        color: 'purple',
        alt: "gems",
        quantity: 10,
        delay: 200
    },
    {
        icon: '/src/assets/icons/tokens.png',
        color: 'green',
        alt: "fire tokens",
        quantity: 40,
        delay: 400
    },
    {
        icon: '/src/assets/icons/shine-token.png',
        color: 'shine',
        alt: "coins",
        quantity: 1,
        delay: 600
    },
]);