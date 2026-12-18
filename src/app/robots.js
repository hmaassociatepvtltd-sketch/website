export default function robots() {
    return {
        rules: [
            {
                userAgent: "*",
                allow: "/",
                disallow: ["/admin/", "/api/"],
            },
            { userAgent: "GPTBot", allow: "/" },
            { userAgent: "OAI-SearchBot", allow: "/" },
            { userAgent: "ChatGPT-User", allow: "/" },
            { userAgent: "PerplexityBot", allow: "/" },
            { userAgent: "ClaudeBot", allow: "/" },
            { userAgent: "Google-Extended", allow: "/" },
            { userAgent: "GoogleOther", allow: "/" },
            { userAgent: "Applebot-Extended", allow: "/" },
            { userAgent: "Amazonbot", allow: "/" },
        ],
        sitemap: "https://www.hmago.com/sitemap.xml",
    };
}
