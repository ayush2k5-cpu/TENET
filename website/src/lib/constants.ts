// ==========================================
// TENET - Constants & Configuration
// ==========================================

// WhatsApp Configuration
// Replace with your actual WhatsApp Business number
export const WHATSAPP_NUMBER = "916360264875"; // Format: country code + number, no + or spaces
export const WHATSAPP_MESSAGE = encodeURIComponent(
    "Hi TENET! I'm interested in getting a website for my business. Can we discuss?"
);
export const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${WHATSAPP_MESSAGE}`;

// Navigation Links
export const NAV_LINKS = [
    { label: "Home", href: "#hero" },
    { label: "Services", href: "#explore" },
    { label: "Portfolio", href: "#portfolio" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" },
];

// Hero Section
export const HERO_CONTENT = {
    headline: "Modernity Built on Bedrock",
    subheadline:
        "2026 ! and you still aren't online?     Even the pigeons have retired.",
    ctaText: "Connect on WhatsApp",
};

// Problems Section
export const PROBLEMS = [
    {
        emoji: "💸",
        title: "Overpriced",
        description:
            "Traditional agencies charge lakhs for basic websites. Small businesses deserve better pricing.",
    },
    {
        emoji: "📱",
        title: "Outdated Designs",
        description:
            "Most local business sites look like they're from 2010. Yours should feel modern and fresh.",
    },
    {
        emoji: "📵",
        title: "No Mobile Focus",
        description:
            "Over 80% of your customers browse on phones. Yet most sites aren't mobile-optimized.",
    },
    {
        emoji: "📉",
        title: "No Local Reach",
        description:
            "Generic websites don't connect with your community. Local presence matters.",
    },
];

// Services/Explore Section
export const SERVICES = [
    {
        icon: "layout",
        title: "A Web Presence",
        description:
            "Complete website with customised design and development. Everything you need to get started.",
    },
    {
        icon: "smartphone",
        title: "100% Mobile Responsive",
        description:
            "Looks perfect on phones, tablets, and desktops. Your customers get a great experience everywhere.",
    },
    {
        icon: "message-circle",
        title: "Chat Integration",
        description:
            "Click-to-chat buttons that connect customers directly to your WhatsApp , Instagram or Discord. Never miss a lead.",
    },
    {
        icon: "rocket",
        title: "Fast Delivery",
        description:
            "Ready in few weeks, not months. We work efficiently so you can start growing faster.",
    },
];

// How It Works Steps
export const PROCESS_STEPS = [
    {
        number: 1,
        title: "Connect with us",
        description: "Message us with your business details and requirements.",
        icon: "message-circle",
    },
    {
        number: 2,
        title: "Choose Template",
        description: "Pick from our collection of modern, industry-specific designs or get a custom design.",
        icon: "layout",
    },
    {
        number: 3,
        title: "Send Content",
        description: "Share your photos, text, and branding. We handle the rest.",
        icon: "upload",
    },
    {
        number: 4,
        title: "Launch",
        description: "You go live and congratulations you belong to the elite.",
        icon: "rocket",
    },
];

// Testimonials
export const TESTIMONIALS = [
    {
        quote:
            "TENET transformed our salon's online presence. We've seen a 40% increase in bookings since the new website launched!",
        author: "Priya Sharma",
        business: "Glow Beauty Salon",
        rating: 5,
    },
    {
        quote:
            "Finally, a team that understands small business needs. Professional work at honest prices. Highly recommend!",
        author: "Rajesh Kumar",
        business: "Kumar's Fitness Gym",
        rating: 5,
    },
    {
        quote:
            "Our hotel's bookings doubled after the website redesign. The WhatsApp integration is a game-changer.",
        author: "Amit Patil",
        business: "Hotel Sunrise",
        rating: 5,
    },
    {
        quote:
            "Quick turnaround, beautiful design, and they actually listen to feedback. Best decision for my clinic.",
        author: "Dr. Meena Kulkarni",
        business: "Kulkarni Dental Clinic",
        rating: 5,
    },
];

// Portfolio Projects
export const PORTFOLIO_PROJECTS = [
    {
        id: 1,
        title: "PowerFit Gym",
        category: "Fitness",
        image: "/mockups/gym.jpg",
    },
    {
        id: 2,
        title: "Glow Beauty Salon",
        category: "Beauty & Wellness",
        image: "/mockups/salon.jpg",
    },
    {
        id: 3,
        title: "Smile Dental Clinic",
        category: "Healthcare",
        image: "/mockups/clinic.jpg",
    },
    {
        id: 4,
        title: "Spice Garden Restaurant",
        category: "Food & Dining",
        image: "/mockups/restaurant.jpg",
    },
    {
        id: 5,
        title: "Hotel Sunrise",
        category: "Hospitality",
        image: "/mockups/hotel.jpg",
    },
];

// About Section
export const ABOUT_CONTENT = {
    headline: "Elevating the neighborhood, one pixel at a time.",
    story: `We're a team of passionate freelancers who believe every story is just one step away from being the next big thing. With Tenet no venture is bound by the size of the town, city or country it belongs to.

