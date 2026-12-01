import Image from "next/image";
import {
  CameraIcon,
  FilmReelIcon,
  HeartIcon,
  RingsIcon,
  TeaCupIcon,
} from "@/components/icons/LineDrawIcons";
import { SectionCta } from "@/components/ui/SectionCta";
import { siteConfig } from "@/config/siteConfig";
import { WARM_BLUR_DATA_URL } from "@/lib/blur";

export function ProcessAndAboutSection() {
  const { process, about } = siteConfig;

  const renderStepIcon = (icon: string) => {
    const cls = "h-9 w-9 text-maroon";
    switch (icon) {
      case "rings":
        return <RingsIcon className={cls} />;
      case "tea":
        return <TeaCupIcon className={cls} />;
      case "camera":
        return <CameraIcon className={cls} />;
      default:
        return <FilmReelIcon className={cls} />;
    }
  };

  return (
    <>
      {/* Process Section: Enquire -> Consultation -> Shoot -> Delivery */}
      <section
        id="process"
        className="border-y border-ink/10 bg-cream-deep/65 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-caption text-xs tracking-[0.26em] uppercase text-maroon">
              {process.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
              {process.heading}
            </h2>
            <p className="mt-3 font-sans text-base text-ink-muted">
              {process.intro}
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {process.steps.map((step) => (
              <div
                key={step.step}
                className="rounded-sm bg-cream-card p-6 shadow-xs ring-1 ring-ink/10"
              >
                <div className="flex items-center justify-between">
                  {renderStepIcon(step.icon)}
                  <span className="font-caption text-xs tracking-[0.25em] text-gold">
                    {step.step}
                  </span>
                </div>
                <h3 className="mt-5 font-serif text-2xl font-normal text-ink">
                  {step.title}
                </h3>
                <p className="mt-2 font-sans text-sm leading-relaxed text-ink-muted">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Studio Section */}
      <section id="about" className="bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-5">
              <div className="rounded-sm bg-white p-3 pb-5 shadow-lg ring-1 ring-ink/10">
                <div className="overflow-hidden bg-cream-deep">
                  <Image
                    src={about.portrait.src}
                    alt={about.portrait.alt}
                    width={about.portrait.width}
                    height={about.portrait.height}
                    placeholder="blur"
                    blurDataURL={WARM_BLUR_DATA_URL}
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="h-auto w-full object-cover"
                  />
                </div>
                {about.portrait.caption && (
                  <p className="mt-3 px-1 font-caption text-[11px] tracking-[0.18em] uppercase text-ink-muted">
                    {about.portrait.caption}
                  </p>
                )}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 text-maroon">
                <HeartIcon className="h-6 w-6" />
                <span className="font-caption text-xs tracking-[0.26em] uppercase">
                  {about.eyebrow}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-3xl font-normal text-ink sm:text-5xl">
                {about.heading}
              </h2>
              <p className="mt-2 font-caption text-xs tracking-[0.2em] uppercase text-ink-muted">
                {about.name} · {about.role}
              </p>

              <div className="mt-6 space-y-4 font-sans text-base leading-relaxed text-ink/85">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <blockquote className="mt-6 border-l-2 border-maroon pl-4 font-serif text-2xl italic text-maroon">
                {about.signatureQuote}
              </blockquote>

              <p className="mt-4 font-caption text-xs tracking-[0.2em] uppercase text-forest">
                {about.experienceNote}
              </p>
            </div>
          </div>

          <SectionCta
            promptText="Ready to chat with our team about your celebration?"
            shootType="Consultation Call"
            secondaryLabel="Read FAQs"
            secondaryHref="#faq"
          />
        </div>
      </section>
    </>
  );
}
