import Shell from "./shell";

import { Metadata, ResolvingMetadata } from 'next/types';


export async function generateMetadata(
): Promise<Metadata> {

    return {
        title: "Contract Farming | Farmers' konnect",
        description: "Farmers' konnect contract farming",
       keywords: 'Farmers konnect, contract farming in kenya, '
    }
}
export default function Solutions() {
    return (
        <>
            <Shell />
        </>
    );
}
