import Shell from "./shell";

import { Metadata, ResolvingMetadata } from 'next/types';


export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Contract Farming in Kenya | Farmers' Konnect",
        description: "Partner with Farmers' Konnect through our Canola Contract Farming module. Access quality inputs, expert support, and guaranteed market access to ensure your farm's success.",
        keywords: "Farmers Konnect, contract farming in Kenya, canola farming, oil crops, agricultural partnerships, market access for farmers, sustainable agriculture",
        openGraph: {
            title: "Contract Farming in Kenya | Farmers' Konnect",
            description: "Join Farmers' Konnect's contract farming program and secure high-quality inputs, agronomic guidance, and stable markets for your produce.",
            url: "https://www.farmerskonnect.org/contract-farming",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Contract Farming | Farmers' Konnect",
            description: "Discover how contract farming with Farmers' Konnect can transform your agricultural journey through stability, support, and sustainability.",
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
