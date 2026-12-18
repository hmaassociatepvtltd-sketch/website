export const JsonLd = ({ type = "LocalBusiness", customSchema }) => {
    const siteUrl = "https://www.hmago.com";

    const baseSchema = customSchema || {
        "@context": "https://schema.org",
        "@type": type,
        "@id": `${siteUrl}/#organization`,
        "name": "HMA Associates (SMC-Private) Limited",
        "legalName": "HMA Associates (SMC-Private) Limited",
        "url": siteUrl,
        "logo": `${siteUrl}/assets/Fulllogo.png`,
        "image": `${siteUrl}/Gemini_Generated_Image_7gq3p7gq3p7gq3p7.png`,
        "description": "PEC C1 Licensed Constructor and AEDB/PPIB Certified Solar Installer (Category C-1, Certificate No. CR/26/301/C-1 Rev-1) based in Gujranwala, Pakistan, offering residential, commercial, and industrial solar and MEP engineering solutions.",
        "telephone": "+923097778006",
        "email": "info@hmago.com",
        "priceRange": "$$$",
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "1st Floor, near Eagle Estate, Chenab Cantt Gate, Main GT Road, Rahwali",
            "addressLocality": "Gujranwala",
            "addressRegion": "Punjab",
            "postalCode": "50250",
            "addressCountry": "PK"
        },
        "hasCredential": [
            {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Solar Installer Certification",
                "name": "AEDB/PPIB Category C-1 Certified Solar Installer",
                "identifier": "CR/26/301/C-1 Rev-1",
                "recognizedBy": {
                    "@type": "Organization",
                    "name": "Alternative Energy Development Board (AEDB) / PPIB"
                }
            },
            {
                "@type": "EducationalOccupationalCredential",
                "credentialCategory": "Constructor License",
                "name": "PEC C1 Licensed Constructor",
                "identifier": "2276",
                "recognizedBy": {
                    "@type": "Organization",
                    "name": "Pakistan Engineering Council (PEC)"
                }
            }
        ],
        "geo": {
            "@type": "GeoCoordinates",
            "latitude": 32.1877,
            "longitude": 74.1945
        },
        "areaServed": [
            { "@type": "City", "name": "Gujranwala" },
            { "@type": "City", "name": "Lahore" },
            { "@type": "City", "name": "Islamabad" },
            { "@type": "City", "name": "Rawalpindi" },
            { "@type": "City", "name": "Sialkot" },
            { "@type": "City", "name": "Faisalabad" },
            { "@type": "City", "name": "Attock" },
            { "@type": "AdministrativeArea", "name": "Punjab" },
            { "@type": "Country", "name": "Pakistan" }
        ],
        "openingHoursSpecification": [
            {
                "@type": "OpeningHoursSpecification",
                "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
                "opens": "09:00",
                "closes": "18:00"
            }
        ],
        "sameAs": [
            "https://www.facebook.com/hmaassociates269/",
            "https://www.instagram.com/hmasolarpower/",
            "https://www.linkedin.com/company/hma-associates-co/",
            "https://x.com/HMA_Associates_"
        ],
        "knowsAbout": [
            "Solar Power Solutions Gujranwala, Lahore, Islamabad & Punjab",
            "Solar Panel Installation Pakistan",
            "On-Grid & Hybrid Net Metering Systems (GEPCO, LESCO, IESCO)",
            "Hybrid LiFePO4 Energy Storage BESS",
            "MEP Engineering Services",
            "PEC C1 General Construction Contracting in Gujranwala, Lahore & Islamabad",
            "GHQ MES Category A Civil & Electrical Contracting"
        ]
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(baseSchema) }}
        />
    );
};
