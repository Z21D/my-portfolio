/** @type {import('next-sitemap').IConfig} */
module.exports = {
    siteUrl: 'https://yourdomain.com', // Change this to your actual domain
    generateRobotsTxt: true, // Generates robots.txt
    sitemapSize: 5000, // Max URLs per sitemap file
    exclude: ['/secret-page'], // Exclude specific pages
    robotsTxtOptions: {
      policies: [
        {
          userAgent: '*',
          allow: '/',
        },
      ],
    },
  };
  