"use client";

import Head from "next/head";

interface SEOProps {
  title: string;
  description: string;
}

const SEO: React.FC<SEOProps> = ({ title, description }) => {
  return (
    <Head>
      <title>{title}</title>
      <meta name="robots" content="index, follow" />
      <meta name="author" content="Zaid Hedaya" />
      <meta name="keywords" content="Zaid Hedaya, Web Developer, React, Next.js, Tailwind CSS, Portfolio" />
      <meta property="og:locale" content="en_US" />
      <meta property="og:site_name" content="Zaid Hedaya Portfolio" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content="https://yourdomain.com/preview.png" />
      <meta name="twitter:creator" content="@yourusername" />
      <meta name="twitter:site" content="@yourusername" />
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta name="theme-color" content="#000000" />
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content="https://yourdomain.com" />
      <meta property="og:image" content="https://yourdomain.com/preview.png" />

      {/* JSON-LD Structured Data */}
      <script 
        type="application/ld+json" 
        dangerouslySetInnerHTML={{ 
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Zaid Hedaya",
            "url": "https://yourdomain.com",
            "jobTitle": "Web Developer",
            "sameAs": [
              "https://github.com/yourusername",
              "https://linkedin.com/in/yourprofile"
            ]
          })
        }} 
      />
    </Head>
  );
};

export default SEO;
