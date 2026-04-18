"use client";

import { ThemeProvider } from "@/providers/themeProvider/ThemeProvider";
import ReactLenis from "lenis/react";
import ContactCenter from '@/components/sections/contact/ContactCenter';
import FaqSplitText from '@/components/sections/faq/FaqSplitText';
import FeatureCardTwentyFour from '@/components/sections/feature/FeatureCardTwentyFour';
import FooterBaseCard from '@/components/sections/footer/FooterBaseCard';
import HeroBillboardCarousel from '@/components/sections/hero/HeroBillboardCarousel';
import MetricCardOne from '@/components/sections/metrics/MetricCardOne';
import NavbarLayoutFloatingInline from '@/components/navbar/NavbarLayoutFloatingInline';
import ProductCardFour from '@/components/sections/product/ProductCardFour';
import TestimonialCardTen from '@/components/sections/testimonial/TestimonialCardTen';
import { Clock, Users, Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <ThemeProvider
        defaultButtonVariant="elastic-effect"
        defaultTextAnimation="entrance-slide"
        borderRadius="pill"
    >
      <ReactLenis root>
  <div id="nav" data-section="nav">
      <NavbarLayoutFloatingInline
      navItems={[
        {
          name: "Drops",
          id: "hero",
        },
        {
          name: "Products",
          id: "products",
        },
        {
          name: "Reviews",
          id: "testimonials",
        },
        {
          name: "Contact",
          id: "contact",
        },
      ]}
      brandName="MVDF"
    />
  </div>

  <div id="hero" data-section="hero">
      <HeroBillboardCarousel
      background={{
        variant: "sparkles-gradient",
      }}
      title="MVDF // LIMITED SERIES"
      description="Exclusive streetwear drops designed for the streets. Heavyweight hoodies, baggy cuts, and uncompromising style."
      tag="SEASON 01 // LIVE"
      buttons={[
        {
          text: "Shop Now",
          href: "#products",
        },
        {
          text: "Buy Now",
          href: "#products",
        },
      ]}
      mediaItems={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-fit-man-jumping-outdoors_23-2150189454.jpg",
          imageAlt: "Streetwear model in hoodie",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/flat-lay-fabric-texture_23-2148882846.jpg",
          imageAlt: "Clothing detail",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/adorable-stylish-lady-with-long-wavy-hair-wearing-fur-coat-posing-outdoor-photoshoot_291650-700.jpg",
          imageAlt: "Urban model shot",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-man-front-graffiti-wall_23-2147827459.jpg",
          imageAlt: "Minimalist streetwear",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/two-hairstyle-joy-white-wall_1157-2781.jpg",
          imageAlt: "Streetwear marketing",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/concentrated-man-using-laptop-computer-home-indoors_171337-16981.jpg",
          imageAlt: "Tactical pants",
        },
      ]}
    />
  </div>

  <div id="features" data-section="features">
      <FeatureCardTwentyFour
      animationType="slide-up"
      textboxLayout="split"
      useInvertedBackground={true}
      features={[
        {
          id: "f1",
          title: "Heavyweight Cotton",
          author: "MVDF Team",
          description: "400gsm premium heavyweight cotton for ultimate durability and feel.",
          tags: [
            "Premium",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/medium-shot-woman-wearing-black-hoodie_23-2149359800.jpg",
        },
        {
          id: "f2",
          title: "Oversized Fit",
          author: "Design Lab",
          description: "Signature baggy, relaxed cuts crafted for the modern streetwear aesthetic.",
          tags: [
            "Design",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-woman-s-jeans-with-holi-color-powder_23-2148129184.jpg",
        },
        {
          id: "f3",
          title: "Limited Editions",
          author: "Drops",
          description: "Small batch production ensures your fit stays rare and exclusive.",
          tags: [
            "Rare",
          ],
          imageSrc: "http://img.b2bpic.net/free-photo/woman-with-flying-hair_158595-2845.jpg",
        },
      ]}
      title="THE MVDF STANDARD"
      description="We prioritize quality fabrics, oversized silhouettes, and limited production runs."
    />
  </div>

  <div id="products" data-section="products">
      <ProductCardFour
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={false}
      products={[
        {
          id: "p1",
          name: "Core Heavyweight Hoodie",
          price: "$120",
          variant: "Black",
          imageSrc: "http://img.b2bpic.net/free-photo/portrait-young-adult-wearing-hoodie-mockup_23-2149296256.jpg",
        },
        {
          id: "p2",
          name: "Technical Baggy Cargo",
          price: "$150",
          variant: "Black",
          imageSrc: "http://img.b2bpic.net/free-photo/eggs-feathers-bowl-near-plant-twigs_23-2148073873.jpg",
        },
        {
          id: "p3",
          name: "Heavy Cotton Crewneck",
          price: "$95",
          variant: "Grey",
          imageSrc: "http://img.b2bpic.net/free-photo/top-view-blue-smoothie-apron_23-2148226147.jpg",
        },
        {
          id: "p4",
          name: "Oversized Graphic Tee",
          price: "$55",
          variant: "White",
          imageSrc: "http://img.b2bpic.net/free-photo/front-view-woman-jumpsuit-standing_23-2148263508.jpg",
        },
        {
          id: "p5",
          name: "Utility Tactical Trouser",
          price: "$160",
          variant: "Olive",
          imageSrc: "http://img.b2bpic.net/free-photo/long-distance-relationship-couple-meeting_23-2149324592.jpg",
        },
        {
          id: "p6",
          name: "Limited Edition Logo Hood",
          price: "$135",
          variant: "Red",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-white-hoodie-blue-jeans-posing-against-neon-background_89887-1136.jpg",
        },
      ]}
      title="NEW SEASON DROPS"
      description="Secure yours before they're gone."
    />
  </div>

  <div id="metrics" data-section="metrics">
      <MetricCardOne
      animationType="slide-up"
      textboxLayout="split"
      gridVariant="uniform-all-items-equal"
      useInvertedBackground={true}
      metrics={[
        {
          id: "m1",
          value: "85%",
          title: "Sold Out",
          description: "Limited series inventory status.",
          icon: Zap,
        },
        {
          id: "m2",
          value: "5k+",
          title: "MVDF Members",
          description: "Join the growing community.",
          icon: Users,
        },
        {
          id: "m3",
          value: "24h",
          title: "Drop Window",
          description: "Time left to secure exclusive items.",
          icon: Clock,
        },
      ]}
      title="DROP URGENCY"
      description="Stock is moving fast. Once these pieces sell out, they won't be restocked."
    />
  </div>

  <div id="testimonials" data-section="testimonials">
      <TestimonialCardTen
      textboxLayout="split"
      useInvertedBackground={false}
      testimonials={[
        {
          id: "t1",
          title: "Unreal Quality",
          quote: "Best hoodie I've ever owned. Heavy and premium.",
          name: "Alex R.",
          role: "Collector",
          imageSrc: "http://img.b2bpic.net/free-photo/full-shot-woman-wearing-jacket_23-2149028822.jpg",
        },
        {
          id: "t2",
          title: "Baggy Perfect",
          quote: "Finally found pants that actually sit the way I want.",
          name: "Jalen B.",
          role: "Stylist",
          imageSrc: "http://img.b2bpic.net/free-photo/shorthaired-girl-pink-sunglasses-smiling-outdoors-happy-woman-with-brunette-hair-beige-cool-jacket-grey-tshirt-posing-city_197531-29469.jpg",
        },
        {
          id: "t3",
          title: "Rare Drops",
          quote: "Love how rare these pieces feel. Always get compliments.",
          name: "Sam K.",
          role: "Influencer",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-blonde-woman-white-hoodie-blue-jeans-posing-against-neon-background_89887-1125.jpg",
        },
        {
          id: "t4",
          title: "Fast Shipping",
          quote: "Got my drop 2 days early. Quality is top tier.",
          name: "Mike L.",
          role: "Loyal Fan",
          imageSrc: "http://img.b2bpic.net/free-photo/beard-man-wearing-knit-hat-standing-front-graffiti-wall_23-2147827583.jpg",
        },
        {
          id: "t5",
          title: "Will buy again",
          quote: "MVDF is the future of streetwear.",
          name: "Sarah P.",
          role: "Designer",
          imageSrc: "http://img.b2bpic.net/free-photo/narrow-street-tall-buildings_23-2148942944.jpg",
        },
      ]}
      title="THE STREETS SPEAK"
      description="What our community has to say."
    />
  </div>

  <div id="faq" data-section="faq">
      <FaqSplitText
      useInvertedBackground={true}
      faqs={[
        {
          id: "q1",
          title: "What's the shipping policy?",
          content: "We ship globally via tracked priority courier services.",
        },
        {
          id: "q2",
          title: "How does sizing work?",
          content: "Our pieces are naturally oversized. We recommend staying true to size for that baggy streetwear look.",
        },
        {
          id: "q3",
          title: "Are there restocks?",
          content: "Most drops are one-time production. We encourage purchasing during the initial launch window.",
        },
      ]}
      sideTitle="MVDF QUESTIONS"
      sideDescription="Need help with sizes or shipping?"
      faqsAnimation="slide-up"
    />
  </div>

  <div id="contact" data-section="contact">
      <ContactCenter
      useInvertedBackground={false}
      background={{
        variant: "sparkles-gradient",
      }}
      tag="Stay Connected"
      title="GET DROP ALERTS"
      description="Don't miss the next limited release. Sign up for early access."
      inputPlaceholder="Enter your email address"
      buttonText="Subscribe"
    />
  </div>

  <div id="footer" data-section="footer">
      <FooterBaseCard
      logoText="MVDF"
      columns={[
        {
          title: "Shop",
          items: [
            {
              label: "Hoodies",
              href: "#products",
            },
            {
              label: "Sweatshirts",
              href: "#products",
            },
            {
              label: "Bottoms",
              href: "#products",
            },
          ],
        },
        {
          title: "Support",
          items: [
            {
              label: "Sizing Guide",
              href: "#",
            },
            {
              label: "Shipping",
              href: "#",
            },
            {
              label: "FAQ",
              href: "#",
            },
          ],
        },
        {
          title: "Social",
          items: [
            {
              label: "Instagram",
              href: "#",
            },
            {
              label: "TikTok",
              href: "#",
            },
            {
              label: "Twitter",
              href: "#",
            },
          ],
        },
      ]}
    />
  </div>
      </ReactLenis>
    </ThemeProvider>
  );
}
