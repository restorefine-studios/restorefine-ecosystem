/**
 * Aberdeen location page content (/growth-marketing-agency-aberdeen).
 *
 * Same shape as the other location pages: the homepage content with the copy
 * overridden, plus the location-only extras. Copy is from "Aberdeen Content.md".
 */

import { homeContent } from "@/lib/homepageData";
import type { LocationExtras } from "@/lib/locations/london";

const BASE_URL = "https://www.restorefine.co.uk";
const home = homeContent;

/** Keeps a homepage image by service id, so Aberdeen only overrides the copy */
const imageFor = (id: string) => [...home.services.core, ...home.services.more].find((s) => s.id === id)?.image ?? null;

export const aberdeenContent = {
  ...home,
  meta: {
    title: "Growth Marketing Agency Aberdeen | RestoRefine",
    description: "RestoRefine is a growth marketing agency in Aberdeen helping businesses scale with branding, web development, SEO, paid ads, content, and CRM systems.",
    canonical: `${BASE_URL}/growth-marketing-agency-aberdeen`,
  },
  hero: {
    heading: "Growth Marketing Agency Aberdeen",
    accent: "Growth",
    body: "RestoRefine is a growth marketing agency in Aberdeen serving businesses across North East Scotland, connecting brand strategy, creative execution, and digital performance to turn fragmented marketing into a focused growth system.",
    more: "We bring brand identity, marketing strategy, website development, customer acquisition, and automation together, aligning how your business attracts attention, converts leads, and builds lasting relationships. Whether you're establishing a new brand, scaling your reach, or improving marketing ROI, we help turn ambitious business goals into measurable commercial progress.",
    badges: ["rating", "work", "response"],
  },
  services: {
    heading: "Marketing Services We Provide in Aberdeen",
    body: "Our services work as connected growth disciplines, not isolated tasks. RestoRefine brings strategy, branding, digital marketing, and technology together to help Aberdeen businesses build market authority, generate qualified demand, and optimize sales conversions. We tailor the right service combination around your audience, existing capabilities, and growth stage.",
    core: [
      {
        id: "branding",
        title: "Branding",
        tagline: "Give customers a reason to choose you.",
        description: "We develop brand strategies, core messaging, and visual identities that help businesses communicate clearly and stand out in competitive markets. From strategic brand positioning to logo design and full visual guidelines, we create a cohesive brand experience that strengthens recognition, builds market trust, and gives every customer touchpoint a clear commercial purpose.",
        items: ["Logo Design", "Brand Identity Development", "Brand Strategy"],
        image: imageFor("branding")!,
        href: "/services/brand",
      },
      {
        id: "design",
        title: "Design",
        tagline: "Create a coherent experience across every touchpoint.",
        description: "We design high-impact visual assets that bring your brand to life across both digital and physical touchpoints. From campaign graphics, sales collateral, and print assets to branded signage, packaging, and digital menus, we align every design element with your brand identity, campaign objectives, and customer interaction points.",
        items: ["Menu Design", "Print Design", "Signage Design", "Packaging Design", "Social Media Design", "Merchandise Design"],
        image: imageFor("design")!,
        href: "/services/brand",
      },
      {
        id: "content",
        title: "Content",
        tagline: "Content that moves your audience.",
        description: "We plan and produce strategic content aligned with your target audience, brand voice, and revenue goals. From launch campaigns and ongoing social media content to professional photography and high-converting video production, we craft engaging assets that expand brand awareness, establish industry authority, generate qualified leads, and drive customer action.",
        items: ["Content Strategy", "Photography", "Videography", "Short-Form Video"],
        image: imageFor("content")!,
        href: "/services/content",
      },
      {
        id: "seo",
        title: "SEO",
        tagline: "Get found when customers are ready to act.",
        description: "We combine technical SEO, search-optimized content, link building, and local search optimization to maximize your online visibility across search engines and AI discovery platforms. By aligning search strategy with high-intent buyer queries, optimizing your website and Google Business Profile, we drive organic traffic that translates into measurable lead generation.",
        items: ["Local SEO", "AI SEO / AIO", "Generative Engine Optimisation (GEO)"],
        image: imageFor("seo")!,
        href: "/services/performance",
      },
      {
        id: "paid-ads",
        title: "Paid Ads",
        tagline: "Turn targeted campaigns into measurable opportunities.",
        description: "We design and execute high-ROI paid advertising campaigns across Google Ads, Meta Ads (Facebook & Instagram), and targeted digital channels. By combining audience segmentation, compelling creative testing, optimized landing page experiences, and continuous conversion rate optimization, we maximize ad spend efficiency and deliver consistent pipeline growth.",
        items: ["Google Ads", "Meta Ads"],
        image: imageFor("paid-ads")!,
        href: "/services/performance",
      },
    ],
    more: [
      {
        id: "social",
        title: "Social Media Marketing",
        tagline: "Build a community around the people you want to reach.",
        description: "We build and manage strategic social media channels focused on driving audience engagement, brand loyalty, and sales conversions. From content calendar planning, graphic design, and video production to community management and performance analytics, we maintain a strong online presence that builds brand affinity and supports active campaigns.",
        image: imageFor("social"),
        href: "/services/content",
      },
      {
        id: "web",
        title: "Web Development",
        tagline: "Build websites that turn customer interest into action.",
        description: "We design and develop fast, secure, and mobile-optimized websites built to convert visitors into qualified leads and sales. Combining intuitive UX design, persuasive copywriting, seamless CMS integrations, and streamlined booking or enquiry pathways, we ensure your digital platform turns incoming traffic into active sales opportunities.",
        image: imageFor("web"),
        href: "/services/performance",
      },
      {
        id: "crm",
        title: "CRM",
        tagline: "Turn enquiries into managed opportunities.",
        description: "We implement and optimize CRM systems, marketing automation, and lead management workflows to streamline your entire customer acquisition process. From lead capture and automated email follow-ups to pipeline tracking and customer segmentation, we help businesses improve response times, increase lead-to-deal conversion rates, and maximize customer lifetime value.",
        image: imageFor("crm"),
        href: "/services/performance",
      },
      {
        id: "nfc",
        title: "NFC Smart Cards",
        tagline: "Turn everyday interactions into opportunities to connect.",
        description: "Our custom NFC Smart Cards allow team members and business leaders to instantly share contact details, website links, digital brochures, and booking portals with a single tap on any smartphone. Perfect for networking events, client meetings, and sales presentations, smart cards modernize prospect interactions and make lead capture effortless.",
        image: imageFor("nfc"),
        href: "/enquire-now",
      },
    ],
    cta: home.ctas.enquire,
  },
  process: {
    heading: "How Our Marketing Agency Works With Aberdeen Businesses",
    lead: "RestoRefine operates through a structured, five-stage growth model designed to align business objectives with tactical marketing execution and predictable outcome generation. Each phase is customized around your sales cycle, buyer profiles, and growth targets.",
    steps: [
      {
        number: "01",
        title: "Reach Out",
        description: "Reach out via website enquiry, email, or direct WhatsApp chat to schedule an initial consultation. We dive into your target audience, current performance bottlenecks, commercial objectives, and long-term vision.",
      },
      {
        number: "02",
        title: "Evaluate",
        description: "We perform a comprehensive audit of your digital footprint, website conversions, search rankings, ad setup, and local competitors in Aberdeen to uncover high-impact growth opportunities.",
      },
      {
        number: "03",
        title: "Strategize",
        description: "We build a tailored growth roadmap outlining audience strategy, service combinations, conversion funnels, and media spend budgets to hit your customer acquisition targets efficiently.",
      },
      {
        number: "04",
        title: "Transform",
        description: "Our creative and technical teams execute the approved growth roadmap, developing brand assets, optimizing web platforms, building ad campaigns, and configuring automated CRM lead systems.",
      },
      {
        number: "05",
        title: "Optimize",
        description: "We continuously track analytics, run A/B conversion tests, and refine target keywords and ad creatives to maximize conversion performance and lower customer acquisition costs over time.",
      },
    ],
    cta: home.ctas.enquire,
  },
  reviewsCta: { label: "Chat on WhatsApp", href: home.ctas.whatsapp.href },
  whyChoose: {
    ...home.whyChoose,
    heading: "Why Choose RestoRefine as Your Marketing Agency in Aberdeen",
    body: "Choosing RestoRefine means partnering with a results-driven agency that treats marketing as an investment engine. We combine cross-disciplinary delivery, rapid communication, and transparent tracking to help Aberdeen companies scale predictably.",
    items: [
      {
        id: "roi",
        title: "ROI-Focused Marketing",
        description: "Every strategy we design targets commercial returns, measuring cost per acquisition, pipeline generation, and customer lifetime value to ensure maximum profitability.",
      },
      {
        id: "connected-growth-systems",
        title: "Connected Growth Systems",
        description: "We build integrated marketing ecosystems where SEO, paid ads, brand messaging, and CRM workflows support each other to drive higher conversion rates.",
      },
      {
        id: "founder-led",
        title: "Founder-Led Projects",
        description: "Our agency founders remain directly involved in strategy development and campaign execution, providing senior oversight, strategic agility, and true accountability.",
      },
      {
        id: "response",
        title: "Response Within Minutes",
        description: "We prioritize fast communication, responding to enquiries within minutes so our clients get immediate support, regular updates, and agile project execution without delay.",
      },
      {
        id: "rating",
        title: "5-Star Google Rating",
        description: "Our flawless 5-star Google review rating reflects our commitment to exceptional work, client satisfaction, and consistent delivery of commercial results.",
      },
      {
        id: "case-studies",
        title: "Real Client Case Studies",
        description: "Explore our proven track record of successful client projects, detailing the strategic challenges, solutions implemented, and measurable growth metrics achieved.",
      },
      {
        id: "reporting",
        title: "Transparent Reporting",
        description: "We provide straightforward monthly reporting focused on business KPIs (lead counts, conversion rates, traffic quality, and ad spend return) so you always know your exact ROI.",
      },
    ],
    closing: "",
  },
  industries: {
    heading: "Industries We Serve in Aberdeen",
    body: "From established industries to customer-facing businesses, Aberdeen's commercial landscape brings together organisations with very different growth priorities. RestoRefine helps these businesses present a stronger market position, communicate their expertise, and build marketing activity around the way their customers make decisions.",
    items: [
      {
        title: "Hospitality & Restaurants",
        description: "From restaurants and cafés to bars and hotels, standing out means giving customers something memorable before they even walk through the door. We help hospitality businesses connect menu design, visual identity, photography, social media, and online searches to make it easier to showcase offerings, attract local visitors, and give customers reasons to come back.",
        image: home.industries.items[0].image,
      },
      {
        title: "Sport & Leisure",
        description: "Gyms, sports clubs, fitness studios and leisure venues need to build active communities as well as attract new customers. We bring together distinctive branding, engaging content, social campaigns and websites that communicate your business offerings, increase awareness, and create better opportunities to turn interest into sign-ups and repeat participation.",
        image: home.industries.items[1].image,
      },
      {
        title: "Lifestyle Brands",
        description: "Lifestyle businesses need a recognisable identity that carries through from the first impression to the purchase itself. We help shape how your brand looks, sounds and connects with its audience. Through brand identity, packaging, creative content, website design and digital campaigns, we help present your products as more appealing, strengthen customer recognition, and support purchases.",
        image: home.industries.items[2].image,
      },
      {
        title: "Professional Services",
        description: "For consultancies, legal practices and other professional firms in Aberdeen, trust often begins before the first meeting as clients want to understand why they should choose your expertise. We help make that decision easier through clear brand positioning, well-structured websites, useful content and search visibility that puts your services in front of relevant audiences and encourages more meaningful enquiries.",
        image: home.industries.items[3].image,
      },
    ],
  },
  businesses: {
    heading: "Businesses We Work With in Aberdeen",
    body: "From new ventures entering Aberdeen's market to established companies looking beyond their existing customer base, growth requires different levels of marketing support. RestoRefine adapts its approach to your market position, customer demand & internal resources, helping you build a presence and reach customers across wider markets.",
    items: [
      {
        title: "New Businesses",
        description: "Entering Aberdeen's market means giving potential customers a clear reason to notice and choose your business. We help turn your business idea into a market-ready brand through positioning, identity, website development, and launch content, creating a consistent first impression and a clear route for attracting initial customers.",
      },
      {
        title: "Growing Businesses",
        description: "When referrals & existing customers are no longer enough, acquisition needs to become more deliberate. We help Aberdeen businesses expand beyond their current customer base through stronger visibility, targeted campaigns, lead generation and improved conversion journeys, with additional specialist capacity where internal resources are limited.",
      },
      {
        title: "Established Businesses",
        description: "For businesses with existing marketing activity & internal teams, the priority is often improving what is going on or pursuing a new direction. We support brand repositioning, website redevelopment, new audience campaigns and marketing automation, working alongside your team to address capability gaps and support wider commercial objectives.",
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
        question: "How Much Does a Marketing Agency in Aberdeen Cost?",
        answer: [
          "The cost depends on the work involved, the services required, and the level of ongoing support. A focused branding or website project will have a different cost from a wider growth strategy covering SEO, content, paid campaigns and CRM. One-off projects, monthly retainers and advertising spend are usually priced separately. Request a tailored proposal based on your business objectives rather than relying on a generic agency average.",
        ],
      },
      {
        question: "How Is a Growth Marketing Agency Different From a Digital Marketing Agency in Aberdeen?",
        answer: [
          "A digital marketing agency typically focuses on promoting businesses through online channels such as SEO, paid advertising, content and social media. A growth marketing agency connects these activities with conversion optimisation, customer retention, sales processes, and performance measurement. The distinction is the wider commercial approach: improving the entire customer journey rather than focusing only on digital campaign delivery.",
        ],
      },
      {
        question: "Can a Marketing Agency Work With an Existing In-House Marketing Team?",
        answer: [
          "Yes. An agency can complement your internal team by providing specialist expertise or additional delivery capacity. This may include SEO, paid advertising, branding, content, website development, CRM or campaign management, while your team retains ownership of internal priorities, brand knowledge and sales coordination.",
        ],
      },
      {
        question: "When Should an Aberdeen Business Hire a Marketing Agency?",
        answer: [
          "Consider external support when your team lacks the capacity or specialist skills to meet its marketing goals. This may be when customer enquiries become inconsistent, your positioning needs refining, marketing channels operate separately, or you want to reach new audiences beyond Aberdeen. An agency can help identify priorities and turn them into a coordinated plan.",
        ],
      },
      {
        question: "What Should an Aberdeen Business Look for When Choosing a Marketing Agency?",
        answer: [
          "Look for an agency that understands your commercial objectives, offers capabilities relevant to your needs, and can demonstrate its work through genuine case studies. Assess its reporting, communication, senior involvement, and approach to connecting marketing with sales outcomes. Also clarify where the agency is based, who will manage your work, and whether its delivery model suits your business.",
        ],
      },
    ],
  },
  finalCta: {
    ...home.finalCta,
    heading: "Start Growing Your Business With RestoRefine",
    accent: "Growing",
    body: "Ready to make your marketing work towards clearer business goals? RestoRefine connects strategic direction with practical execution to help Aberdeen businesses create new growth opportunities. Tell us what's holding back your customer acquisition, which markets you want to reach, and what you want to achieve. Let's discuss the right next steps for your business.",
    headingAsH2: true,
    ctas: home.ctas,
  },
};

