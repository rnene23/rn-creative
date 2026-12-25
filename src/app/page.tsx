import { siteConfig } from "@/config/site";

// Placeholder. The home page sections are added in parts H2 to H5.
export default function Home() {
  return (
    <div className="mx-auto w-[calc(100%-2rem)] max-w-content py-24">
      <h1 className="text-display">{siteConfig.name}</h1>
    </div>
  );
}
