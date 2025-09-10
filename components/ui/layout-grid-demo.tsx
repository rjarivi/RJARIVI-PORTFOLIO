"use client";
import React, { useState, useRef, useEffect } from "react";
import { LayoutGrid } from "@/components/ui/layout-grid";

export default function LayoutGridDemo() {
  return (
    <div className="h-screen py-20 w-full">
      <LayoutGrid cards={cards} />
    </div>
  );
}

const EcommerceCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        E-commerce Design
      </p>
      <p className="font-normal text-base text-white">Product Thumbnails & Branding</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Professional product photography and design for e-commerce platforms including Amazon, Flipkart, and other marketplaces. Creating compelling visual content that drives sales.
      </p>
    </div>
  );
};

const AdvertisingCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Advertising Campaigns
      </p>
      <p className="font-normal text-base text-white">High-Impact Marketing</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Creative advertising campaigns featuring bold typography and compelling visuals. From social media ads to large-scale marketing materials.
      </p>
    </div>
  );
};

const SocialMediaCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Social Media Graphics
      </p>
      <p className="font-normal text-base text-white">Platform-Optimized Content</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Engaging social media posts and stories designed for various platforms with dynamic layouts and mobile-optimized design elements.
      </p>
    </div>
  );
};

const DigitalArtCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Digital Artwork
      </p>
      <p className="font-normal text-base text-white">Creative Expression</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Diverse range of digital artwork from abstract pieces to realistic portraits. Exploring themes of emotion, culture, and contemporary life.
      </p>
    </div>
  );
};

const VideoEditingCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Video Editing
      </p>
      <p className="font-normal text-base text-white">Motion Graphics & Multimedia</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Professional video editing, motion graphics, and multimedia content creation for various platforms and marketing campaigns.
      </p>
    </div>
  );
};

const CollaborationCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        Brand Collaborations
      </p>
      <p className="font-normal text-base text-white">Partnership Projects</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Special collaboration projects with brands featuring unique design elements and creative brand integration across multiple platforms.
      </p>
    </div>
  );
};

const ThreeDCard = () => {
  return (
    <div>
      <p className="font-bold md:text-4xl text-xl text-white">
        3D Tutorial Explorations
      </p>
      <p className="font-normal text-base text-white">3D Art & Motion Graphics</p>
      <p className="font-normal text-base my-4 max-w-lg text-neutral-200">
        Experimental 3D artwork and motion graphics exploring various techniques, styles, and creative concepts in digital 3D space.
      </p>
    </div>
  );
};