We're here to bridge the gap between ambition and visibility. In a world where first impressions happen online, we make sure your business makes the right one.

Frustrated by agencies charging lakhs for basic services, we decided to do something about it. We combine fresh design thinking with technical skills to deliver modern proven revamp for your business.

Our mission is simple:"Your business has the legacy; we simply provide the platform to scale it. We focus on tier-2 and tier-3 cities because we believe a local legend shouldn't be held back by a lack of digital presence. No hidden fees or unnecessary jargon—just purposeful solutions built to turn neighborhood gems into national icons."`,
    badges: [
        { icon: "shield-check", text: "100% Satisfaction Guarantee" },
        { icon: "map-pin", text: "Local Support" },
        { icon: "zap", text: "Fast Response Times" },
    ],
};

// FAQ Items
export const FAQ_ITEMS = [
    {
        question: "How much does a website cost?",
        answer:
            "Our pricing is transparent and affordable. A typical 4-5 page website starts at ₹8,000-15,000, depending on features and complexity. Contact us for a custom quote.",
    },
    {
        question: "How long does it take to build a website?",
        answer:
            "Most websites are completed in 2-3 weeks from the time we receive all your content (photos, text, branding). Rush delivery is available if needed.",
    },
    {
        question: "Do I need to provide content?",
        answer:
            "Yes, you'll need to provide photos of your business, service descriptions, and contact information. We'll guide you on exactly what's needed.",
    },
    {
        question: "Will my website work on mobile phones?",
        answer:
            "Absolutely! All our websites are 100% mobile responsive. They look and work great on phones, tablets, and desktop computers.",
    },
    {
        question: "What about website hosting?",
        answer:
            "We can help you set up affordable hosting (typically ₹2,000-4,000/year) or deploy on free platforms like Vercel. We'll recommend the best option for your needs.",
    },
    {
        question: "Can I update the website myself?",
        answer:
            "Yes! We can set up a simple content management system that lets you update text, images, and basic content without any coding knowledge.",
    },
    {
        question: "Do you offer maintenance and support?",
        answer:
            "We offer affordable maintenance packages for ongoing updates, security, and support. First month of support is included free with every project.",
    },
    {
        question: "What if I'm not satisfied with the design?",
        answer:
            "We include 2 rounds of revisions in every project. If you're still not happy, we'll work with you until you are – that's our satisfaction guarantee.",
    },
];

// Final CTA Section
export const FINAL_CTA = {
    headline: "Ready to Grow Your Business Online?",
    subheadline:
        "Get a modern, mobile-friendly website in 2-3 weeks. Connect with us today.",
    ctaText: "Connect on WhatsApp",
    footer: "© 2026 TENET. Built with care in Bijapur.",
};
