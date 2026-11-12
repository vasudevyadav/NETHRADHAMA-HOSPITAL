import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const referencePages = [
      "doctors",
      "dr-sri-ganesh",
      "suman-pharma",
      "suman-opticals",
      "laboratory",
      "international-patients",
      "careers",
      "insurance-cashless",
      "annual-report",
      "eye-donation",
      "news-media",
      "blog",
      "cme-events",
      "queries",
      "contact-us",
      "locations",
    ];

    return [
      ...referencePages.map((page) => ({
        source: `/${page}`,
        destination: `/reference/${page}.html`,
      })),
      {
        source: "/blog/robotic-cataract-surgery",
        destination: "/reference/blog-robotic-cataract-surgery.html",
      },
    ];
  },
};

export default nextConfig;
