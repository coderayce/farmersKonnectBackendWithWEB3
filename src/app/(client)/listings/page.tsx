'use client'

import { Metadata } from "next/types";
import Shell from "./Shell";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "Listings | Farmers' Konnect",
        description: "Browse available agricultural listings from Farmers' Konnect including land for lease, farm input offers, and partnership opportunities.",
        keywords: "farm listings, land for lease Kenya, agricultural investments, Farmers Konnect listings, farm inputs, contract farming opportunities",
        openGraph: {
            title: "Listings | Farmers' Konnect",
            description: "Explore verified listings of farmland, inputs, and investment opportunities with Farmers' Konnect.",
            url: "https://www.farmerskonnect.org/listings",
            type: "website",
        },
        twitter: {
            card: "summary_large_image",
            title: "Listings | Farmers' Konnect",
            description: "Explore agricultural listings including land leases, partnerships, and more from Farmers' Konnect.",
        },
        robots: "index, follow",
    };
}

export default function Listings() {
    return (
        <>
            <Shell />
        </>
    );
}
