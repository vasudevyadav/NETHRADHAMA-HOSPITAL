import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async rewrites() {
    const pages = [
      "doctors", "dr-sri-ganesh", "suman-pharma", "suman-opticals",
      "laboratory", "international-patients", "careers",
      "insurance-cashless", "annual-report", "eye-donation", "news-media",
      "blog", "cme-events", "queries", "contact-us", "locations",
    ];

    return {
      beforeFiles: [
        ...pages.map((page) => ({
          source: `/${page}`,
          destination: `/reference/${page}.html`,
        })),
        {
          source: "/blog/robotic-cataract-surgery",
          destination: "/reference/blog-robotic-cataract-surgery.html",
        },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
};

export default nextConfig;
