import Image from "next/image";
import { assetPath } from "@/lib/paths";

export function PageHero({ code, label, title, text, image }: { code: string; label: string; title: string; text: string; image?: string }) {
  return (
    <section className={`page-hero ${image ? "with-image" : ""}`}>
      {image && <Image src={assetPath(image)} alt="" fill priority sizes="100vw" />}
      <div className="page-hero-shade" />
      <div className="page-hero-grid" />
      <div className="v2-shell page-hero-content">
        <div className="page-hero-meta"><span>{code}</span><span>{label}</span></div>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  );
}
