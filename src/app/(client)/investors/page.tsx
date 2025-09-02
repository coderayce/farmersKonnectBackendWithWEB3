import Shell from "./shell";

import { Metadata, ResolvingMetadata } from 'next/types';



export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Agricultural Investment Opportunities in Kenya | Farmers' Konnect",
        description: "Invest in sustainable oilseed farming in Kenya with Farmers' Konnect. Discover profitable, hands-free opportunities in Canola, Sunflower, and other high-value crops.",
        keywords: "Farmers Konnect, agricultural investment Kenya, invest in farming, canola farming, sunflower investment, oil crops Kenya, edible oil farming, sustainable agriculture investment, contract farming Kenya",
        openGraph: {
            title: "Invest in Kenya's Edible Oil Future | Farmers' Konnect",
            description: "Join Farmers' Konnect to invest in high-demand crops like Canola and Sunflower. Benefit from expert farm management, guaranteed markets, and sustainable practices.",
            url: "https://www.farmerskonnect.org/investors",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Agricultural Investment | Farmers' Konnect",
            description: "Maximize ROI by investing in Canola and other oil crops in Kenya. Enjoy hands-free, sustainable farming with guaranteed market access.",
        },
        robots: "index, follow",
    };
}


export default function Solutions() {
    return (
        <>
            <Shell />
        </>
    );
}
