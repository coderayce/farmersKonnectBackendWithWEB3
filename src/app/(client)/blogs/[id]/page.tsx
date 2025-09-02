import { Metadata, ResolvingMetadata } from "next/types";
import Shell from "./shell";
import { getBlogs } from "@/lib/getBlogs";

export async function generateMetadata(): Promise<Metadata> {
    return {
        title: "The future of canola | Farmers' Konnect",
        description: "Canola is now a familiar sight in many regional areas of Kenya. Bright yellow fields of canola flowers are a common sight in Kenya’s temperate grain-growing regions.",
        keywords: "Farmers Konnect, Canola farming, Kenyan agriculture, oil crops, climate-resilient farming, omega-3 crops, biofuel crops, Farmers Konnect blog",
        openGraph: {
            title: "Invest in Kenya's Edible Oil Future | Farmers' Konnect",
            description: "Join Farmers' Konnect to invest in high-demand crops like Canola and Sunflower. Benefit from expert farm management, guaranteed markets, and sustainable practices.",
            url: "https://www.farmerskonnect.org/blogs/1",
            type: "website",
        },
        robots: "index, follow",
    };
}

export default async function Blogs() {
    const blogs = await getBlogs();

    return <Shell blogs={blogs} />;
}
