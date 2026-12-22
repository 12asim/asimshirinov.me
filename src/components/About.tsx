import Image from "next/image";
import { siteData } from "@/data/site";

type Part = { text: string; href?: string };

function Paragraph({ parts }: { parts: Part[] }) {
    return (
        <p>
            {parts.map((part, i) =>
                part.href ? (
                    <a
                        key={i}
                        href={part.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-1 decoration-accent/40 underline-offset-4 hover:text-accent hover:decoration-accent"
                    >
                        {part.text}
                    </a>
                ) : (
                    <span key={i}>{part.text}</span>
                )
            )}
        </p>
    );
}

export function About() {
    const { aboutParagraphs, projectPhoto } = siteData;

    return (
        <section className="space-y-3 sm:space-y-4 text-[17px] leading-normal sm:text-[19px] sm:leading-relaxed">
            {aboutParagraphs.map((parts, idx) =>
                idx === projectPhoto.paragraph ? (
                    <div key={idx} className="grid gap-3 sm:grid-cols-[1fr_270px] sm:gap-6 sm:items-center">
                        <Paragraph parts={parts} />
                        <figure>
                            <Image
                                src={projectPhoto.src}
                                alt={projectPhoto.alt}
                                width={650}
                                height={434}
                                sizes="(max-width: 640px) 100vw, 270px"
                                className="w-full h-auto rounded-sm"
                            />
                            <figcaption className="mt-1.5 text-sm leading-snug text-neutral-600">
                                {projectPhoto.caption}
                            </figcaption>
                        </figure>
                    </div>
                ) : (
                    <Paragraph key={idx} parts={parts} />
                )
            )}
        </section>
    );
}
