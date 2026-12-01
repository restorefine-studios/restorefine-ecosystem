/**
 * Cambridge location page content (/growth-marketing-agency-cambridge).
 *
 * Same shape as the other location pages: the homepage content with the copy
 * overridden, plus the location-only extras. Copy is from "Cambridge Content.md".
 */

import { homeContent } from "@/lib/homepageData";
import type { LocationExtras } from "@/lib/locations/london";

const BASE_URL = "https://www.restorefine.co.uk";
const home = homeContent;

/** Keeps a homepage image by service id, so Cambridge only overrides the copy */
const imageFor = (id: string) => [...home.services.core, ...home.services.more].find((s) => s.id === id)?.image ?? null;

export const cambridgeContent = {
  ...home,
  meta: {
    title: "Growth Marketing Agency Cambridge | RestoRefine",
    description: "RestoRefine is a growth marketing agency in Cambridge helping businesses scale with branding, web design, SEO, paid ads, content & CRM. Get a free proposal.",
    canonical: `${BASE_URL}/growth-marketing-agency-cambridge`,
  },
  hero: {
    heading: "Growth Marketing Agency Cambridge",
    accent: "Growth",
    body: "RestoRefine is a growth marketing agency connecting brand development, content, website design, SEO, paid media, CRM, and performance measurement through a unified strategy. We help Cambridge businesses attract the right customers, convert more opportunities, and build lasting relationships to support sustainable commercial growth.",
    badges: ["rating", "work", "response"],
  },
  services: {
    heading: "Marketing Services We Provide in Cambridge",
    body: "Depending on the business goals, growth stage, and existing gaps, Cambridge businesses may need support with one specific or a combination of services. RestoRefine connects strategy, creative disciplines, digital marketing & performance optimisation to help them strengthen their market presence, generate qualified leads, and improve conversions.",
    core: [
      {
        id: "branding",
        title: "Branding",
        tagline: "Create an identity people recognise & trust.",
        description: "We develop a consistent, recognisable brand identity that strengthens customer recognition, communicates your value clearly, and creates a foundation for effective marketing. From strategic brand positioning and key messaging to visual identity, logo design, and creative direction, we make your business stand out in competitive markets.",
        items: ["Logo Design", "Brand Identity Development", "Brand Strategy"],
        image: imageFor("branding")!,
        href: "/services/brand",
      },
      {
        id: "design",
        title: "Design",
        tagline: "Make your brand experience visually consistent.",
        description: "From social media graphics, digital ad assets, and marketing materials to menus, signage, print collateral, packaging, and merchandise, we create visual assets for both digital and physical touchpoints. Our cohesive designs strengthen brand recall, enhance trust, and communicate your business offerings clearly and professionally to your target audience.",
        items: ["Menu Design", "Print Design", "Signage Design", "Packaging Design", "Social Media Design", "Merchandise Design"],
        image: imageFor("design")!,
        href: "/services/brand",
      },
      {
        id: "content",
        title: "Content",
        tagline: "Move your business forward with content.",
        description: "We plan and produce content for your website, social media, advertising, and campaigns around your target audience and business objectives. From building visibility and customer trust to generating demand and attracting new customers, every piece serves a clear purpose beyond simply keeping your channels active.",
        items: ["Content Strategy", "Photography", "Videography", "Short-Form Video"],
        image: imageFor("content")!,
        href: "/services/content",
      },
      {
        id: "seo",
        title: "SEO",
        tagline: "Get discovered when searched for.",
        description: "We strengthen your online visibility across traditional search engines and emerging AI-driven search platforms through technical SEO, content optimisation, digital authority building, and targeted local search strategies. By connecting search performance directly with conversion tracking and ROI, we help Cambridge businesses turn organic search traffic into high-value customer opportunities.",
        items: ["Local SEO", "AI SEO / AIO", "Generative Engine Optimisation (GEO)"],
        image: imageFor("seo")!,
        href: "/services/performance",
      },
      {
        id: "paid-ads",
        title: "Paid Ads",
        tagline: "Generate demand from the right audience.",
        description: "We design, build, and manage high-ROI paid ad campaigns across Google Ads, Meta Ads (Facebook & Instagram), and relevant social platforms. By pairing precise audience targeting and continuous creative testing with high-converting landing pages, we focus on generating qualified leads, driving customer acquisition, and maximizing your ad spend efficiency.",
        items: ["Google Ads", "Meta Ads"],
        image: imageFor("paid-ads")!,
        href: "/services/performance",
      },
    ],
    more: [
      {
        id: "social",
        title: "Social Media Marketing",
        tagline: "Build your community with scrolling.",
        description: "We develop, create, schedule, and manage platform-tailored social media campaigns that keep your business connected with its ideal audience. From creative content production and community engagement to performance analytics and paid social integration, we align every channel with your brand identity, tone of voice, and commercial targets.",
        image: imageFor("social"),
        href: "/services/content",
      },
      {
        id: "web",
        title: "Web Development",
        tagline: "Turn your website into your growth asset.",
        description: "We build fast, responsive, conversion-focused websites that provide seamless user experiences and convert traffic into leads. From UX/UI design and custom web development to seamless CMS integration, mobile optimisation, speed enhancement, and analytics setup, we deliver digital platforms that support your long-term commercial goals.",
        image: imageFor("web"),
        href: "/services/performance",
      },
      {
        id: "crm",
        title: "CRM",
        tagline: "Automate how you build customer relationships.",
        description: "We help businesses organise customer data, streamline lead management, and automate email follow-ups through connected CRM platforms. From lead scoring, segmentation, and automated drip sequences to customer retention workflows and pipeline tracking, we improve the full journey from initial enquiry to loyal client.",
        image: imageFor("crm"),
        href: "/services/performance",
      },
      {
        id: "nfc",
        title: "NFC Smart Cards",
        tagline: "Introduce yourself digitally.",
        description: "RestoRefine's NFC Smart Cards give business professionals a modern, contactless way to share contact information with a single tap. Share digital business cards, social profiles, portfolio links, booking pages, or custom URLs instantly, making networking seamless, memorable, and environmentally friendly.",
        image: imageFor("nfc"),
        href: "/enquire-now",
      },
    ],
    cta: home.ctas.enquire,
  },
  process: {
    heading: "How Our Marketing Agency Works With Cambridge Businesses",
    lead: "Our approach is as simple as RESTO: a five-step process that takes you from the first conversation through strategy, delivery, and performance tracking, keeping your business goals at the centre of every step.",
    steps: [
      {
        number: "01",
        title: "Reach Out",
        description: "Get in touch to tell us about your business, your goals, and what you need help with. We'll listen, ask the right questions, and understand what success looks like for you.",
      },
      {
        number: "02",
        title: "Evaluate",
        description: "We assess where your brand stands today, how your website and marketing are performing, and where there's room to grow. For Cambridge-focused projects, this can include relevant local search competition, customer demand and the wider market context.",
      },
      {
        number: "03",
        title: "Strategize",
        description: "We build a tailored plan around measurable goals, prioritising the right services, business outcomes and customers. For businesses targeting Cambridge, we consider relevant audience needs and market conditions to shape priorities and next steps.",
      },
      {
        number: "04",
        title: "Transform",
        description: "We bring the plan to life, delivering the agreed work, whether branding, websites, content or marketing, with care, creativity and attention to detail.",
      },
      {
        number: "05",
        title: "Optimize",
        description: "We track results and review performance to understand what's working, identify what can improve, and refine our approach, helping you make more of your marketing investment.",
      },
    ],
    cta: home.ctas.enquire,
  },
  reviewsCta: { label: "Chat on WhatsApp", href: home.ctas.whatsapp.href },
  whyChoose: {
    ...home.whyChoose,
    heading: "Why Choose RestoRefine as Your Marketing Agency in Cambridge",
    body: "Choosing the right marketing partner means finding a team that understands how marketing activity contributes to wider business goals. RestoRefine combines strategic thinking, creative execution, and performance-focused delivery to help Cambridge businesses position strongly in markets & generate meaningful commercial opportunities.",
    items: [
      {
        id: "roi",
        title: "ROI-Focused Marketing",
        description: "We align marketing with commercial goals, focusing on qualified leads, sales opportunities, and customer acquisition. By monitoring campaign performance & looking beyond vanity metrics, we help businesses make informed decisions that support sustainable growth.",
      },
      {
        id: "connected-growth-systems",
        title: "Connected Growth Systems",
        description: "We bring marketing activities together under a shared strategy, ensuring each touchpoint supports a consistent customer journey. This creates stronger alignment between brand communication, audience engagement, and conversion, rather than treating marketing as a collection of disconnected tasks.",
      },
      {
        id: "founder-led",
        title: "Founder-Led Projects",
        description: "The involvement of our founders brings direct strategic oversight and accountability to client projects. With senior input throughout key decisions, businesses benefit from closer collaboration, clearer direction, and a more considered approach to achieving their marketing objectives.",
      },
      {
        id: "response",
        title: "Response Within Minutes",
        description: "We value timely communication and aim to respond to enquiries within minutes, helping businesses get their questions addressed and conversations moving without unnecessary delays.",
      },
      {
        id: "rating",
        title: "5-Star Google Rating",
        description: "Our 5-star Google rating reflects the positive feedback clients have shared about our work, communication, and service. We value every client relationship and remain committed to delivering a positive experience through every project.",
      },
      {
        id: "case-studies",
        title: "Real Client Case Studies",
        description: "We showcase real client projects to demonstrate our approach and marketing execution across different business needs. Each case study highlights the work delivered and, where documented, the outcomes achieved, giving prospective clients a clearer understanding of what working with us is like.",
      },
      {
        id: "reporting",
        title: "Transparent Reporting",
        description: "We provide clear insight into marketing activity, campaign performance, and relevant commercial metrics, helping clients understand what is working and where improvements may be needed. We ensure that the progress is visible and future priorities are aligned with your business goals.",
      },
    ],
    closing: "",
  },
  industries: {
    heading: "Industries We Serve in Cambridge",
    body: "Different industries have different customer expectations, buying journeys and marketing priorities. RestoRefine brings branding, creative services and digital marketing together to help Cambridge businesses communicate their value, reach relevant audiences and turn customer interest into meaningful commercial opportunities.",
    items: [
      {
        title: "Hospitality & Restaurants",
        description: "For Cambridge's restaurants, cafés, bars, and hospitality venues, driving footfall depends on striking visual branding and engaging digital touchpoints. We integrate menu design, eye-catching photography, local SEO, Google Business Profile optimisation, social media marketing, and targeted local ads to fill tables, boost bookings, and build a loyal customer base.",
        image: home.industries.items[0].image,
      },
      {
        title: "Sport & Leisure",
        description: "Sports clubs, fitness studios, and leisure facilities need to acquire new members while retaining active communities. We combine performance branding, high-converting web landing pages, promotional video content, lead-generation ad campaigns, and automated CRM retention sequences to drive memberships, class bookings, and facility usage.",
        image: home.industries.items[1].image,
      },
      {
        title: "Lifestyle Brands",
        description: "For e-commerce and retail lifestyle brands, a compelling story and seamless visual identity drive customer acquisition. We connect brand positioning, product photography, video creation, targeted Meta & Google shopping ads, and web store optimization to scale online sales, boost average order value (AOV), and foster repeat buyers.",
        image: home.industries.items[2].image,
      },
      {
        title: "Professional Services",
        description: "For consultancy, tech, research, and corporate firms in Cambridge, winning clients requires establishing authority, trust, and clear value propositions. We combine strategic B2B positioning, custom web design, targeted LinkedIn & search campaigns, content marketing, and CRM lead nurturing to help high-value service providers generate qualified business enquiries.",
        image: home.industries.items[3].image,
      },
    ],
  },
  businesses: {
    heading: "Businesses We Work With in Cambridge",
    body: "Every business has different marketing requirements depending on its stage of development, existing capabilities, and growth priorities. RestoRefine adapts its support to your current marketing setup, whether you're building your market presence, expanding customer acquisition, or improving an established operation.",
    items: [
      {
        title: "New Businesses",
        description: "Launching a new business requires more than just entering the market. We help new businesses establish clear positioning, develop a unique brand identity, build a professional website & create initial content. By aligning these elements with launch marketing, we help create a consistent market presence & a hub for attracting customers.",
      },
      {
        title: "Growing Businesses",
        description: "Businesses with an established customer base often need to reach new audiences, generate more qualified leads & expand their marketing capacity. We help strengthen digital visibility, coordinate acquisition channels and improve conversion journeys, providing additional specialist support to sustain growth beyond existing demand.",
      },
      {
        title: "Established Businesses",
        description: "Established businesses may need to refine their positioning, improve existing marketing activity or explore new growth opportunities. We support repositioning, website improvements, new campaigns and stronger marketing systems, coordinating with existing teams to align marketing performance with evolving business objectives.",
      },
    ],
  },
  resources: {
    ...home.resources,
    heading: "Growth And Marketing Resources",
    body: "Explore our latest insights, portfolios, and perspectives on branding, marketing, and business growth to help you make more informed decisions.",
  },
  faqs: {
    heading: "FAQ",
    items: [
      {
        question: "How Much Does a Marketing Agency in Cambridge Cost?",
        answer: [
          "The cost of hiring a marketing agency depends on the services required, project scope, campaign complexity, and level of ongoing support. One-off projects, such as branding or website development, are generally priced differently from ongoing marketing management. Paid advertising budgets may also be separate from agency fees. The best approach is to define your priorities and expected deliverables before comparing proposals.",
        ],
      },
      {
        question: "How Is a Growth Marketing Agency Different From a Digital Marketing Agency in Cambridge?",
        answer: [
          "A digital marketing agency typically focuses on online channels such as SEO, paid advertising, social media, and website marketing. A growth marketing agency takes a broader, commercially focused approach by connecting customer acquisition, conversion, retention, and performance measurement. Rather than looking at individual channels in isolation, it considers how the entire customer journey contributes to business growth.",
        ],
      },
      {
        question: "Can a Marketing Agency Work With an Existing In-House Marketing Team?",
        answer: [
          "Yes. A marketing agency can complement your internal team by providing additional strategic, creative, or technical expertise without replacing existing roles. This may include support with campaign management, SEO, content production, paid media, website development, or CRM. The agency can work alongside your team, with responsibilities aligned around internal capabilities, project priorities, and business objectives.",
        ],
      },
      {
        question: "When Should a Cambridge Business Hire a Marketing Agency?",
        answer: [
          "Consider hiring an agency when your team lacks the capacity or specialist expertise to manage marketing effectively, your existing channels are not generating consistent results, or you need to reach new audiences. External support can also be valuable when marketing activities feel disconnected, lead quality needs improvement, or your business is ready to expand acquisition beyond existing customers and referrals.",
        ],
      },
      {
        question: "What Should a Cambridge Business Look for When Choosing a Marketing Agency?",
        answer: [
          "Look for an agency that understands your target audience, business model and commercial objectives. Assess its relevant case studies, range of capabilities, senior involvement, communication and approach to reporting. It is also important to understand how the agency measures qualified leads, sales opportunities, and other meaningful outcomes. Clarify where its team is based, who will manage your project, and how delivery will be coordinated.",
        ],
      },
      {
        question: "Does RestoRefine Work With Businesses in Cambridge?",
        answer: [
          "Yes. RestoRefine is based in Glasgow and works with businesses across the UK, including Cambridge. Projects can be managed through remote collaboration, with strategy, communication and delivery organised around your business requirements. This allows Cambridge businesses to access RestoRefine's branding, creative and marketing support without requiring a local office.",
        ],
      },
      {
        question: "Can I Hire RestoRefine for Just One Marketing Service?",
        answer: [
          "Yes. You can engage RestoRefine for an individual service or combine multiple disciplines depending on your priorities, existing marketing capabilities and growth objectives. For example, you may need support with branding, website development or SEO independently, or require several activities to work together as part of a wider growth strategy. The scope can be shaped around the areas where your business needs the most support.",
        ],
      },
      {
        question: "How Does a Marketing Agency Measure Campaign Success?",
        answer: [
          "Campaign success is measured against agreed business objectives, such as enquiries, qualified leads, sales opportunities, conversions and customer acquisition. Depending on the campaign, this may involve reviewing traffic sources, engagement, conversion rates, lead quality and acquisition costs. Connecting these measures helps businesses understand which activities contribute to commercial performance and where future improvements may be needed.",
        ],
      },
    ],
  },
  finalCta: {
    ...home.finalCta,
    heading: "Start Growing Your Business With RestoRefine",
    accent: "Growing",
    body: "Ready to scale your commercial reach, enhance your brand, and turn online visibility into measurable revenue? RestoRefine brings strategy, creative direction, and digital performance together under one roof. Contact our growth team today to request a free proposal or discuss your business objectives.",
    headingAsH2: true,
    ctas: home.ctas,
  },
};