const cards = [
  // E-commerce Design (14 items)
  {
    id: 1,
    content: <EcommerceCard />,
    className: "md:col-span-2",
    thumbnail: "/Works/Ecomm/A+ BannersArtboard 1 copy.jpg",
  },
  {
    id: 2,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Branding-Shubman-New-Headphones.jpg",
  },
  {
    id: 3,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Collage-7-Collage-WHT.jpg",
  },
  {
    id: 4,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Flobuds-335-2-Dual-Mics-BLK.jpg",
  },
  {
    id: 5,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Hypebuds-Offline-PDF-ThumbnailsThumbnail Grey 5.jpg",
  },
  {
    id: 6,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Offline-Headerimage-RecoveredFirst Slide.jpg",
  },
  {
    id: 7,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/P380-AZ-Thumbnails-WHT-Digital battery Display.jpg",
  },
  {
    id: 8,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom Thumbnails (revamp) BLKPlaytime.jpg",
  },
  {
    id: 9,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom Thumbnails (revamp) WHTGame Mode.jpg",
  },
  {
    id: 10,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)13mm.jpg",
  },
  {
    id: 11,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom-115-Thumbnails(Revamp)Playtime.jpg",
  },
  {
    id: 12,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom-860-New-ThumbnailsApp Support.jpg",
  },
  {
    id: 13,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Phantom-860-New-ThumbnailsBullet-Charge.jpg",
  },
  {
    id: 14,
    content: <EcommerceCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ecomm/Wings-Hypebuds225-Thumbnails6.jpg",
  },
  
  // Advertising Campaigns (9 items)
  {
    id: 15,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/F100-G-ADS-V5-(1200X1200).jpg",
  },
  {
    id: 16,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/F300-G-ADS-V2-(800X1000).jpg",
  },
  {
    id: 17,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V1_2.jpg",
  },
  {
    id: 18,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Flobuds-200IG-POST[1080x1080]-V3.jpg",
  },
  {
    id: 19,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Freedom-Sale-V1-(1200X628).jpg",
  },
  {
    id: 20,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Freedom-Sale-V1-(1200X1200).jpg",
  },
  {
    id: 21,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X628) copy.jpg",
  },
  {
    id: 22,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X628).jpg",
  },
  {
    id: 23,
    content: <AdvertisingCard />,
    className: "col-span-1",
    thumbnail: "/Works/Ad Creatives/Freedom-Sale-V3-(1200X1200).jpg",
  },
  
  // Social Media Graphics (45 items - showing first 20)
  {
    id: 24,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/340-Social-Media-S3IG-Post[1080x1080].jpg",
  },
  {
    id: 25,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/340-Social-Media-S3IG-Story[1080x1920].jpg",
  },
  {
    id: 26,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/AltFortnite.png",
  },
  {
    id: 27,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Announcement Poster.jpg",
  },
  {
    id: 28,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Asbstract live features.png",
  },
  {
    id: 29,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/bb.png",
  },
  {
    id: 30,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Beamstreamsfaffa-vid.jpg",
  },
  {
    id: 31,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Beamstream-vid2smallercae.jpg",
  },
  {
    id: 32,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Bubble twitter post.jpg",
  },
  {
    id: 33,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Caught Red Handed Laptop-V2-Titlecase.jpg",
  },
  {
    id: 34,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Codm Pubgm.jpg",
  },
  {
    id: 35,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/f7ashp0int 77bit2.png",
  },
  {
    id: 36,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/f7ashp0int11days.png",
  },
  {
    id: 37,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/f7ashp0int-logdhhds.png",
  },
  {
    id: 38,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/f7ashp0int-logo-icon mark.png",
  },
  {
    id: 39,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Facebook post - 1.png",
  },
  {
    id: 40,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Farlight2.png",
  },
  {
    id: 41,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Final-image-secret.png",
  },
  {
    id: 42,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/Green With Envy-V1.jpg",
  },
  {
    id: 43,
    content: <SocialMediaCard />,
    className: "col-span-1",
    thumbnail: "/Works/Social/HowMuchMoneyMrBeastMakes-2.jpg",
  },
  
  // Digital Artwork (25 items - showing first 15)
  {
    id: 44,
    content: <DigitalArtCard />,
    className: "md:col-span-2",
    thumbnail: "/Works/Random Artworks/abstarct.jpg",
  },
  {
    id: 45,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Calm.png",
  },
  {
    id: 46,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Comic rajini.png",
  },
  {
    id: 47,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Dark love.png",
  },
  {
    id: 48,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/FinalPepeMarried.png",
  },
  {
    id: 49,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Halloween Gift.png",
  },
  {
    id: 50,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/HBDVADIVEL.jpg",
  },
  {
    id: 51,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Jessica jones copy.jpg",
  },
  {
    id: 52,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/kirukkals.jpg",
  },
  {
    id: 53,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Loner2.jpg",
  },
  {
    id: 54,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/Nanno-Random.gif",
  },
  {
    id: 55,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/pepeboned.png",
  },
  {
    id: 56,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/random guardian neon.jpg",
  },
  {
    id: 57,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/rise.png",
  },
  {
    id: 58,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Random Artworks/sdad.png",
  },
  
  // Video Editing (4 items) - YouTube Videos
  {
    id: 59,
    content: <VideoEditingCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/AXgkRzZUd80/maxresdefault.jpg",
  },
  {
    id: 60,
    content: <VideoEditingCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/NPIyIRsoawQ/maxresdefault.jpg",
  },
  {
    id: 61,
    content: <VideoEditingCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/72t68D7JpbY/maxresdefault.jpg",
  },
  {
    id: 62,
    content: <VideoEditingCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/PQcLMxq3_tw/maxresdefault.jpg",
  },
  
  // 3D Explorations (7 items) - YouTube Videos
  {
    id: 68,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/192_JKK5PqM/maxresdefault.jpg",
  },
  {
    id: 69,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/Hl9_--dvr6Q/maxresdefault.jpg",
  },
  {
    id: 70,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/bKg9h-1DlZg/maxresdefault.jpg",
  },
  {
    id: 71,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/T3u1hnB6GUM/maxresdefault.jpg",
  },
  {
    id: 72,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/vGbCnmF3YGI/maxresdefault.jpg",
  },
  {
    id: 73,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/UZ2FBj0NL9E/maxresdefault.jpg",
  },
  {
    id: 74,
    content: <ThreeDCard />,
    className: "col-span-1",
    thumbnail: "https://img.youtube.com/vi/CAOoqXyyZ-g/maxresdefault.jpg",
  },
  
  // Main folder works (25 items - showing first 15)
  {
    id: 83,
    content: <CollaborationCard />,
    className: "col-span-1",
    thumbnail: "/Works/WIngsxGodlike-Collab.png",
  },
  {
    id: 84,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/1Flash.png",
  },
  {
    id: 85,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/2.0nasdtrefrsj copy.png",
  },
  {
    id: 86,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/3f236967914599.5b4ae745e8990.jpg",
  },
  {
    id: 87,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/14.jpg",
  },
  {
    id: 88,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/25273599647_8006063270_o.jpg",
  },
  {
    id: 89,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/abs greesn.jpg",
  },
  {
    id: 90,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Artboard 1 copy.png",
  },
  {
    id: 91,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Banner_Mockup copy.jpg",
  },
  {
    id: 92,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Bus_Stop_Citylight_Mockup copy.jpg",
  },
  {
    id: 93,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/CATSAN.png",
  },
  {
    id: 94,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Catstanbullogo.png",
  },
  {
    id: 95,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Free_Pin_Button_Mockup_1 copy.jpg",
  },
  {
    id: 96,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Immutable-MQ.png",
  },
  {
    id: 97,
    content: <DigitalArtCard />,
    className: "col-span-1",
    thumbnail: "/Works/Large_City_Banner_Mockup.jpg",
  },
];
