import Image from "next/image";

/** The engine section's image (16:9). Swap the file here; the chips in app/page.tsx sit on its dark right half. */
const ENGINE_IMAGE = { src: "/images/engine-monitor.jpg", alt: "GMAX website shown on a large display" } as const;

/** The image panel: untinted, and the target the background lead lines flow into (EngineLinesBg). */
export function EngineOverlay() {
  return (
    <div className="eng-overlay">
      <Image src={ENGINE_IMAGE.src} alt={ENGINE_IMAGE.alt} fill quality={90} sizes="(min-width:1024px) 80vw, 100vw" />
    </div>
  );
}
