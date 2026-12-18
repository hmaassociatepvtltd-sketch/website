import React from "react";
import { FAQClient } from "./FAQClient";

export const metadata = {
    title: "Frequently Asked Questions (FAQ) | Solar, Net Metering, MEP & Construction",
    description:
        "Get expert answers on solar panel installation in Gujranwala & Pakistan, NEPRA net metering (GEPCO/LESCO/IESCO), AEDB C-1 & PEC C1 certifications, GoodWe & Solis inverters, LiFePO4 batteries, MEP engineering, and turnkey construction.",
    keywords:
        "Solar FAQ Pakistan, Solar Panel Installation Gujranwala FAQ, NEPRA Net Metering GEPCO, AEDB C-1 Certified Solar Installer, PEC C1 Constructor Pakistan, Hybrid Solar System Cost Pakistan, HMA Associates FAQ",
    alternates: {
        canonical: "/faq",
    },
    openGraph: {
        title: "Solar, Net Metering, MEP & Construction FAQ | HMA Associates",
        description:
            "Answers to the most searched questions about residential, commercial, and industrial solar systems, net metering, MEP engineering, and PEC C1 construction in Pakistan.",
        url: "https://www.hmago.com/faq",
        type: "website",
    },
};

export const FAQ_ITEMS = [
    {
        category: "Company & Certifications",
        question: "Who is HMA Associates (SMC-Private) Limited and what certifications do you hold?",
        answer: "HMA Associates (SMC-Private) Limited is a Gujranwala-based engineering, renewable energy, MEP, and construction company serving residential, commercial, and industrial clients across Pakistan. The company is a PEC Category C1 Licensed Constructor (License #2276, unlimited financial limit), an AEDB/PPIB Category C-1 Certified Solar Installer (Certificate No. CR/26/301/C-1 Rev-1), a GHQ MES Category 'A' Enlisted Contractor (Index #AE-015), enlisted with DHA Gujranwala and DHA Islamabad, and ISO 9001:2015, ISO 14001:2015, and ISO 45001:2018 certified.",
    },
    {
        category: "Company & Certifications",
        question: "Why does hiring an AEDB/PPIB Category C-1 certified solar installer matter in Pakistan?",
        answer: "Under NEPRA Distributed Generation and Net Metering Regulations, only AEDB/PPIB-certified installers are authorized to submit net-metering applications and interconnect solar systems with Pakistani DISCOs such as GEPCO, LESCO, and IESCO. Category C-1 certification (held by HMA Associates under CR/26/301/C-1 Rev-1) authorizes turnkey execution of high-capacity commercial, industrial, and residential solar power plants with full grid-code compliance and safety protection.",
    },
    {
        category: "Company & Certifications",
        question: "Where is HMA Associates located and which cities do you serve?",
        answer: "Our head office is located at 1st Floor, near Eagle Estate, Chenab Cantt Gate, Main GT Road, Rahwali, Gujranwala, Pakistan. While we are a leading solar and MEP contractor in Gujranwala (including DHA Gujranwala, Wapda Town, DC Colony, and Cantt), we execute commercial, industrial, and utility-scale projects nationwide across Lahore, Islamabad, Rawalpindi, Sialkot, Faisalabad, Attock, Risalpur, and Multan.",
    },
    {
        category: "Company & Certifications",
        question: "Does HMA Associates provide solar power solutions in Lahore, Islamabad, and across Punjab?",
        answer: "Yes. HMA Associates (SMC-Private) Limited is an AEDB/PPIB Category C-1 certified solar installer (Certificate No. CR/26/301/C-1 Rev-1) and DHA Islamabad registered solar firm (SC-073) providing turnkey on-grid, hybrid, and industrial solar installations across Gujranwala, Lahore, Islamabad, Rawalpindi, and throughout Punjab—covering GEPCO, LESCO, and IESCO net metering.",
    },
    {
        category: "Commercial, MEP & Construction",
        question: "Does HMA Associates offer PEC C1 construction services in Gujranwala, Lahore, Islamabad, and Punjab?",
        answer: "Yes. As a PEC Category C1 Licensed Constructor (#2276, unlimited financial limit), GHQ MES Category 'A' contractor (AE-015), and DHA Gujranwala Category C-1 enlisted constructor, HMA Associates delivers turnkey commercial plazas, industrial facilities, grey structures, and residential construction across Gujranwala, Lahore, Islamabad, and Punjab.",
    },
    {
        category: "Solar Systems & Sizing",
        question: "What is the difference between On-Grid, Hybrid, and Off-Grid solar systems in Pakistan?",
        answer: "An On-Grid (grid-tied) solar system connects directly to the WAPDA/DISCO grid with a bi-directional green meter, exporting surplus units for maximum bill savings and fastest payback (no batteries required). A Hybrid solar system combines solar panels, a hybrid inverter (such as GoodWe ET or Solis S6), and LiFePO4 lithium batteries (such as Pylontech or Soluna) to provide uninterrupted backup during load-shedding while still supporting net metering. An Off-Grid system operates independently of the utility grid using solar and battery storage for remote sites or agricultural tube wells.",
    },
    {
        category: "Solar Systems & Sizing",
        question: "Which solar system size (5kW, 10kW, 15kW, or 50kW+) do I need for my electricity bill?",
        answer: "In Pakistan, a 1kW solar system produces an average of 4 units (kWh) per day, or roughly 120 units per month. As a general guideline: a 5kW system suits homes using ~600 units/month (1–2 inverter ACs), a 10kW system suits homes using ~1,200 units/month (3–4 inverter ACs), a 15kW–25kW system suits large residences or offices, and 50kW to multi-megawatt (MW) systems are engineered for factories, textile mills, rice mills, schools, and commercial plazas. You can get an instant estimate using our Solar Calculator or request a free on-site load audit.",
    },
    {
        category: "Solar Systems & Sizing",
        question: "What Tier-1 solar panels, inverters, and batteries does HMA Associates supply and install?",
        answer: "HMA Associates supplies and installs Bloomberg Tier-1 N-Type TOPCon, HJT, and Mono PERC solar modules from Canadian Solar (BiHiKu7 715W, HiKu7 660W), Astronergy (ASTRO N5/N7), Risen (Hyper-Ion Pro 740W), JA Solar, and Inverex. For inverters, we install GoodWe (ET, ES G2, SDT G3, MT series), Solis (S5 & S6 series), and Inverex Nitrox. For lithium energy storage, we deploy Pylontech (US3000C, Fidus 5.12kWh) and Soluna (EOS 5K, 6K Pack HV) LiFePO4 batteries, paired with TUV-certified 4mm²/6mm² XLPO solar cables, IP65 DB boxes, and DC/AC surge protection.",
    },
    {
        category: "Solar Systems & Sizing",
        question: "What is the typical payback period (ROI) for a solar installation in Pakistan?",
        answer: "Most commercial and residential on-grid solar systems in Pakistan achieve full payback in approximately 2.5 to 3.5 years, depending on daytime load consumption, DISCO tariff slabs, and net-metering export volume. With Tier-1 solar panels carrying a 25-to-30-year linear power output warranty, the system continues generating near-free electricity for over two decades after payback.",
    },
    {
        category: "Net Metering & DISCO",
        question: "How does NEPRA Net Metering work with GEPCO, LESCO, and IESCO?",
        answer: "NEPRA Net Metering allows 3-phase solar system owners (typically 5kW up to 1MW+) to install a bi-directional green meter. During peak sunlight hours, excess solar electricity not consumed on-site is exported to your local DISCO (GEPCO in Gujranwala, LESCO in Lahore, IESCO in Islamabad/Rawalpindi). Exported units are credited against your imported units on your monthly electricity bill, reducing utility bills by up to 85%–100%.",
    },
    {
        category: "Net Metering & DISCO",
        question: "Does HMA Associates handle the complete net-metering application and green meter approval?",
        answer: "Yes. As an AEDB/PPIB Category C-1 certified installer, HMA Associates manages the entire net-metering process end-to-end—including load feasibility, single-line electrical diagrams (SLD), earthing/lightning protection compliance, DISCO file submission, technical inspection, and bi-directional green meter installation.",
    },
    {
        category: "Net Metering & DISCO",
        question: "What documents are required to apply for solar net metering in Pakistan?",
        answer: "To apply for a 3-phase net-metering connection, you typically need: a copy of your latest 3-phase electricity bill, CNIC copy of the meter owner, proof of property ownership (or NOC from owner), and an AEDB-certified installer's technical dossier (SLD, inverter/panel datasheets, earthing test report, and installer certificate), which HMA Associates prepares for you.",
    },
    {
        category: "Commercial, MEP & Construction",
        question: "Can HMA Associates execute megawatt-scale (MW) industrial solar parks and factory rooftops?",
        answer: "Yes. HMA Associates has engineered and commissioned utility-scale and industrial solar installations ranging from 35kW and 100kW commercial rooftops up to 1.2 MW (DHA Gujranwala), 2 MW (Attock), and 4 MW (Risalpur) solar energy parks, complete with 11kV/33kV step-up transformers, SCADA telemetry, and diesel generator synchronization.",
    },
    {
        category: "Commercial, MEP & Construction",
        question: "What MEP engineering services do you provide for commercial and industrial buildings?",
        answer: "Our MEP (Mechanical, Electrical, and Plumbing) division delivers high-voltage (HV/LV) power distribution, ATS/AMF synchronization panels, diesel generator integration, centralized VRF/VRV HVAC climate control and ducting, industrial exhaust ventilation, high-pressure water supply and sewerage piping, and NFPA-compliant fire fighting and suppression systems.",
    },
    {
        category: "Commercial, MEP & Construction",
        question: "What types of construction projects can you undertake under your PEC C1 license?",
        answer: "With our Pakistan Engineering Council (PEC) Category C1 Constructor license (#2276) and GHQ MES Category 'A' enlistment (no financial limit), HMA Associates is authorized to execute turnkey commercial plazas, industrial warehouses, institutional campuses, and luxury residential buildings—covering architectural & structural design, reinforced RCC grey structures, interior/exterior finishing, and full QA/QC site supervision.",
    },
    {
        category: "Warranty & Quotations",
        question: "What warranties and after-sales support do you provide?",
        answer: "Tier-1 solar panels come with 12-year product workmanship warranties and 25-to-30-year linear power performance warranties. Hybrid and on-grid inverters (GoodWe, Solis, Inverex) carry 5-to-10-year manufacturer warranties, and LiFePO4 batteries carry up to 10-year / 6,000–8,000+ cycle warranties. HMA Associates also provides ongoing O&M services, remote monitoring, thermal inspection, and technical support.",
    },
    {
        category: "Warranty & Quotations",
        question: "How do I request a custom solar, MEP, or construction quotation from HMA Associates?",
        answer: "You can submit your project details online via our Quotation page (/quotation), use the contact form on our homepage, chat with us on WhatsApp, or call +92 309 777 8006 directly. Our engineering team provides a free on-site feasibility survey, Tier-1 equipment specification sheet, and turnkey cost & ROI breakdown.",
    },
];

export default function FAQPage() {
    const faqSchema = {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        "mainEntity": FAQ_ITEMS.map((item) => ({
            "@type": "Question",
            "name": item.question,
            "acceptedAnswer": {
                "@type": "Answer",
                "text": item.answer,
            },
        })),
    };

    const breadcrumbSchema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
            {
                "@type": "ListItem",
                "position": 1,
                "name": "Home",
                "item": "https://www.hmago.com",
            },
            {
                "@type": "ListItem",
                "position": 2,
                "name": "FAQ",
                "item": "https://www.hmago.com/faq",
            },
        ],
    };

    return (
        <>
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
            />
            <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
            />
            <FAQClient items={FAQ_ITEMS} />
        </>
    );
}
