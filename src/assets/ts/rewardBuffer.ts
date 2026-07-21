// Ad Maiorem Dei Gloriam!
import { ref } from "vue";

/* Icons */
import coins from "@/assets/icons/coins.png"
import gems from "@/assets/icons/gems.png"
import token from "@/assets/icons/tokens.png"
import shineToken from "@/assets/icons/shine-token.png"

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
        icon: coins,
        color: 'blue',
        alt: "coins",
        quantity: 100,
        delay: 0
    },
    {
        icon: gems,
        color: 'purple',
        alt: "gems",
        quantity: 10,
        delay: 200
    },
    {
        icon: token,
        color: 'green',
        alt: "fire tokens",
        quantity: 40,
        delay: 400
    },
    {
        icon: shineToken,
        color: 'shine',
        alt: "coins",
        quantity: 1,
        delay: 600
    },
]);