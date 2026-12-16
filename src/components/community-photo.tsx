import Image from "next/image";
import conversation from "@/assets/photography/brothers-in-conversation.webp";
import walking from "@/assets/photography/brothers-walking-together.webp";
import reading from "@/assets/photography/brother-reading.webp";
import adoration from "@/assets/photography/brother-in-adoration.webp";

const photographs = {
  conversation: { src: conversation, alt: "Brothers speaking together outside a doorway." },
  walking: { src: walking, alt: "Four brothers walking outdoors." },
  reading: { src: reading, alt: "A brother reading while seated on a bench." },
  adoration: { src: adoration, alt: "A brother facing the Blessed Sacrament in a chapel." },
};

export function CommunityPhoto({
  subject,
  eager = false,
  sizes = "(max-width: 736px) 90vw, (max-width: 1280px) 42vw, 560px",
}: {
  subject: keyof typeof photographs;
  eager?: boolean;
  sizes?: string;
}) {
  const photograph = photographs[subject];
  return (
    <figure className="community-photo">
      <Image
        src={photograph.src}
        alt={photograph.alt}
        sizes={sizes}
        loading={eager ? "eager" : "lazy"}
        fetchPriority={eager ? "high" : undefined}
      />
      <figcaption>Life in the wider Community of Saint John.</figcaption>
    </figure>
  );
}
