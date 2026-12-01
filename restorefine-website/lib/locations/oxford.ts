/**
 * Oxford location page content (/growth-marketing-agency-oxford).
 *
 * Same shape as the other location pages: the homepage content with the copy
 * overridden, plus the location-only extras. Copy is from "Oxford Content.md".
 */

import { homeContent } from "@/lib/homepageData";
import type { LocationExtras } from "@/lib/locations/london";

const BASE_URL = "https://www.restorefine.co.uk";
const home = homeContent;

/** Keeps a homepage image by service id, so Oxford only overrides the copy */
const imageFor = (id: string) => [...home.services.core, ...home.services.more].find((s) => s.id === id)?.image ?? null;

export const oxfordContent = {
  ...home,
  meta: {
    title: "Growth Marketing Agency Oxford | RestoRefine",
    description: "RestoRefine offers founder-led growth marketing for Oxford businesses through branding, SEO, paid media, websites, CRM and measurable campaign performance.",
    canonical: `${BASE_URL}/growth-marketing-agency-oxford`,
  },
  hero: {
    heading: "Growth Marketing Agency Oxford",
    accent: "Growth",
    body: "RestoRefine is a growth marketing agency helping businesses across Oxford's consumer, professional and research-led markets build stronger brands, reach relevant audiences and generate qualified enquiries. We bring strategy, branding, content, websites, SEO, paid advertising, and CRM together to create a connected marketing approach for your business.",
    more: "From strengthening your market position to attracting potential customers and improving conversions, we focus on making every part of your marketing work towards clear commercial goals.",
    badges: ["rating", "work", "response"],
  },
  services: {
    heading: "Marketing Services We Provide in Oxford",
    body: "RestoRefine connects strategy, creative services, digital marketing and performance measurement to help Oxford businesses build demand and turn interest into customers. We adapt our services to your audience, current capabilities, challenges, and commercial priorities. Businesses can engage us for an individual service or a combination of marketing disciplines.",
    core: [
      {
        id: "branding",
        title: "Branding",
        tagline: "Stand out for what makes you different.",
        description: "We develop distinctive brands through clear positioning, relevant messaging and consistent visual identities. From defining what sets your business apart to developing its creative direction, we build a consistent brand identity that strengthens customer recognition and differentiates your business from competitors.",
        items: ["Logo Design", "Brand Identity Development", "Brand Strategy"],
        image: imageFor("branding")!,
        href: "/services/brand",
      },
      {
        id: "design",
        title: "Design",
        tagline: "Create a clear identity for every touchpoint.",
        description: "We create purposeful designs that bring your brand to life across digital and physical touchpoints. From marketing materials and campaign creatives to digital assets and customer-facing visuals, every element follows a consistent visual direction, helping your business communicate its offerings clearly and make a recognisable impression.",
        items: ["Menu Design", "Print Design", "Signage Design", "Packaging Design", "Social Media Design", "Merchandise Design"],
        image: imageFor("design")!,
        href: "/services/brand",
      },
      {
        id: "content",
        title: "Content",
        tagline: "Create content that generates customer interest.",
        description: "We plan and create purposeful content that speaks to your audience and supports your business goals. From website copy and social media to advertising campaigns and product launches, every piece is developed to communicate your value, build trust, generate interest and encourage customer action.",
        items: ["Content Strategy", "Photography", "Videography", "Short-Form Video"],
        image: imageFor("content")!,
        href: "/services/content",
      },
      {
        id: "seo",
        title: "SEO",
        tagline: "Be found by the people looking for what you offer.",
        description: "We improve your online visibility across traditional search engines and AI search platforms through technical SEO, relevant content, authority building and local search strategies. We manage Google Business Profiles where applicable and measure search performance through relevant traffic, enquiries and conversions. For businesses with specialist offerings, we also account for specific search intent and longer customer research journeys.",
        items: ["Local SEO", "AI SEO / AIO", "Generative Engine Optimisation (GEO)"],
        image: imageFor("seo")!,
        href: "/services/performance",
      },
      {
        id: "paid-ads",
        title: "Paid Ads",
        tagline: "Put your business in front of the right audience.",
        description: "We plan and manage targeted advertising campaigns that help your business reach potential customers and generate demand. From audience targeting and retargeting to creative testing, landing-page alignment and conversion tracking, we continually assess campaign performance to refine your approach, make informed decisions, and improve acquisition.",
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
        description: "We manage social media around your specific audience, brand, and business objectives. From content planning and scheduling to platform-specific creatives, publishing and community engagement, we help your business maintain a consistent presence, build meaningful relationships and keep customers engaged. We select platforms based on your target audience and report on performance against agreed campaign objectives.",
        image: imageFor("social"),
        href: "/services/content",
      },
      {
        id: "web",
        title: "Web Development",
        tagline: "From first click to final enquiry.",
        description: "We develop responsive, user-friendly websites that make it easier for visitors to assess your offer and take the next step. We combine user experience (UX) design, content management system (CMS) development, clear messaging, website performance, enquiry or booking journeys and conversion tracking to support your wider marketing efforts. For specialist products and services, we structure website content around the information customers need before making purchasing decisions.",
        image: imageFor("web"),
        href: "/services/performance",
      },
      {
        id: "crm",
        title: "CRM",
        tagline: "Manage leads and strengthen customer retention.",
        description: "We help businesses manage customer relationships and make every interaction more meaningful. Through customer relationship management (CRM) integrations, lead segmentation, automated follow-ups and nurturing workflows, we connect marketing enquiries with sales opportunities and ongoing customer retention activities.",
        image: imageFor("crm"),
        href: "/services/performance",
      },
      {
        id: "nfc",
        title: "NFC Smart Cards",
        tagline: "Make every connection more convenient.",
        description: "RestoRefine's NFC Smart Cards make it easier to share your business information with a simple tap. During networking events and customer meetings, your team can share contact details, websites or social profiles directly with compatible smartphones.",
        image: imageFor("nfc"),
        href: "/enquire-now",
      },
    ],
    cta: home.ctas.enquire,
  },
  process: {
    heading: "How Our Marketing Agency Works With Oxford Businesses",
    lead: "Our five-stage RESTO process gives projects a clear direction, from assessing your business and its current market position to implementing marketing activities and improving performance over time. We consider your target market, competitors, and customer journey to build an approach around your actual commercial goals.",
    steps: [
      {
        number: "01",
        title: "Reach Out",
        description: "Start by contacting us through our enquiry form, WhatsApp, email, or a consultation. We assess your business requirements, current marketing challenges, target audience and desired commercial outcomes.",
      },
      {
        number: "02",
        title: "Evaluate",
        description: "We review your existing brand, website, marketing activity, customer journey and performance measurement systems. We also consider the competitors your business actually faces, whether local Oxford providers, national brands or specialists competing for the same audience. This helps identify gaps, strengths and opportunities worth addressing.",
      },
      {
        number: "03",
        title: "Strategize",
        description: "We turn our findings into a focused marketing strategy built around your target customers and business objectives. Together, we establish measurable goals, prioritise the services you need, define channel responsibilities and determine the order of implementation. Where relevant, we also account for specialist audiences, multiple decision-makers and longer B2B buying journeys.",
      },
      {
        number: "04",
        title: "Transform",
        description: "Once the direction is agreed, we put the strategy into action. This may involve developing your brand, building or improving your website, producing content, launching campaigns or implementing marketing systems. Each activity is delivered in line with the agreed priorities, with testing and coordination where needed.",
      },
      {
        number: "05",
        title: "Optimize",
        description: "We track relevant activity, report on results and test opportunities, looking at enquiries, lead quality, conversions and other commercial signals. These insights help us refine campaigns, adjust channel priorities and direct effort towards what is working best.",
      },
    ],
    cta: home.ctas.enquire,
  },
  reviewsCta: { label: "Chat on WhatsApp", href: home.ctas.whatsapp.href },
  whyChoose: {
    ...home.whyChoose,
    heading: "Why Choose RestoRefine as Your Marketing Agency in Oxford",
    body: "RestoRefine combines founder-led strategic direction, coordinated marketing delivery, direct communication and commercial performance measurement to help Oxford businesses align marketing investment with customer acquisition and revenue objectives.",
    items: [
      {
        id: "roi",
        title: "ROI-Focused Marketing",
        description: "We assess marketing performance beyond rankings and impressions by tracking qualified enquiries, conversions, sales opportunities and customer acquisition. These measurements inform decisions against your agreed commercial goals.",
      },
      {
        id: "connected-growth-systems",
        title: "Connected Growth Systems",
        description: "We coordinate strategic planning, creative work and digital marketing under one direction. Campaign messaging aligns with website content, while CRM connects incoming enquiries with sales follow-ups and customer retention activities.",
      },
      {
        id: "founder-led",
        title: "Founder-Led Projects",
        description: "Your project receives direct founder involvement, bringing strategic oversight, performance review & accountability to key decisions. This keeps the work aligned with your business priorities rather than passing responsibility between disconnected teams.",
      },
      {
        id: "response",
        title: "Response Within Minutes",
        description: "We aim to respond to enquiries within minutes, allowing Oxford businesses to discuss project requirements, ask questions and establish the next steps without unnecessary delays.",
      },
      {
        id: "rating",
        title: "5-Star Google Rating",
        description: "Our 5-star Google rating reflects positive client experiences and offers independent evidence of the service we provide.",
      },
      {
        id: "case-studies",
        title: "Real Client Case Studies",
        description: "Our client projects demonstrate how we address business challenges, deliver marketing work and measure results. Our case studies provide insight into project scope, execution, and documented outcomes, helping you assess our capabilities beyond agency promises.",
      },
      {
        id: "reporting",
        title: "Transparent Reporting",
        description: "We keep clients informed about marketing activity, performance and areas requiring improvement. Reporting covers relevant metrics such as enquiries, conversions and qualified leads, including sales pipeline performance for B2B projects where tracked. These findings inform future marketing priorities.",
      },
    ],
    closing: "",
  },
  industries: {
    heading: "Industries We Serve in Oxford",
    body: "Oxford businesses operate across a diverse range of customer-facing and professional markets, each with different priorities for attracting customers and building lasting relationships. RestoRefine connects brand presentation, digital visibility and customer journeys to help businesses across different industries strengthen customer acquisition and retention.",
    items: [
      {
        title: "Hospitality & Restaurants",
        description: "From independent restaurants & cafés to bars and hotels across Oxford, attracting customers means making a strong impression before they even enter the venue. We connect brand presentation, menus, signage, photography, websites and social media to showcase your offerings, strengthen local visibility and encourage bookings & repeat visits.",
        image: home.industries.items[0].image,
      },
      {
        title: "Sport & Leisure",
        description: "Gyms and leisure venues need to attract participants while keeping their communities engaged. Across Oxford's sport and fitness market, we support these businesses with distinctive branding, engaging content, targeted campaigns and websites that build awareness, communicate their offerings and make it easier for people to enquire, book or become members.",
        image: home.industries.items[1].image,
      },
      {
        title: "Lifestyle Brands",
        description: "For lifestyle brands serving Oxford's varied consumer markets, a recognisable identity and consistent customer experience can influence product awareness and purchasing decisions. We develop clear brand positioning, visual identity, content and website experiences, supported by digital campaigns that strengthen recognition, engage relevant audiences and support customer acquisition.",
        image: home.industries.items[2].image,
      },
      {
        title: "Professional Services",
        description: "Oxford's professional services market includes firms competing for clients who often assess credibility and expertise before making contact. We help consultancies and other professional businesses communicate their value through clear positioning, credible websites, informative content and search visibility. We connect these activities with lead generation and follow-up to reach relevant decision-makers and attract qualified enquiries.",
        image: home.industries.items[3].image,
      },
    ],
  },
  businesses: {
    heading: "Businesses We Work With in Oxford",
    body: "From new ventures entering Oxford's market to established organisations looking to reach new audiences, businesses need different levels of marketing support as they grow. RestoRefine adapts its approach to your current position, customer demand and internal resources, helping you identify where marketing can make the greatest difference.",
    items: [
      {
        title: "New Businesses",
        description: "Entering a market requires a clear identity & a strong foundation for attracting your first customers. We help turn your business idea into a market-ready brand through strategic positioning, visual identity, websites, and launch content, bringing these elements together under one direction to establish your presence and generate initial interest.",
      },
      {
        title: "Growing Businesses",
        description: "As businesses grow, existing customer relationships and referrals may no longer generate sufficient demand to support further expansion. We help strengthen visibility, generate qualified leads, coordinate marketing channels and improve conversion journeys. Where internal resources are limited, we also provide additional specialist capacity to help you expand beyond your existing customer base.",
      },
      {
        title: "Established Businesses",
        description: "For organisations with established marketing activity and internal teams, the priority may be refining existing performance or pursuing new opportunities. We support repositioning, website improvements, campaigns targeting new audiences and stronger marketing systems, working alongside your team to align your activities with wider commercial objectives.",
      },
    ],
  },
  resources: {
    ...home.resources,
    heading: "Growth And Marketing Resources",
    body: "Our marketing resources cover branding, agency selection, marketing strategies, business growth and real client case studies to support your marketing decisions.",
  },
  faqs: {
    heading: "FAQ",
    items: [
      {
        question: "How Much Does a Marketing Agency in Oxford Cost?",
        answer: [
          "The cost of hiring a marketing agency in Oxford depends on the services required, project scope, campaign complexity and level of ongoing support. A one-off branding or website project will cost differently from ongoing marketing across SEO, paid advertising, content, and CRM. Campaign complexity and advertising spend can also affect the overall budget.",
        ],
      },
      {
        question: "How Is a Growth Marketing Agency Different From a Digital Marketing Agency in Oxford?",
        answer: [
          "A digital marketing agency typically focuses on executing activities across online channels such as SEO, paid advertising, social media, and content. A growth marketing agency takes a broader approach to connect these activities with customer acquisition, conversion, retention, and performance measurement. The distinction lies in connecting marketing activity to commercial outcomes and long-term customer value rather than measuring traffic or engagement alone.",
        ],
      },
      {
        question: "Can a Marketing Agency Work With an Existing In-House Marketing Team?",
        answer: [
          "Yes. A marketing agency can work alongside your existing team by providing additional strategic direction, specialist skills, or delivery capacity. This can include support with SEO, paid campaigns, content, creative, website development, CRM, or reporting while your internal team retains ownership of its existing responsibilities.",
        ],
      },
      {
        question: "When Should an Oxford Business Hire a Marketing Agency?",
        answer: [
          "An Oxford business should consider external marketing support when its existing resources cannot meet its growth priorities. This may include weak market differentiation, unclear audience targeting, inconsistent lead generation, disconnected marketing channels, limited performance measurement or difficulty adapting to changing search behaviour. External support can also help when an established business needs additional capacity to scale customer acquisition.",
        ],
      },
      {
        question: "What Should an Oxford Business Look for When Choosing a Marketing Agency?",
        answer: [
          "Look for an agency with capabilities relevant to your commercial goals, target audience and market, supported by genuine client case studies. Consider its approach to lead quality, channel coordination, reporting and performance measurement, as well as the level of senior involvement and communication you can expect. It is also worth clarifying where the agency operates from, how it delivers projects remotely or in person, and whether its proposed scope matches your actual needs.",
        ],
      },
    ],
  },
  finalCta: {
    ...home.finalCta,
    heading: "Start Growing Your Business With RestoRefine",
    accent: "Growing",
    body: "RestoRefine connects strategic direction with practical execution to help Oxford businesses achieve meaningful commercial outcomes. Contact us to discuss your current marketing challenges, target audience and commercial objectives.",
    headingAsH2: true,
    ctas: home.ctas,
  },
};

