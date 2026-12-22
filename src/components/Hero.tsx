import { siteData } from "@/data/site";
import PhotoCarousel from "./PhotoCarousel";

export function Hero() {
    return (
        <section className="flex flex-col sm:flex-row sm:items-center gap-5 sm:gap-8">
            <PhotoCarousel />

            <div>
                <h1 className="text-3xl sm:text-4xl font-bold tracking-tight">
                    {siteData.name}
                </h1>
                <p className="mt-1.5 text-[17px] sm:text-lg text-neutral-600">{siteData.tagline}</p>
                <ul className="mt-4 flex flex-wrap gap-x-3 sm:gap-x-4 gap-y-1 text-base sm:text-[17px]">
                    {siteData.socials.map((link) => (
                        <li key={link.label}>
                            <a
                                href={link.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-accent hover:underline underline-offset-4"
                            >
                                {link.label}
                            </a>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
