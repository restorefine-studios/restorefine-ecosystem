/**
 * Dundee location page content (/growth-marketing-agency-dundee).
 *
 * Same shape as the other location pages: the homepage content with the copy
 * overridden, plus the location-only extras. Copy is from "Dundee Content.md".
 */

import { homeContent } from "@/lib/homepageData";
import type { LocationExtras } from "@/lib/locations/london";

const BASE_URL = "https://www.restorefine.co.uk";
const home = homeContent;

/** Keeps a homepage image by service id, so Dundee only overrides the copy */
const imageFor = (id: string) => [...home.services.core, ...home.services.more].find((s) => s.id === id)?.image ?? null;

export const dundeeContent = {
  ...home,
  meta: {
    title: "Growth Marketing Agency Dundee | RestoRefine",
    description: "RestoRefine offers founder-led growth marketing for Dundee businesses through branding, SEO, paid media, websites, CRM and measurable campaign performance.",
    canonical: `${BASE_URL}/growth-marketing-agency-dundee`,
  },
  hero: {
    heading: "Growth Marketing Agency Dundee",
    accent: "Growth",
    body: "RestoRefine is a growth marketing agency helping businesses in Dundee connect strategic direction with branding, content creation, website development, SEO, paid media, social media, and marketing automation to create a cohesive approach for meaningful commercial outcomes.",
    more: "Rather than treating each marketing activity as a separate effort, we align them around your business objectives, using data-driven insights and performance measurement to build stronger brands, improve your online presence, and generate sustainable business growth.",
    badges: ["rating", "work", "response"],
  },
  services: {
    heading: "Marketing Services We Provide in Dundee",
    body: "RestoRefine brings together the marketing disciplines Dundee businesses need to attract customers, convert enquiries and build a consistent brand presence. Whether you need support in one specific area or a connected marketing approach across multiple channels, we tailor our involvement to your existing setup, priorities & goals.",
    core: [
      {
        id: "branding",
        title: "Branding",
        tagline: "Keep your business in the minds of your customers.",
        description: "Each brand we work on is created with clear positioning, compelling messaging, consistent visuals, and creative direction. From how your business presents itself to how it communicates with customers, we build a consistent identity that strengthens recognition, differentiates your business from competitors and establishes trust with your audience.",
        items: ["Logo Design", "Brand Identity Development", "Brand Strategy"],
        image: imageFor("branding")!,
        href: "/services/brand",
      },
      {
        id: "design",
        title: "Design",
        tagline: "Present your brand consistently across every touchpoint.",
        description: "We create cohesive visual assets for digital and physical touchpoints, ensuring every interaction reflects your identity with a clear purpose. From marketing materials & promotional graphics to digital campaigns & customer-facing assets, we make your brand more recognisable, your messaging clearer, and your customer experience consistent.",
        items: ["Menu Design", "Print Design", "Signage Design", "Packaging Design", "Social Media Design", "Merchandise Design"],
        image: imageFor("design")!,
        href: "/services/brand",
      },
      {
        id: "content",
        title: "Content",
        tagline: "Create content that communicates your value.",
        description: "We plan and create purposeful content for websites, social media, advertising campaigns, and business launches, shaped around your audience & commercial goals. From building visibility and earning trust to generating demand and encouraging customer action, every piece of content has a clear role beyond simply keeping your channels active.",
        items: ["Content Strategy", "Photography", "Videography", "Short-Form Video"],
        image: imageFor("content")!,
        href: "/services/content",
      },
      {
        id: "seo",
        title: "SEO",
        tagline: "Turn visibility into a source of opportunity.",
        description: "We improve your visibility across traditional and AI search platforms through technical SEO, content improvements, authority building, local search strategies and Google Business Profile management where applicable. We help your business reach relevant audiences, attract qualified organic traffic and generate enquiries, measuring search performance against your wider customer acquisition goals.",
        items: ["Local SEO", "AI SEO / AIO", "Generative Engine Optimisation (GEO)"],
        image: imageFor("seo")!,
        href: "/services/performance",
      },
      {
        id: "paid-ads",
        title: "Paid Ads",
        tagline: "Use your budget for the right audience.",
        description: "We plan and manage targeted paid campaigns to capture demand and support customer acquisition across relevant platforms. Through audience targeting, retargeting, creative testing, conversion tracking, and landing-page alignment, we continually refine campaigns, measure performance, identify opportunities, and make informed investment decisions.",
        items: ["Google Ads", "Meta Ads"],
        image: imageFor("paid-ads")!,
        href: "/services/performance",
      },
    ],
    more: [
      {
        id: "social",
        title: "Social Media Marketing",
        tagline: "Turn everyday interactions into lasting connections.",
        description: "We plan social media around your audience and business goals, combining content planning, publishing, scheduling, platform-specific creative and community engagement. By choosing channels that suit your customers and reporting on performance, we help maintain consistent communication, strengthen relationships and support wider campaigns.",
        image: imageFor("social"),
        href: "/services/content",
      },
      {
        id: "web",
        title: "Web Development",
        tagline: "Build a website that moves customers forward.",
        description: "We develop responsive, user-focused websites that connect your brand messaging with a seamless customer journey. From user experience (UX) design and website performance to content management system (CMS) integration and enquiry or booking journeys, we build websites that support your wider marketing campaigns, encourage customer action and enable conversion tracking.",
        image: imageFor("web"),
        href: "/services/performance",
      },
      {
        id: "crm",
        title: "CRM",
        tagline: "Manage leads and build lasting customer relationships.",
        description: "We help organise customer data, segment audiences and streamline communication through customer relationship management (CRM) systems and connected campaigns. From automated follow-ups & lead nurturing to platform integrations & retention workflows, we help businesses effectively manage their enquiries, improve conversions, and encourage repeat business.",
        image: imageFor("crm"),
        href: "/services/performance",
      },
      {
        id: "nfc",
        title: "NFC Smart Cards",
        tagline: "Introduce your business with a tap.",
        description: "Our NFC smart cards make it easier to share your contact details, websites, social profiles, booking pages, or review links and connect with customers through a simple tap. During networking events, sales meetings and everyday customer interactions, staff can share business information directly with compatible smartphones.",
        image: imageFor("nfc"),
        href: "/enquire-now",
      },
    ],
    cta: home.ctas.enquire,
  },
  process: {
    heading: "How Our Marketing Agency Works With Dundee Businesses",
    lead: "Our five-stage RESTO process provides a structured approach to assessing your business, planning marketing activities and improving performance over time. We consider your target audience, competitive landscape, existing marketing setup, and commercial goals to ensure each stage supports a clear direction for growth.",
    steps: [
      {
        number: "01",
        title: "Reach Out",
        description: "Get in touch through our enquiry form, WhatsApp, email, or a consultation to discuss your business, current marketing challenges, target customers, and growth objectives in Dundee or your wider market.",
      },
      {
        number: "02",
        title: "Evaluate",
        description: "We assess your brand positioning, website, existing marketing channels, customer journeys, competitors and measurement setup. Whether you are targeting customers across Dundee, wider Scotland or national markets, we also consider local search visibility and how customers find, evaluate and engage with your business.",
      },
      {
        number: "03",
        title: "Strategize",
        description: "We define your target audiences, establish measurable objectives and prioritise the marketing activities suited to your business. From selecting relevant services and defining channel responsibilities to determining the order of work, we create a strategy that connects your marketing investment with your commercial goals.",
      },
      {
        number: "04",
        title: "Transform",
        description: "We bring the agreed plan to life through branding, website development, content production, advertising campaigns and marketing systems. Each activity is implemented with your wider strategy in mind, with relevant testing to ensure your marketing assets and channels work together effectively.",
      },
      {
        number: "05",
        title: "Optimize",
        description: "We monitor campaign performance, report results and test different approaches to identify what contributes to enquiries, conversions and sales. These insights help us refine ongoing activities, identify new opportunities and direct more effort towards marketing channels delivering stronger commercial results.",
      },
    ],
    cta: home.ctas.enquire,
  },
  reviewsCta: { label: "Chat on WhatsApp", href: home.ctas.whatsapp.href },
  whyChoose: {
    ...home.whyChoose,
    heading: "Why Choose RestoRefine as Your Marketing Agency in Dundee",
    body: "RestoRefine combines founder-led strategic direction, coordinated marketing delivery, direct communication and commercial accountability to help Dundee businesses connect marketing investment with measurable business outcomes.",
    items: [
      {
        id: "roi",
        title: "ROI-Focused Marketing",
        description: "We focus on how marketing contributes to real business outcomes, measuring performance through qualified leads, conversions, sales opportunities and customer acquisition rather than engagement alone. These measurements inform our recommendations and help clients assess the commercial contribution of their marketing investment.",
      },
      {
        id: "connected-growth-systems",
        title: "Connected Growth Systems",
        description: "Your brand, website, content, and digital campaigns should work towards the same business objectives. We coordinate these activities through a unified growth strategy, aligning campaign messaging with website content and connecting incoming enquiries with CRM follow-ups and customer retention activities.",
      },
      {
        id: "founder-led",
        title: "Founder-Led Projects",
        description: "We take a founder-led approach, with direct senior involvement in strategic decisions, project direction, and delivery. This means working with a marketing partner where experienced leadership remains involved, business priorities guide decisions and accountability extends across project delivery.",
      },
      {
        id: "response",
        title: "Response Within Minutes",
        description: "We aim to respond to enquiries within minutes, making it easier for Dundee businesses to ask questions, discuss priorities, and take the next step with confidence.",
      },
      {
        id: "rating",
        title: "5-Star Google Rating",
        description: "Our 5-star Google rating provides independent evidence of positive customer experiences and the service clients have received.",
      },
      {
        id: "case-studies",
        title: "Real Client Case Studies",
        description: "Our case studies give prospective clients a closer look at the work behind our marketing approach, from project scope and creative execution to documented outcomes. Rather than relying on broad promises, businesses can assess real examples of how we approach challenges and deliver results.",
      },
      {
        id: "reporting",
        title: "Transparent Reporting",
        description: "We keep clients informed about the marketing activity being delivered, the results it generates, and what the data indicates about performance. By tracking metrics such as enquiries, conversions, qualified leads and sales where relevant, we help businesses identify what is working, where improvements are needed, and which priorities should guide the next stage.",
      },
    ],
    closing: "",
  },
  industries: {
    heading: "Industries We Serve in Dundee",
    body: "RestoRefine supports businesses serving customers across Dundee, adapting marketing strategy to their audiences, customer journeys, and commercial objectives. Whether the priority is attracting visitors, building brand demand, or generating qualified enquiries, we connect the relevant channels and customer touchpoints to support sustainable growth.",
    items: [
      {
        title: "Hospitality & Restaurants",
        description: "We help Dundee's hospitality businesses attract diners and encourage repeat visits through consistent brand presentation, engaging content, and coordinated campaigns. From menus, signage and social media to websites, local visibility and bookings, we align each touchpoint to make it easier for customers to find, choose and return to your business.",
        image: home.industries.items[0].image,
      },
      {
        title: "Sport & Leisure",
        description: "We support sports and leisure organisations serving Dundee in building awareness, increasing participation, and generating bookings & memberships. Through distinctive branding, relevant content, targeted campaigns, and effective website and booking journeys, we help turn audience interest into registrations, visits and ongoing engagement.",
        image: home.industries.items[1].image,
      },
      {
        title: "Lifestyle Brands",
        description: "For lifestyle brands serving Dundee and beyond, a recognisable identity and consistent customer experience can influence how audiences perceive and choose your offerings. We connect brand positioning, visual identity, content, website experience and marketing campaigns to strengthen differentiation, attract relevant audiences and support purchasing decisions.",
        image: home.industries.items[2].image,
      },
      {
        title: "Professional Services",
        description: "Dundee's professional service businesses need to establish credibility before prospective clients feel confident making an enquiry. We strengthen that journey through clear positioning, professional websites, search visibility and informative content, supported by lead-generation campaigns and follow-up processes that help turn relevant interest into qualified enquiries.",
        image: home.industries.items[3].image,
      },
    ],
  },
  businesses: {
    heading: "Businesses We Work With in Dundee",
    body: "Businesses in Dundee have different marketing needs depending on their stage of development, existing customer base and internal capabilities. RestoRefine adapts its involvement to those circumstances, whether you are preparing to launch, looking to reach more customers or improving an established marketing operation.",
    items: [
      {
        title: "New Businesses",
        description: "For new businesses preparing to enter the Dundee market, we bring the foundations of your marketing together from the start. We develop clear positioning and brand identity, create a professional website, prepare launch content, and establish the initial marketing activity needed to introduce your business to its target audience.",
      },
      {
        title: "Growing Businesses",
        description: "For businesses already attracting customers in Dundee, the next challenge may be reaching new audiences or improving demand. We strengthen online visibility, develop lead-generation campaigns, coordinate marketing channels and improve conversion journeys to create new opportunities. Where internal resources are limited, we can also provide specialist support across the areas that need greater attention.",
      },
      {
        title: "Established Businesses",
        description: "Established businesses may need to refine their positioning, improve existing marketing performance or reach new markets. We support this through brand repositioning, website improvements, targeted campaigns and stronger marketing systems. We work alongside existing internal teams to address capability gaps and extend marketing activity in line with the business's growth priorities.",
      },
    ],
  },
  resources: {
    ...home.resources,
    heading: "Growth And Marketing Resources",
    body: "Our marketing resources cover branding, marketing strategies, agency selection, business growth and real client case studies to support your marketing decisions.",
  },
  faqs: {
    heading: "FAQ",
    items: [
      {
        question: "How Much Does a Marketing Agency in Dundee Cost?",
        answer: [
          "The cost of hiring a marketing agency in Dundee depends on the services required, project scope, complexity and level of ongoing support. A one-off website or branding project will have different costs from ongoing SEO or a paid advertising programme. The advertising spend may also be separate from agency fees.",
        ],
      },
      {
        question: "How Is a Growth Marketing Agency Different From a Digital Marketing Agency in Dundee?",
        answer: [
          "A digital marketing agency typically focuses on activities across online channels, such as SEO, paid advertising, social media and content. A growth marketing agency takes a broader commercial approach, connecting customer acquisition, conversion, retention, and performance measurement across the customer journey. The distinction is in how these activities are coordinated around business growth, rather than simply which services are offered.",
        ],
      },
      {
        question: "Can a Marketing Agency Work With an Existing In-House Marketing Team?",
        answer: [
          "Yes. An agency can complement your internal team by providing additional strategic direction or specialist skills in areas such as SEO, paid media, content, creative, web development, CRM and campaign delivery. Responsibilities can be structured around your existing capabilities, allowing internal staff to retain ownership while external support fills specific gaps.",
        ],
      },
      {
        question: "When Should a Dundee Business Hire a Marketing Agency?",
        answer: [
          "Consider external marketing support when your business needs stronger customer acquisition but lacks the time, expertise, or resources to manage everything internally. This may include improving search visibility, generating qualified enquiries, making paid campaigns more effective, connecting disconnected channels or identifying which marketing activities contribute to sales.",
        ],
      },
      {
        question: "What Should a Dundee Business Look for When Choosing a Marketing Agency?",
        answer: [
          "Look for an agency with capabilities relevant to your commercial objectives, target audience and industry, supported by genuine case studies. Assess its service capabilities, strategic approach, senior involvement, reporting, communication, and ability to coordinate different marketing channels. You should also review how the agency measures performance, what its fees include and where its team is based.",
        ],
      },
    ],
  },
  finalCta: {
    ...home.finalCta,
    heading: "Start Growing Your Business With RestoRefine",
    accent: "Growing",
    body: "Build a stronger marketing direction with RestoRefine. We connect strategy with practical execution to help businesses in Dundee achieve measurable growth. Contact us to discuss your current marketing challenges, target audience and commercial goals.",
    headingAsH2: true,
    ctas: home.ctas,
  },
};

