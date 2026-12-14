import { useRef, useState, type ComponentType } from "react";
import { Volume2, VolumeX } from "lucide-react";
import type { FileRoutesByTo } from "@/routeTree.gen";
import { HealvoWordmark } from "./HealvoWordmark";
import { RecordView } from "./HealvoViews";
import { useInView } from "../Reveal";

const HEALVO_URL = "https://healvo.in/";
const HEALVO_TRIAL_URL = "https://app.healvo.in/";

// Native aspect ratio of the walkthrough (832x464; the HD file is 1280x714, same
// ratio); reserve the box at that ratio to prevent layout shift when it mounts.
const VIDEO_ASPECT = "832 / 464";
// The source is only 832px wide, which desktop stretches ~1.7x and looks soft.
// Tablets/desktops get a lanczos-upscaled, lightly sharpened 1280px encode;
// phones (shown at ~1.1x) keep the lighter 832px file.
const VIDEO_SD = "/healvo-demo.mp4";
const VIDEO_HD = "/healvo-demo-hd.mp4";
const HD_QUERY = "(min-width: 768px)";
const POSTER_WEBP = "/healvo-demo-poster.webp";
const POSTER_JPG = "/healvo-demo-poster.jpg";

function HealvoIntroVideo() {
  // Don't mount <video> until the card is in (or near) the viewport. A poster
  // image fills the frame until then, so no mp4 bytes are fetched on first paint.
  const { ref, visible } = useInView<HTMLDivElement>(0.01);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [muted, setMuted] = useState(true);

  const toggleMute = () => {
    const el = videoRef.current;
    if (!el) return;
    const next = !el.muted;
    el.muted = next;
    setMuted(next);
    if (!next) {
      void el.play().catch(() => {
        // If the browser refuses sound (rare after a direct user click), fall back to muted.
        el.muted = true;
        setMuted(true);
      });
    }
  };

  return (
    <div ref={ref} className="relative" style={{ aspectRatio: VIDEO_ASPECT }}>
      {visible ? (
        <video
          ref={videoRef}
          src={window.matchMedia(HD_QUERY).matches ? VIDEO_HD : VIDEO_SD}
          poster={POSTER_WEBP}
          autoPlay
          loop
          muted
          playsInline
          preload="none"
          aria-label="Healvo product walkthrough"
          className="block h-full w-full"
        />
      ) : (
        <picture>
          <source srcSet={POSTER_WEBP} type="image/webp" />
          <img
            src={POSTER_JPG}
            alt="Healvo product walkthrough"
            decoding="async"
            loading="lazy"
            className="block h-full w-full object-cover"
          />
        </picture>
      )}
      {visible ? (
        <button
          type="button"
          onClick={toggleMute}
          aria-label={muted ? "Unmute video" : "Mute video"}
          aria-pressed={!muted}
          className="label-mono absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full border border-ink-line bg-ink/70 px-3 py-1.5 text-ink-fg backdrop-blur-sm transition-colors hover:border-(--brand) hover:bg-ink/85"
        >
          {muted ? (
            <VolumeX className="size-3.5" aria-hidden />
          ) : (
            <Volume2 className="size-3.5" aria-hidden />
          )}
          <span>{muted ? "Unmute" : "Mute"}</span>
        </button>
      ) : null}
    </div>
  );
}

/*
 * The SaaS catalogue. To add a product:
 *   1. Create its page at src/routes/saas.<slug>.tsx (see saas.healvo.tsx).
 *   2. Add one entry below. The /saas index lists every entry automatically,
 *      the first one as the featured card and the rest in a grid.
 * Only state facts the product's own site publishes: no invented customers,
 * numbers or testimonials.
 */

// Every /saas/<slug> route in the generated route tree, so `to` can't point at a missing page.
export type SaasPath = Extract<keyof FileRoutesByTo, `/saas/${string}`>;

export type SaasProduct = {
  slug: string;
  /** Internal detail page, if the product has one. Optional — products without a detail page
   *  show only external CTAs on the catalogue card. */
  to?: SaasPath;
  name: string;
  category: string;
  tagline: string;
  summary: string;
  facts: readonly string[];
  /** One line on how it is sold, exactly as the product's site lists it. */
  priceNote: string;
  externalUrl: string;
  /** Optional sign-up / free-trial URL; rendered as the secondary CTA on the featured card. */
  trialUrl?: string;
  /** A living, illustrative interface shown in a browser frame. Must use fictional data. */
  Preview: ComponentType;
  /**
   * Optional alternate preview used only for the large featured card on /saas.
   * Falls back to `Preview` when not provided. Used for real product footage
   * (e.g. a product walkthrough video) that only reads well at hero size.
   */
  FeaturedPreview?: ComponentType;
  /** Caption shown under the featured preview. Defaults to the illustrative-interface line. */
  featuredPreviewCaption?: string;
  /** The product's name in its own brand font and colours, shown in place of `name` on cards. */
  Wordmark?: ComponentType<{ tone?: "light" | "dark" }>;
};

export const saasProducts: readonly SaasProduct[] = [
  {
    slug: "healvo",
    name: "Healvo",
    category: "Dental clinic software",
    tagline: "Every tooth. Every visit. Every rupee.",
    summary:
      "Dental clinic management software, made in India. It covers a clinic from the first appointment to the final payment.",
    facts: ["Online booking", "Dental chart", "Reception and queue", "Billing", "Healvo AI"],
    priceNote: "From ₹998/month · 30-day free trial",
    externalUrl: HEALVO_URL,
    trialUrl: HEALVO_TRIAL_URL,
    Preview: RecordView,
    FeaturedPreview: HealvoIntroVideo,
    featuredPreviewCaption: "Product walkthrough · Healvo",
    Wordmark: HealvoWordmark,
  },
];
