import client from "../../../../tina/__generated__/client";
import NotFound from "@/app/not-found";
import {ServicesComponents} from "@/components/LandingPage/Services/ServicesComponent";

export async function generateMetadata(props) {
    const { id } = await props.params;
    
    const cleanTitle = id.replace(/-/g, " ");
    return {
        title: `${cleanTitle} - Services`,
        description: `Professional ${cleanTitle} services by HMA Associates.`,
        alternates: {
            canonical: `/services/${id}`,
        },
    };
}

export default async function Page(props) {
    const { id } = await props.params;
    if (!id) return <NotFound />;

    let targetRelativePath = `${id}.md`;

    try {
        // Fetch all services to match case-insensitively (e.g. construction -> Construction.md)
        const servicesConnection = await client.queries.serviceConnection();
        const edges = servicesConnection?.data?.serviceConnection?.edges || [];

        const matchedEdge = edges.find((edge) => {
            const basename = edge?.node?._sys?.filename || edge?.node?._sys?.basename || "";
            return basename.toLowerCase() === id.toLowerCase();
        });

        if (matchedEdge?.node?._sys?.relativePath) {
            targetRelativePath = matchedEdge.node._sys.relativePath;
        }
    } catch (e) {
        console.error("Error matching service relativePath:", e);
    }

    try {
        const response = await client.queries.service({ relativePath: targetRelativePath });
        if (!response?.data?.service) {
            return <NotFound />;
        }
        const service = response.data.service;
        const baseUrl = "https://www.hmago.com";
        const serviceName = service.name || id.replace(/-/g, " ");
        const serviceImage = service.coverImage?.startsWith("http")
            ? service.coverImage
            : `${baseUrl}${service.coverImage?.startsWith("/") ? service.coverImage : "/assets/Fulllogo.png"}`;

        const serviceSchema = {
            "@context": "https://schema.org",
            "@type": "Service",
            "name": serviceName,
            "description": service.description || `${serviceName} by HMA Associates (SMC-Private) Limited.`,
            "image": serviceImage,
            "url": `${baseUrl}/services/${id}`,
            "serviceType": serviceName,
            "areaServed": {
                "@type": "Country",
                "name": "Pakistan",
            },
            "provider": {
                "@type": "LocalBusiness",
                "@id": `${baseUrl}/#organization`,
                "name": "HMA Associates (SMC-Private) Limited",
                "telephone": "+923097778006",
                "url": baseUrl,
            },
        };

        const breadcrumbSchema = {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [
                { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
                { "@type": "ListItem", "position": 2, "name": "Services", "item": `${baseUrl}/services` },
                { "@type": "ListItem", "position": 3, "name": serviceName, "item": `${baseUrl}/services/${id}` },
            ],
        };

        return (
            <>
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
                />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
                />
                <ServicesComponents {...response} />
            </>
        );
    } catch (error) {
        console.error(`Unable to find service record: ${targetRelativePath}`, error);
        return <NotFound />;
    }
}