/** Sections that only location pages have */
export const dundeeExtras: LocationExtras = {
  challenges: {
    heading: "Growth Marketing Challenges Dundee Businesses Face",
    body: "Businesses in Dundee can face challenges turning marketing activity into consistent customer acquisition and measurable growth. Limited resources, fragmented channels, disconnected strategy and unclear priorities can make it difficult to build visibility, communicate a distinctive brand and identify which activities generate results.",
    items: [
      {
        title: "Difficulty Tracking Marketing ROI",
        description: "When marketing performance is measured through impressions, clicks or engagement alone, its contribution to commercial results can be difficult to assess. Without clear visibility into lead sources, conversions, and sales, businesses can struggle to identify which channels attract customers, where opportunities are lost, and whether their investment generates meaningful returns.",
      },
      {
        title: "Weak Brand and Search Visibility",
        description: "An unclear brand identity and limited online visibility can make it harder for prospects to recognise a business, assess its services or find it through search. Inconsistent messaging, weak search presence, incomplete business information and limited local search visibility can make it difficult to attract relevant audiences, particularly when competitors have a more established presence.",
      },
      {
        title: "Adapting to AI Search Changes",
        description: "As search evolves through Google's AI features and conversational search, customers are finding information in new ways. Businesses that lack clear, relevant and accessible information online may struggle to appear across traditional and AI search experiences, making it harder for potential customers to find and evaluate their services.",
      },
      {
        title: "Pressure on Marketing Budgets",
        description: "Limited marketing budgets can make it difficult to balance spending across channels while maintaining consistent activity. Without clear priorities, campaign testing and performance measurement, businesses risk spreading resources too thinly, investing in underperforming campaigns or overlooking channels with greater potential to attract customers.",
      },
      {
        title: "Limited In-House Marketing Capacity",
        description: "Managing multiple marketing activities can stretch the time and expertise available within smaller teams. Balancing strategy, creative work, content creation, SEO, advertising, website management, CRM and performance reporting can make it difficult to maintain consistency across channels while keeping everyday business operations moving.",
      },
      {
        title: "Inefficient Paid Advertising",
        description: "Poorly structured advertising campaigns can consume budgets without generating enough qualified conversions. Weak audience targeting, ineffective creatives, poorly aligned landing pages, and limited tracking can make it difficult to identify what is underperforming. Without effective retargeting and regular campaign testing, businesses may miss opportunities to generate qualified leads and sales from their advertising spend.",
      },
    ],
  },
  benefits: {
    heading: "Benefits of Growth Marketing for Dundee Businesses",
    body: "A connected marketing approach helps Dundee businesses bring their brand, digital channels, and customer journeys together around clearer objectives. By aligning strategy, execution & measurement, businesses can make more informed marketing decisions, improve conversions, and build stronger relationships that encourage repeat business.",
    items: [
      {
        title: "Improve Marketing ROI",
        description: "Tracking marketing expenditure alongside enquiries, qualified leads, conversions, sales and attributable revenue helps businesses assess their return on investment (ROI). These measurements help determine whether marketing investment contributes to profitable customer acquisition.",
      },
      {
        title: "Use Marketing Budgets More Efficiently",
        description: "Testing campaigns and comparing channel performance against business goals helps identify which activities deserve more investment and which need adjustment. This allows businesses to prioritise effective activity, reduce wasted spend, and allocate budgets more strategically.",
      },
      {
        title: "Generate Higher-Quality Leads",
        description: "Targeting the right audiences with relevant messaging helps attract prospects whose needs, interests, and buying intent align with your offerings, improving lead quality rather than simply increasing enquiry volume.",
      },
      {
        title: "Increase Conversion Performance",
        description: "Clear messaging, effective landing pages & straightforward customer journeys help turn more website and campaign interactions into enquiries & sales. Testing forms, calls to action and key decision points can also reveal where potential customers drop off and where improvements are needed.",
      },
      {
        title: "Increase Customer Retention",
        description: "Consistent communication, CRM follow-ups, and targeted engagement help businesses maintain customer relationships, encourage repeat purchases, and build long-term loyalty beyond the initial sale.",
      },
      {
        title: "Increase Online Sales",
        description: "For businesses selling directly online, relevant traffic, clear product or service presentation and smoother purchasing journeys can help turn more visitors into paying customers. For lead-generation businesses, these same improvements can translate into more enquiries and booked opportunities, supported by remarketing and repeat engagement where relevant.",
      },
    ],
    cta: home.ctas.enquire,
  },
  knowAbout: {
    heading: "Know About Dundee",
    body: "Dundee brings together a diverse business environment, from retail and professional services around the City Centre to hospitality and leisure activity along the Waterfront. The city also has established hubs such as Dundee Technology Park, supporting its wider technology and research activity, alongside a strong presence in creative industries, education and other service sectors. For businesses competing across these markets, clear brand positioning, strong online visibility and effective customer journeys can support customer acquisition, enquiries, bookings and sales.",
    places: [
      { name: "City Centre", lat: 56.462, lon: -2.9707, label: "top" },
      { name: "Waterfront", lat: 56.4566, lon: -2.9672, label: "right" },
      { name: "Dundee Technology Park", lat: 56.4632, lon: -3.0405, label: "left" },
    ],
    boundary: "Dundee",
  },
  area: { name: "Dundee", type: "City" as const },
};