/** Sections that only location pages have */
export const aberdeenExtras: LocationExtras = {
  challenges: {
    heading: "Growth Marketing Challenges Aberdeen Businesses Face",
    body: "Businesses across Aberdeen operate in a dynamic, highly competitive market where evolving customer expectations, digital disruption, and economic shifts require a strategic approach to growth. Exceptional products and services are no longer enough: companies need strong brand positioning, consistent lead generation pipelines, and connected marketing infrastructure to win and retain market share.",
    items: [
      {
        title: "Pressure on Marketing Budgets",
        description: "With rising advertising costs and tighter budgets, businesses cannot afford uncoordinated marketing tactics. Without dedicated tracking and strategic campaign management, budget gets wasted on underperforming channels, resulting in low lead volume and poor customer acquisition efficiency.",
      },
      {
        title: "Difficulty Generating Consistent Sales",
        description: "Relying solely on word-of-mouth or sporadic marketing efforts creates unpredictable revenue cycles and empty sales pipelines. Establishing sustainable business growth requires scalable, repeatable customer acquisition channels that continuously attract high-intent leads.",
      },
      {
        title: "Limited In-House Marketing Capacity",
        description: "Internal teams often lack the time or specialized expertise to manage branding, SEO, paid advertising, web development, content creation, and CRM systems simultaneously. This leads to delayed execution, unoptimized campaigns, and missed revenue opportunities.",
      },
      {
        title: "Difficulty Tracking Marketing ROI",
        description: "Without advanced marketing analytics and end-to-end conversion tracking, businesses struggle to measure cost-per-lead (CPL) and return on ad spend (ROAS). This lack of clarity makes it difficult to justify budget allocation or scale successful growth strategies.",
      },
      {
        title: "Adapting to Changing Markets",
        description: "Rapid industry changes require agile marketing strategies. Companies that rely on outdated brand messaging or static lead generation models risk losing market relevance to more modern, digitally fluent competitors.",
      },
      {
        title: "Competing for Customer Attention",
        description: "In crowded sectors, generic messaging and weak brand positioning fail to capture customer interest. Businesses must clearly articulate their unique value proposition across every digital touchpoint to stand out and capture market share.",
      },
    ],
  },
  benefits: {
    heading: "Benefits of Growth Marketing for Aberdeen Businesses",
    body: "A strategic growth marketing framework helps Aberdeen companies maximize their marketing investment by integrating brand positioning, targeted traffic generation, conversion optimization, and customer retention into one cohesive revenue engine.",
    items: [
      {
        title: "Improve Marketing ROI",
        description: "By connecting analytics with commercial metrics like qualified sales opportunities and acquisition costs, we ensure every marketing pound spent directly supports scalable revenue growth.",
      },
      {
        title: "Use Marketing Budgets More Efficiently",
        description: "We continually analyze campaign performance to eliminate waste, double down on top-performing acquisition channels, and optimize budget distribution across paid media, SEO, and content strategies.",
      },
      {
        title: "Generate Higher-Quality Leads",
        description: "Focused buyer personas and high-intent keyword targeting allow us to attract prospects actively seeking your solutions, improving lead quality and increasing sales close rates.",
      },
      {
        title: "Align Marketing With Sales",
        description: "Integrating automated CRM workflows with digital marketing campaigns ensures seamless handoffs between lead generation and sales follow-ups, shortening sales cycles and driving conversion efficiency.",
      },
      {
        title: "Adapt Positioning for New Markets",
        description: "Data-driven market research enables businesses to launch new products, enter regional markets, and reposition their offerings to capture high-value customer segments with confidence.",
      },
      {
        title: "Strengthen Market Differentiation",
        description: "A strong brand identity, strategic messaging, and high-converting visual assets establish market credibility and ensure your business remains the top choice for prospective clients.",
      },
    ],
    cta: home.ctas.enquire,
  },
  knowAbout: {
    heading: "Know About Aberdeen",
    body: "Aberdeen's commercial landscape extends well beyond its established energy industry. Union Street remains a central part of the city's retail, hospitality and business activity, while the wider North East economy brings together professional services, digital technology, and businesses adapting to the energy transition. This mix creates local opportunities as well as competition across regional & international markets. RestoRefine helps Aberdeen businesses strengthen their brand presence, communicate their value, and connect marketing activity with these commercial ambitions.",
    places: [{ name: "Union Street", lat: 57.1453, lon: -2.1036, label: "top" }],
    boundary: "Aberdeen",
  },
  area: { name: "Aberdeen", type: "City" as const },
};
