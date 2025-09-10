"use client";
import { ThreeDMarquee } from "@/components/ui/3d-marquee";

export default function ThreeDMarqueeDemo() {
  const images = [
    "/Works/Ecomm/A+ BannersArtboard 1 copy.jpg",
    "/Works/Ecomm/Branding-Shubman-New-Headphones.jpg",
    "/Works/Ecomm/Collage-7-Collage-WHT.jpg",
    "/Works/Ecomm/Flobuds-335-2-Dual-Mics-BLK.jpg",
    "/Works/Ecomm/Hypebuds-Offline-PDF-ThumbnailsThumbnail Grey 5.jpg",
    "/Works/Ecomm/Offline-Headerimage-RecoveredFirst Slide.jpg",
    "/Works/Ecomm/P380-AZ-Thumbnails-WHT-Digital battery Display.jpg",
    "/Works/Ecomm/Phantom Thumbnails (revamp) BLKPlaytime.jpg",
    "/Works/Ecomm/Phantom Thumbnails (revamp) WHTGame Mode.jpg",
    "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)13mm.jpg",
    "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)Playtime.jpg",
    "/Works/Ecomm/Phantom-860-New-ThumbnailsApp Support.jpg",
    "/Works/Ecomm/Phantom-860-New-ThumbnailsBullet-Charge.jpg",
    "/Works/Ecomm/Wings-Hypebuds225-Thumbnails6.jpg",
    "/Works/Ad Creatives/F100-G-ADS-V5-(1200X1200).jpg",
    "/Works/Ad Creatives/F300-G-ADS-V2-(800X1000).jpg",
    "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V1_2.jpg",
    "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V3.jpg",
    "/Works/Ad Creatives/Freedom-Sale-V1-(1200X1200).jpg",
    "/Works/Ad Creatives/Freedom-Sale-V1-(1200X628).jpg",
    "/Works/Ad Creatives/Freedom-Sale-V3-(1200X1200).jpg",
    "/Works/Ad Creatives/Freedom-Sale-V3-(1200X628).jpg",
    "/Works/Social/340-Social-Media-S3IG-Post[1080x1080].jpg",
    "/Works/Social/340-Social-Media-S3IG-Story[1080x1920].jpg",
    "/Works/Social/Caught Red Handed Laptop-V2-Titlecase.jpg",
    "/Works/Social/Green With Envy-V1.jpg",
    "/Works/Social/I'm in love with the Shape of You.jpg",
    "/Works/Social/Shape of You[1080x1350].jpg",
    "/Works/Social/Tunak TunakArtboard 1.jpg",
    "/WIngsxGodlike-Collab.png",
  ];
  return (
    <div className="mx-auto my-10 max-w-7xl">
      <ThreeDMarquee images={images} />
    </div>
  );
}
