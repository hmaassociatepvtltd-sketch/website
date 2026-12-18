import client from "../../../../../tina/__generated__/client";
import {SingleProduct} from "@/components/Products/SingleProduct";

export async function generateMetadata(props) {
    const { id } = await props.params;
    
    let title = "Product Details";
    let description = "View specifications and details for this product.";
    
    try {
        const productsResult = await client.queries.productConnection();
        const data = productsResult.data.productConnection.edges.find(edge => edge.node._sys.basename === id)?.node;
        
        if (data) {
            if (data.name) title = data.name;
            if (data.description) {
                 if (typeof data.description === 'string') {
                     description = data.description.substring(0, 160);
                 }
            }
        }
    } catch (error) {
        console.error("Error fetching product metadata", error);
    }

    return {
        title: title,
        description: description,
        alternates: {
            canonical: `/products/detail/${id}`,
        },
    };
}

export default async function Page(props) {
    const {id} = await props.params;

    let data;

    try {
        const productsResult = await client.queries.productConnection();

        data = productsResult.data.productConnection.edges.find(edge => edge.node._sys.basename === id)?.node;
    } catch (error) {
        console.error(`Error fetching all products from TinaCMS:`, error);
        return (
            <div style={{ padding: '50px', textAlign: 'center', color: 'red' }} >
                <h1>Error loading products</h1>
                <p>There was a problem fetching the product list. Check your server logs.</p>
            </div>
        );
    }

    const baseUrl = "https://www.hmago.com";
    const productName = data?.name || "Solar & MEP Equipment";
    const category = data?._sys?.breadcrumbs?.[0] || "Products";
    const rawImage = data?.coverImage || data?.image || "/products/5.jpg";
    const imageUrl = typeof rawImage === "string" && rawImage.startsWith("http")
        ? rawImage
        : `${baseUrl}${rawImage?.startsWith("/") ? rawImage : `/${rawImage}`}`;
    const extractPlainText = (desc) => {
        if (!desc) return "";
        if (typeof desc === "string") return desc;
        if (desc?.children && Array.isArray(desc.children)) {
            return desc.children.map((c) => c.children?.map((t) => t.text).join("") || "").join(" ").trim();
        }
        return "";
    };
    const productDescription = extractPlainText(data?.description) || `${productName} supplied by HMA Associates (SMC-Private) Limited.`;

    const productSchema = data ? {
        "@context": "https://schema.org",
        "@type": "Product",
        "name": productName,
        "description": productDescription,
        "image": imageUrl,
        "category": category,
        "url": `${baseUrl}/products/detail/${id}`,
        "brand": {
            "@type": "Brand",
            "name": productName.split(" ")[0] || "HMA Associates",
        },
        "offers": {
            "@type": "Offer",
            "url": `${baseUrl}/quotation`,
            "priceCurrency": "PKR",
            "availability": "https://schema.org/InStock",
            "seller": {
                "@type": "Organization",
                "name": "HMA Associates (SMC-Private) Limited",
                "url": baseUrl,
            },
        },
    } : null;

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            { "@type": "ListItem", "position": 1, "name": "Home", "item": baseUrl },
            { "@type": "ListItem", "position": 2, "name": "Products", "item": `${baseUrl}/products` },
            { "@type": "ListItem", "position": 3, "name": category, "item": `${baseUrl}/products/${category}` },
            { "@type": "ListItem", "position": 4, "name": productName, "item": `${baseUrl}/products/detail/${id}` },
        ],
    };

    return (
        <>
            {productSchema && (
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(productSchema) }}
                />
            )}
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <SingleProduct product={data} />
        </>
    );
}