import { siteData } from "@/data/site";

export function About() {
    return (
        <section className="space-y-3 sm:space-y-4 text-[17px] leading-normal sm:text-[19px] sm:leading-relaxed">
            {siteData.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx}>
                    {paragraph.map((part, i) =>
                        "href" in part ? (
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
            ))}
        </section>
    );
}
