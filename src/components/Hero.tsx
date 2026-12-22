import { siteData } from "@/data/site";
import PhotoCarousel from "./PhotoCarousel";

export function Hero() {
    return (
        <section className="grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-3 sm:gap-x-8 sm:gap-y-0">
            <div className="sm:row-span-2">
                <PhotoCarousel />
            </div>

            {/* On phones the bottom padding centers the text on the photo, not on the photo plus counter */}
            <div className="pb-8 sm:pb-0 sm:self-end">
                <h1 className="text-[28px] leading-tight sm:text-4xl font-bold tracking-tight">
                    {siteData.name}
                </h1>
                <p className="mt-1.5 text-base leading-snug sm:text-lg sm:leading-normal text-neutral-600">
                    {siteData.tagline.map((line) => (
                        <span key={line} className="block sm:inline">
                            {line}{" "}
                        </span>
                    ))}
                </p>
            </div>

            <ul className="col-span-2 flex flex-wrap justify-between sm:col-span-1 sm:col-start-2 sm:mt-4 sm:self-start sm:justify-start sm:gap-x-4">
                {siteData.socials.map((link) => (
                    <li key={link.label}>
                        <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block py-2.5 text-base max-[359px]:text-sm sm:py-0 sm:text-[17px] text-accent hover:underline underline-offset-4"
                        >
                            {link.label}
                        </a>
                    </li>
                ))}
            </ul>
        </section>
    );
}
