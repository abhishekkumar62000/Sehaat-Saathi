import React, { useEffect } from "react";

const MetaHead = ({ 
  title = "Sehaat Saathi App | India's #1 AI Healthcare Platform & OPD Booking", 
  description = "Sehaat Saathi App is India's premier AI-powered healthcare platform. Book instant hospital OPD token passes, consult top specialist doctors, access 24/7 AI diagnosis, and track live beds across India.",
  keywords = "Sehaat Saathi App, Sehaat Saathi, Sehaat Saathi HealthCare Platform, Sehaat Saathi OPD Booking, Sehaat Saathi Doctor Booking, Sehaat Saathi Hospital Booking, Sehaat Saathi Ambulance, Sehaat Saathi Gigs, Sehaat Saathi Bihar, Online Doctor Consultation India, Best Health App India",
  canonicalUrl = "https://sehaatsaathi.com/" 
}) => {

  useEffect(() => {
    // Dynamic Document Title
    document.title = title;

    // Update Meta Description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description;

    // Update Meta Keywords
    let metaKeywords = document.querySelector('meta[name="keywords"]');
    if (!metaKeywords) {
      metaKeywords = document.createElement('meta');
      metaKeywords.name = "keywords";
      document.head.appendChild(metaKeywords);
    }
    metaKeywords.content = keywords;

    // Update Open Graph Title, Description & URL
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = title;

    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = description;

    let ogUrl = document.querySelector('meta[property="og:url"]');
    if (ogUrl) ogUrl.content = canonicalUrl;

    // Update Twitter Card Title & Description
    let twTitle = document.querySelector('meta[name="twitter:title"]');
    if (twTitle) twTitle.content = title;

    let twDesc = document.querySelector('meta[name="twitter:description"]');
    if (twDesc) twDesc.content = description;

    // Update Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = "canonical";
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Dynamic BreadcrumbList JSON-LD for Google Search Breadcrumb Rich Results
    const breadcrumbId = "dynamic-breadcrumb-jsonld";
    let breadcrumbTag = document.getElementById(breadcrumbId);
    if (!breadcrumbTag) {
      breadcrumbTag = document.createElement("script");
      breadcrumbTag.id = breadcrumbId;
      breadcrumbTag.type = "application/ld+json";
      document.head.appendChild(breadcrumbTag);
    }
    const cleanPath = canonicalUrl.replace("https://sehaatsaathi.com", "").replace(/^\/|\/$/g, "");
    const segments = cleanPath ? cleanPath.split("/") : [];
    const itemListElement = [
      { "@type": "ListItem", position: 1, name: "Sehaat Saathi App", item: "https://sehaatsaathi.com/" },
    ];
    segments.forEach((seg, idx) => {
      const label = seg.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      itemListElement.push({
        "@type": "ListItem",
        position: idx + 2,
        name: label,
        item: `https://sehaatsaathi.com/${segments.slice(0, idx + 1).join("/")}`,
      });
    });
    breadcrumbTag.innerHTML = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement,
    });

  }, [title, description, keywords, canonicalUrl]);

  return null;
};

export default MetaHead;
