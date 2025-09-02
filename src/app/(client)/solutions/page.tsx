import Shell from "./shell";

import { Metadata, ResolvingMetadata } from 'next/types';


export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Solutions | Farmers' Konnect",
        description: "Explore the innovative solutions offered by Farmers' Konnect to transform agriculture, including farm inputs, expert guidance, and market access.",
        keywords: 'Farmers Konnect, agricultural solutions, farm inputs, expert guidance, market access, sustainable farming, Kenya agriculture, agricultural technology',
        openGraph: {
            title: "Solutions | Farmers' Konnect",
            description: "Farmers' Konnect provides innovative agricultural solutions, offering farm inputs, expert guidance, and access to lucrative markets to ensure farming success.",
            url: "https://www.farmerskonnect.org/solutions",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Solutions | Farmers' Konnect",
            description: "Discover the wide range of agricultural solutions offered by Farmers' Konnect to empower farmers with the tools and resources they need.",
        },
        robots: "index, follow",
        viewport: "width=device-width, initial-scale=1",
    };
}

export default function Solutions() {
    return (
        <>
            <Shell />
        </>
    );
}
