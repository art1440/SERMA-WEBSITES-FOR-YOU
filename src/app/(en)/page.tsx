import type { Metadata } from "next";
import HomePage from "@/components/home/HomePage";
import { BASE_PATH } from "@/lib/asset";

const siteUrl = process.env.SITE_URL ?? "https://sermawebdesign.com";

export const metadata: Metadata = {
  openGraph: {
    url: `${siteUrl}${BASE_PATH}/`,
  },
};

export default HomePage;
