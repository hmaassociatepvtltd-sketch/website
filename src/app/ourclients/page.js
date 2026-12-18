
import {PageComponent} from "@/components/LandingPage/PageComponent";
import client from "../../../tina/__generated__/client";

export const metadata = {
    title: "Our Clients & Associate Partners",
    description: "Explore commercial, industrial, institutional, and residential clients across Pakistan served by HMA Associates with Solar Energy, MEP Engineering, and Construction.",
    alternates: {
        canonical: "/ourclients",
    },
    openGraph: {
        title: "Our Clients & Associate Partners | HMA Associates",
        description: "Commercial, industrial, institutional, and residential clients across Pakistan served by HMA Associates.",
        url: "https://www.hmago.com/ourclients",
        type: "website",
    },
};

export default async function Home() {
    const result = await client.queries.page({relativePath: 'ourclients.md'})
    

    const productsResponse = await client.queries.productConnection();
        const partnersResponse = await client.queries.partnerConnection()

    const products = productsResponse.data.productConnection.edges.map(edge => edge.node);
    const partners = partnersResponse.data.partnerConnection.edges.map(edge => edge.node);

    return <PageComponent partners={partners} products={products} {...result} />
}

