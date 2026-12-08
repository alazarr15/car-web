import Image from "next/image";
import { FaFacebook, FaInstagram, FaLinkedin, FaTelegram, FaTiktok, FaYoutube } from "react-icons/fa6";
import { getSite } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { TrackedLink } from "@/components/TrackedLink";
import { AuthorBox } from "@/components/AuthorBox";

export const metadata = buildMetadata({
  title: "Socials, Reels & LinkedIn Posts",
  description:
    "Follow Moges Motors on YouTube, Facebook, Instagram, Telegram, TikTok, and LinkedIn for EV insights, reels, and automotive updates in Addis Ababa.",
  path: "/socials/",
});

export default function SocialsPage() {
  const site = getSite();

  const reelChannels = [
    site.social.youtube && {
      platform: "YouTube",
      handle: "@MogesMotors",
      cta: "Watch on YouTube",
      href: site.social.youtube,
      icon: <FaYoutube className="text-2xl" />,
    },
    site.social.facebook && {
      platform: "Facebook Reels",
      handle: "Moges Motors",
      cta: "Watch on Facebook",
      href: site.social.facebook,
      icon: <FaFacebook className="text-2xl" />,
    },
    site.social.instagram && {
      platform: "Instagram Reels",
      handle: "@moges_motors",
      cta: "Watch on Instagram",
      href: site.social.instagram,
      icon: <FaInstagram className="text-2xl" />,
    },
    site.social.tiktok && {
      platform: "TikTok",
      handle: "Moges Motors",
      cta: "Watch on TikTok",
      href: site.social.tiktok,
      icon: <FaTiktok className="text-2xl" />,
    },
  ].filter(Boolean) as Array<{
    platform: string;
    handle: string;
    cta: string;
    href: string;
    icon: React.ReactNode;
  }>;

  const linkedinPosts = site.socialPosts.filter(
    (p) => p.platform.toLowerCase() === "linkedin"
  );
  const otherPosts = site.socialPosts.filter(
    (p) => p.platform.toLowerCase() !== "linkedin"
  );

  return (
    <main className="container py-14 space-y-14">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Socials", path: "/socials/" }]} />

      <section className="max-w-3xl space-y-4">
        <span className="inline-block bg-primary text-black text-xs font-bold tracking-[0.2em] uppercase px-3.5 py-1.5 rounded-full">
          Socials &amp; Updates
        </span>
        <h1 className="text-4xl md:text-5xl font-extrabold font-[family-name:var(--font-display)]">
          Reels, Posts &amp; EV Insights
        </h1>
        <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
          Follow {site.name} across our official channels for vehicle walkarounds, EV insights,
          and updates from {site.address.area}, {site.address.city}.
        </p>

        {site.social.telegram ? (
          <div className="pt-1">
            <TrackedLink
              href={site.social.telegram}
              target="_blank"
              eventName="click_telegram"
              eventParams={{ location: "socials_page" }}
              className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-black font-bold px-6 py-3 rounded-full text-sm transition-colors"
            >
              <FaTelegram className="text-base" />
              <span>Join us on Telegram</span>
            </TrackedLink>
          </div>
        ) : null}
      </section>

      {/* LinkedIn Blog / Posts Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
              LinkedIn Insights
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-[family-name:var(--font-display)]">
              Featured Articles &amp; Posts
            </h2>
          </div>
          {site.social.linkedin ? (
            <a
              href={site.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black dark:bg-primary text-white dark:text-black font-bold px-6 py-2.5 rounded-full text-xs uppercase tracking-wider hover:bg-secondary dark:hover:bg-primary-dark transition-colors"
            >
              <FaLinkedin />
              <span>See more on LinkedIn →</span>
            </a>
          ) : null}
        </div>

        {linkedinPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {linkedinPosts.map((post) => (
              <article
                key={post.title}
                className="group bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary rounded-2xl overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-md"
              >
                {post.image ? (
                  <div className="relative h-48 bg-dark overflow-hidden">
                    <Image
                      src={post.image}
                      alt={post.title}
                      width={819}
                      height={1024}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                ) : null}

                <div className="p-5 space-y-3 flex-1 flex flex-col">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 bg-primary text-black text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                      <FaLinkedin />
                      <span>LinkedIn</span>
                    </span>
                    {post.date ? (
                      <time dateTime={post.date} className="text-[11px] text-gray-600 dark:text-gray-400">
                        {post.date}
                      </time>
                    ) : null}
                  </div>

                  <h3 className="text-lg font-bold leading-snug font-[family-name:var(--font-display)] group-hover:text-secondary dark:group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>

                  {post.summary ? (
                    <p className="text-xs text-gray-600 dark:text-gray-400 leading-relaxed line-clamp-3">
                      {post.summary}
                    </p>
                  ) : null}

                  {post.body && post.body.length > 0 ? (
                    <details className="bg-white dark:bg-dark border border-surface-border dark:border-dark-border rounded-xl p-3 text-xs">
                      <summary className="font-semibold cursor-pointer text-secondary dark:text-primary">
                        Read full post
                      </summary>
                      <div className="mt-2 space-y-2 text-gray-700 dark:text-gray-300 leading-relaxed">
                        {post.body.map((para, i) => (
                          <p key={i}>{para}</p>
                        ))}
                      </div>
                    </details>
                  ) : null}

                  <div className="mt-auto pt-3 border-t border-surface-border dark:border-dark-border flex items-center justify-between gap-2 text-xs">
                    <AuthorBox label="By" />
                    <a
                      href={post.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-bold uppercase tracking-wider text-secondary dark:text-primary hover:underline whitespace-nowrap"
                    >
                      View →
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border rounded-2xl p-8 text-sm text-gray-600 dark:text-gray-400">
            LinkedIn posts will appear here as soon as they are added.
          </div>
        )}
      </section>

      {/* Reels & Video Channels */}
      <section className="space-y-6">
        <div>
          <span className="text-secondary dark:text-primary text-xs font-bold tracking-[0.2em] uppercase">
            Video &amp; Short-Form
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold mt-1 font-[family-name:var(--font-display)]">
            Reels &amp; Video Channels
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {reelChannels.map((card) => (
            <a
              key={card.platform}
              href={card.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white dark:bg-dark-card border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary rounded-2xl p-5 flex items-center justify-between gap-4 shadow-xs hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center gap-4 min-w-0">
                <div className="w-12 h-12 rounded-xl bg-surface dark:bg-dark border border-surface-border dark:border-dark-border text-secondary dark:text-primary group-hover:bg-primary group-hover:text-black group-hover:border-primary flex items-center justify-center shrink-0 transition-colors duration-200">
                  {card.icon}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold uppercase tracking-wider text-gray-600 dark:text-gray-400">
                    {card.platform}
                  </div>
                  <div className="text-base font-bold truncate group-hover:text-secondary dark:group-hover:text-primary transition-colors">
                    {card.handle}
                  </div>
                </div>
              </div>
              <span
                className="text-lg font-bold text-gray-600 group-hover:text-secondary dark:group-hover:text-primary group-hover:translate-x-1 transition-all duration-200 shrink-0"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          ))}
        </div>

        {otherPosts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
            {otherPosts.map((post) => (
              <a
                key={post.url}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface dark:bg-dark-card border border-surface-border dark:border-dark-border hover:border-secondary dark:hover:border-primary rounded-2xl p-6 flex flex-col justify-between transition-all duration-300"
              >
                <div className="space-y-2">
                  <span className="inline-block bg-primary text-black text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full">
                    {post.platform}
                  </span>
                  <h3 className="text-lg font-bold leading-snug">{post.title}</h3>
                </div>
                <span className="mt-4 text-xs font-bold uppercase tracking-wider text-secondary dark:text-primary">
                  Watch Reel →
                </span>
              </a>
            ))}
          </div>
        ) : null}
      </section>
    </main>
  );
}
