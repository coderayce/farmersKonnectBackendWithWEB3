import Shell from "./shell";

import { Metadata, ResolvingMetadata } from 'next/types';


export async function generateMetadata(
): Promise<Metadata> {

    return {
        title: "Investors | Farmers' konnect",
        description: "Farmers' konnect Investors",
       keywords: 'Farmers konnect, Agricultural Investors in kenya, '
    }
}
export default function Solutions() {
    return (
        <>
            <Shell />
        </>
    );
}
