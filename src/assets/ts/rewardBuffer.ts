// Ad Maiorem Dei Gloriam!
import { ref } from "vue";

export type Color = "blue" | "purple" | "green" | "shine";
export type RewardType = "coins" | "gems" | "fire tokens" | "shine tokens";

export interface Card {
    icon: string;
    color: Color;
    alt: RewardType;
    quantity: number;
};

export default ref<Array<Card>>([
    {
        icon: '/src/assets/icons/coins.png',
        color: 'blue',
        alt: "coins",
        quantity: 100
    }
]);