/** Sections that only location pages have */
export const oxfordExtras: LocationExtras = {
  challenges: {
    heading: "Growth Marketing Challenges Oxford Businesses Face",
    body: "Growing a business takes more than maintaining a presence. For Oxford businesses operating in research-led, specialist, and other competitive markets, communicating complex offerings and reaching specific customers can be even harder. Without the right positioning, channels, and measurement, marketing efforts can become fragmented and difficult to improve.",
    items: [
      {
        title: "Competing in High-Density Markets",
        description: "When several Oxford businesses offer similar services, disconnected marketing efforts can make it difficult to communicate what sets your business apart. Without consistent positioning, clear messaging, documented results and visibility across relevant channels, businesses can struggle to distinguish themselves from local and national competitors.",
      },
      {
        title: "Difficulty Tracking Marketing ROI",
        description: "When marketing channels operate in isolation, it becomes difficult to connect activity with actual business results. Without clear tracking of lead sources, enquiries, lead quality, conversions and sales, businesses may struggle to assess customer acquisition costs and identify which marketing channels contribute most to revenue.",
      },
      {
        title: "Adapting to AI Search Changes",
        description: "Search behaviour is expanding beyond traditional Google results as customers increasingly encounter AI Overviews and conversational search. Businesses that overlook these changes may miss opportunities to appear across AI-powered search platforms. Without clear, relevant and authoritative information, search engines and AI systems may struggle to identify a business's offerings and present them to potential customers.",
      },
      {
        title: "Pressure on Marketing Budgets",
        description: "When marketing budgets are limited, spreading investment across disconnected channels or poorly measured campaigns can waste spending. Without clear priorities, structured testing & reliable performance tracking, businesses may struggle to identify which activities deserve more investment and which fail to contribute to agreed outcomes.",
      },
      {
        title: "Limited In-House Marketing Capacity",
        description: "Managing multiple marketing functions requires specialist skills, consistent execution and ongoing coordination. When strategy, content, SEO, paid campaigns, websites, CRM and reporting compete for limited time, businesses may struggle to maintain quality and consistency across channels, leaving marketing activities underdeveloped or disconnected.",
      },
      {
        title: "Reaching Specialist Audiences",
        description: "Broad marketing campaigns can struggle to engage audiences with specific needs, technical knowledge, or considered buying journeys. Without clearly defined audiences, relevant messaging and appropriate channel selection, Oxford businesses in research, technology or professional services may attract unsuitable enquiries while failing to reach relevant decision-makers.",
      },
    ],
  },
  benefits: {
    heading: "Benefits of Growth Marketing for Oxford Businesses",
    body: "A connected growth marketing approach helps businesses reach relevant customers, convert more interest into enquiries, and make better use of their budgets. In Oxford's competitive & specialist markets, linking strategy, creative, digital channels & performance measurement helps businesses make better decisions & pursue sustainable growth.",
    items: [
      {
        title: "Improve Marketing ROI",
        description: "Tracking marketing expenditure alongside qualified leads, sales opportunities, conversions and revenue helps businesses assess their return on investment (ROI). These measurements help determine whether marketing investment contributes to profitable customer acquisition.",
      },
      {
        title: "Use Marketing Budgets More Efficiently",
        description: "Comparing channels & campaigns against business goals helps identify where marketing spend delivers the most value. By testing performance, prioritising stronger campaigns and reducing investment in weaker activities, businesses can allocate available budgets more efficiently.",
      },
      {
        title: "Generate Higher-Quality Leads",
        description: "Clear targeting and relevant messaging help attract prospects whose needs, interests, and budgets better match your offering. Focusing on intent, customer fit, and buying readiness helps generate more meaningful enquiries rather than simply increasing lead volume.",
      },
      {
        title: "Increase Conversion Performance",
        description: "Clear messaging, effective landing pages & well-designed customer journeys make it easier for visitors to take the next step. Testing forms, calls to action and key conversion points helps businesses identify barriers and convert more existing traffic into enquiries and customers.",
      },
      {
        title: "Increase Customer Retention",
        description: "CRM systems, timely follow-ups, and ongoing communication help businesses maintain customer relationships beyond the initial sale. Consistent engagement encourages repeat purchases, strengthens loyalty and creates opportunities for long-term customer value.",
      },
      {
        title: "Reach Specialist B2B Audiences",
        description: "Targeted campaigns & relevant content help businesses reach the decision-makers involved in complex purchasing decisions. By addressing specialist requirements, engaging buying committees and providing detailed information throughout longer purchasing journeys, businesses can build trust and generate more qualified opportunities.",
      },
    ],
    cta: home.ctas.enquire,
  },
  knowAbout: {
    heading: "Know About Oxford",
    body: "Oxford has a diverse commercial economy, combining a strong research and innovation base with established activity in science, technology, healthcare and professional services. The city also supports a broad mix of independent businesses and customer-facing organisations, creating varied markets with different audiences and buying journeys. For businesses competing in Oxford, communicating expertise, building visibility and demonstrating service differentiation can support customer acquisition and retention.",
    places: [{ name: "City Centre", lat: 51.752, lon: -1.2577, label: "top" }],
    boundary: "Oxford",
  },
  area: { name: "Oxford", type: "City" as const },
};