/** Sections that only location pages have */
export const cambridgeExtras: LocationExtras = {
  challenges: {
    heading: "Growth Marketing Challenges Cambridge Businesses Face",
    body: "Cambridge businesses operate across diverse markets, from local consumer services to specialist B2B and research-led sectors. Reaching the right audiences and turning interest into customers can present different marketing challenges depending on the business and its growth stage.",
    items: [
      {
        title: "Pressure on Marketing Budgets",
        description: "Rising marketing costs and competing business priorities can leave Cambridge businesses with limited budgets for customer acquisition. This can make it difficult to maintain consistent marketing activity, experiment with new channels, and compete for audience attention without stretching available resources.",
      },
      {
        title: "Limited In-House Marketing Capacity",
        description: "In-house marketing teams often struggle to manage the demands of multiple channels and specialist activities. Strategy, content, SEO, paid campaigns, website updates, CRM, and reporting can compete for the same limited time and resources, making consistent execution difficult.",
      },
      {
        title: "Complex Audience Targeting",
        description: "Cambridge businesses may need to reach very different audiences depending on their products, services, and markets. Local consumers, professional buyers, and specialist B2B decision-makers often have different priorities, expectations, and buying cycles, making it difficult to rely on broad messaging and generic marketing channels.",
      },
      {
        title: "Difficulty Proving Marketing ROI",
        description: "When marketing activity is spread across multiple channels, connecting spend to business outcomes or measuring it can be difficult. Without clear visibility into lead sources, acquisition costs, sales opportunities, and conversions, businesses may struggle to understand which activities generate revenue & where marketing investment is being lost.",
      },
      {
        title: "Inconsistent Digital Marketing Performance",
        description: "Marketing results can vary across search, paid campaigns, social media, content, and website activity. When these channels operate separately or lack regular evaluation, businesses may experience uneven visibility, fluctuating lead generation, and missed opportunities to understand what is affecting performance.",
      },
      {
        title: "Scaling Beyond Existing Demand",
        description: "Relying on referrals, repeat customers, and existing business relationships can limit growth after establishing a customer base. Reaching new audiences, entering wider markets, and generating demand beyond the current audience can become increasingly challenging without a clear understanding of where future customers come from.",
      },
    ],
  },
  benefits: {
    heading: "Benefits of Growth Marketing for Cambridge Businesses",
    body: "A connected growth marketing approach can help Cambridge businesses make their marketing more purposeful, measurable, and commercially focused. By aligning strategy, creative work, and digital channels, businesses can improve how they attract, convert, and retain customers while creating more growth opportunities.",
    items: [
      {
        title: "Improve Marketing ROI",
        description: "Tracking enquiries, qualified leads, and customer acquisition gives businesses a clearer picture of their return on investment. This helps them prioritise activities that contribute to commercial outcomes & make more informed decisions about future marketing spend.",
      },
      {
        title: "Use Marketing Budgets More Efficiently",
        description: "Comparing campaign and channel performance helps businesses identify which activities contribute most to their commercial goals. This makes it easier to prioritise stronger-performing channels and allocate future marketing spend more effectively.",
      },
      {
        title: "Generate Higher-Quality Leads",
        description: "Clear positioning, relevant messaging, and precise audience targeting help attract prospects whose needs align with your services. This improves lead relevance by focusing on commercial intent, audience fit & buying readiness rather than enquiry volume alone.",
      },
      {
        title: "Increase Conversion Performance",
        description: "Clear messaging, effective landing pages, and streamlined customer journeys help turn more website visitors into customers. By optimising forms, calls to action, and key decision points, businesses can reduce friction and improve conversion opportunities.",
      },
      {
        title: "Increase Customer Retention",
        description: "Consistent communication & follow-ups and personalised engagement help businesses maintain stronger customer relationships. CRM and retention activities support repeat purchases, ongoing engagement, and long-term customer value beyond the initial sale.",
      },
      {
        title: "Reach High-Value B2B Audiences",
        description: "For Cambridge businesses with complex or specialist offerings, reaching the right decision-makers is more valuable than broad exposure. Targeted campaigns, relevant content, and carefully selected channels help engage professional audiences and buying committees throughout longer consideration cycles.",
      },
    ],
    cta: home.ctas.enquire,
  },
  knowAbout: {
    heading: "Know About Cambridge",
    body: "As one of the UK's primary centres for technology, research, higher education, and innovation, Cambridge presents a unique commercial ecosystem. From world-leading science parks and biotechnology hubs to a vibrant local hospitality, retail, and professional services sector, businesses operate in highly competitive environments. Success in Cambridge requires sophisticated positioning, agile digital marketing, precise audience targeting, and strong brand presence to capture local market share and scale regionally or nationally.",
    places: [{ name: "City Centre", lat: 52.2053, lon: 0.1218, label: "top" }],
    boundary: "Cambridge",
  },
  area: { name: "Cambridge", type: "City" as const },
};
