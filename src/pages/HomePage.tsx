import AboutTextSplit from '@/components/sections/about/AboutTextSplit';
import ContactCta from '@/components/sections/contact/ContactCta';
import FaqTwoColumn from '@/components/sections/faq/FaqTwoColumn';
import FeaturesImageBento from '@/components/sections/features/FeaturesImageBento';
import FeaturesMediaCards from '@/components/sections/features/FeaturesMediaCards';
import HeroSplitMediaGrid from '@/components/sections/hero/HeroSplitMediaGrid';
import PricingSimpleCards from '@/components/sections/pricing/PricingSimpleCards';
import TestimonialQuoteCards from '@/components/sections/testimonial/TestimonialQuoteCards';
import SectionErrorBoundary from "@/components/ui/SectionErrorBoundary";

export default function HomePage() {
  return (
    <>
  <div id="hero" data-section="hero">
    <SectionErrorBoundary name="hero">
          <HeroSplitMediaGrid
      tag="Expert Virtual Assistant"
      title="Your Administrative Partner in Excellence"
      description="Seamless administrative support, marketing, bookkeeping, and bespoke wedding coordination. Let me manage the details so you can focus on the big picture."
      primaryButton={{
        text: "Get Started",
        href: "#contact",
      }}
      secondaryButton={{
        text: "Follow on Instagram",
        href: "https://instagram.com/a.n.a_virtual_assistant_",
      }}
      items={[
        {
          imageSrc: "http://img.b2bpic.net/free-photo/young-attractive-emotional-girl-business-style-clothes-sitting-desk-laptop-phone-office-auditorium_78826-2412.jpg",
        },
        {
          imageSrc: "http://img.b2bpic.net/free-photo/results-group-finance-account-success-analyst_1418-34.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="about" data-section="about">
    <SectionErrorBoundary name="about">
          <AboutTextSplit
      title="About ANA Virtual Assistant"
      descriptions={[
        "I specialize in all things administrative. From data entry and invoicing to website building and social media management, I provide end-to-end support that lets you reclaim your time and focus on business growth.",
        "Beyond general admin, I have a deep passion for wedding coordination. Whether it's venue sourcing, vendor management, or itinerary preparation, I approach every project with meticulous attention to detail to ensure seamless execution.",
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="features" data-section="features">
    <SectionErrorBoundary name="features">
          <FeaturesMediaCards
      tag="My Core Services"
      title="Administrative Solutions Tailored to You"
      description="Comprehensive support to help your operations run smoothly every single day."
      items={[
        {
          title: "Marketing & Content",
          description: "Engaging social media, email campaigns, and event promotion to boost your reach.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-adults-cityscape-use-technology-daily-generated-by-ai_188544-37164.jpg",
        },
        {
          title: "Finance Management",
          description: "Precise bookkeeping, invoicing, payment management, and tax preparation support.",
          imageSrc: "http://img.b2bpic.net/free-photo/businesswoman-flipping-through-documents_482257-124507.jpg",
        },
        {
          title: "Operational Admin",
          description: "From calendar organization to minute taking and project coordination, I handle the heavy lifting.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-elegant-luxurious-wedding-stationery-planner-resources_23-2150166892.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="product" data-section="product">
    <SectionErrorBoundary name="product">
          <FeaturesImageBento
      tag="Specialized Wedding Services"
      title="Your Dedicated Wedding Planner"
      description="From 'I do' to the final dance, I manage the complexities of your special day with grace and precision."
      items={[
        {
          title: "Venue Sourcing",
          description: "Finding the perfect backdrop.",
          imageSrc: "http://img.b2bpic.net/free-photo/wedding-decor-flowers-floral-design-banquet-ceremony_78826-2195.jpg",
        },
        {
          title: "Guest Management",
          description: "Tracking RSVPs and details.",
          imageSrc: "http://img.b2bpic.net/free-photo/view-elegant-luxurious-wedding-stationery-planner-resources_23-2150166931.jpg",
        },
        {
          title: "Budget Management",
          description: "Staying within your scope.",
          imageSrc: "http://img.b2bpic.net/free-photo/luxury-wedding-ceremony-near-pool-sea_624325-3217.jpg",
        },
        {
          title: "Vendor Liaison",
          description: "Managing all third parties.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-giving-engagement-ring-her-girlfriend_23-2147891245.jpg",
        },
        {
          title: "Program Planning",
          description: "Creating seamless itineraries.",
          imageSrc: "http://img.b2bpic.net/free-photo/high-angle-wedding-table-number-glasses_23-2149446375.jpg",
        },
        {
          title: "AV Support",
          description: "Seamless technical execution.",
          imageSrc: "http://img.b2bpic.net/free-photo/man-control-sound-mixer-console-panel-board_1150-10482.jpg",
        },
        {
          title: "On-Day Coordination",
          description: "Ensuring the vision happens.",
          imageSrc: "http://img.b2bpic.net/free-photo/closeup-pink-roses-put-candleholder_8353-777.jpg",
        },
      ]}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>

  <div id="testimonial" data-section="testimonial">
    <SectionErrorBoundary name="testimonial">
          <TestimonialQuoteCards
      tag="Client Success"
      title="What My Clients Say"
      description="Trusted by businesses and couples to deliver excellence every time."
      testimonials={[
        {
          name: "Sarah J.",
          role: "CEO, GrowthCo",
          quote: "ANA changed the way I work. The organization and marketing support have been invaluable.",
          imageSrc: "http://img.b2bpic.net/free-photo/close-up-portrait-stylish-pretty-young-woman-look-professional-cross-hands-chest-smiling-confident-camera-wear-glasses-standing-near-reception-office-hall-discuss-business_197531-22165.jpg",
        },
        {
          name: "Michael D.",
          role: "Wedding Client",
          quote: "We couldn't have managed our wedding without the dedicated support provided by ANA.",
          imageSrc: "http://img.b2bpic.net/free-photo/black-businessman-happy-expression_1194-2547.jpg",
        },
        {
          name: "Elena P.",
          role: "Entrepreneur",
          quote: "Invoicing and bookkeeping are now effortless. A must-have for any busy business owner.",
          imageSrc: "http://img.b2bpic.net/free-photo/smiling-camera-with-crossed-arms-happy-confident-satisfied-expression-lateral-view_1194-632052.jpg",
        },
        {
          name: "David R.",
          role: "Event Manager",
          quote: "Exceptional coordination for our events. Professionalism at every stage.",
          imageSrc: "http://img.b2bpic.net/free-photo/beautiful-woman-holding-book-close-up_23-2148396302.jpg",
        },
        {
          name: "Lisa M.",
          role: "Startup Founder",
          quote: "Reliable, organized, and truly passionate about supporting her clients. Highly recommend.",
          imageSrc: "http://img.b2bpic.net/free-photo/young-female-blazer-beauty-blonde_1139-773.jpg",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="pricing" data-section="pricing">
    <SectionErrorBoundary name="pricing">
          <PricingSimpleCards
      tag="Flexible Packages"
      title="Investment Options"
      description="Choose the level of support that fits your current operational needs."
      plans={[
        {
          tag: "Essentials",
          price: "$400/mo",
          description: "Base admin and scheduling.",
          features: [
            "Email management",
            "Calendar support",
            "Basic bookkeeping",
          ],
        },
        {
          tag: "Professional",
          price: "$800/mo",
          description: "Full-scale business support.",
          features: [
            "Everything in Essentials",
            "Marketing management",
            "Meeting facilitation",
          ],
        },
        {
          tag: "Premium Wedding",
          price: "$1,500+",
          description: "End-to-end wedding coordination.",
          features: [
            "Venue sourcing",
            "Vendor liaison",
            "Full itinerary management",
          ],
        },
      ]}
      textAnimation="fade-blur"
    />
    </SectionErrorBoundary>
  </div>

  <div id="faq" data-section="faq">
    <SectionErrorBoundary name="faq">
          <FaqTwoColumn
      tag="Common Questions"
      title="How I Can Help You"
      description="Answers to the most frequently asked questions about my services."
      items={[
        {
          question: "What areas do you specialize in?",
          answer: "I specialize in administration, marketing, finance, and end-to-end wedding coordination.",
        },
        {
          question: "Can you handle remote work?",
          answer: "Absolutely! I am fully equipped to handle all virtual meeting facilitation and remote tasks.",
        },
        {
          question: "How do we get started?",
          answer: "Simply reach out via the contact form or follow me on Instagram to initiate a conversation.",
        },
        {
          question: "Do you offer wedding day support?",
          answer: "Yes, I specialize in full-day wedding coordination, including vendor liaison and itinerary management.",
        },
      ]}
      textAnimation="slide-up"
    />
    </SectionErrorBoundary>
  </div>

  <div id="contact" data-section="contact">
    <SectionErrorBoundary name="contact">
          <ContactCta
      tag="Let's Connect"
      text="Ready to streamline your business or plan the perfect wedding? Reach out today."
      primaryButton={{
        text: "Email Me",
        href: "mailto:ana@ana-virtualassistant.com",
      }}
      secondaryButton={{
        text: "Follow Instagram",
        href: "https://instagram.com/a.n.a_virtual_assistant_",
      }}
      textAnimation="fade"
    />
    </SectionErrorBoundary>
  </div>
    </>
  );
}
