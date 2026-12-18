import client from "../../tina/__generated__/client";

export default async function sitemap() {
    const baseUrl = "https://www.hmago.com";

    // Static Pages
    const staticRoutes = [
        "",
        "/about",
        "/company-structure",
        "/ourclients",
        "/certifications",
        "/work",
        "/quotation",
        "/products",
        "/services",
        "/faq",
    ].map((route) => ({
        url: `${baseUrl}${route}`,
        lastModified: new Date().toISOString(),
        changeFrequency: "weekly",
        priority: route === "" ? 1.0 : 0.8,
    }));

    // Dynamic Services
    let serviceRoutes = [];
    try {
        const res = await client.queries.serviceConnection();
        serviceRoutes = (res?.data?.serviceConnection?.edges || []).map((edge) => {
            const name = edge?.node?._sys?.filename || edge?.node?.name || "";
            return {
                url: `${baseUrl}/services/${name.replace(/\s+/g, "-")}`,
                lastModified: new Date().toISOString(),
                changeFrequency: "monthly",
                priority: 0.7,
            };
        });
    } catch (e) {
        console.error("Error fetching services for sitemap", e);
    }

    // Dynamic Products & Product Categories
    let productRoutes = [];
    let productCategoryRoutes = [];
    try {
        const res = await client.queries.productConnection();
        const categories = new Set();
        productRoutes = (res?.data?.productConnection?.edges || []).map((edge) => {
            const category = edge?.node?._sys?.breadcrumbs?.[0];
            if (category) categories.add(category);
            const basename = edge?.node?._sys?.basename || "";
            return {
                url: `${baseUrl}/products/detail/${basename}`,
                lastModified: new Date().toISOString(),
                changeFrequency: "weekly",
                priority: 0.7,
            };
        });
        productCategoryRoutes = Array.from(categories).map((category) => ({
            url: `${baseUrl}/products/${category}`,
            lastModified: new Date().toISOString(),
            changeFrequency: "weekly",
            priority: 0.8,
        }));
    } catch (e) {
        console.error("Error fetching products for sitemap", e);
    }
    
    // Dynamic Work
    let workRoutes = [];
    try {
        const res = await client.queries.workConnection();
        workRoutes = (res?.data?.workConnection?.edges || []).map((edge) => {
            const basename = edge?.node?._sys?.basename || "";
            return {
                url: `${baseUrl}/work/${basename}`,
                lastModified: new Date().toISOString(),
                changeFrequency: "weekly",
                priority: 0.7,
            };
        });
    } catch (e) {
        console.error("Error fetching works for sitemap", e);
    }

    return [...staticRoutes, ...serviceRoutes, ...productCategoryRoutes, ...productRoutes, ...workRoutes];
}
