/** Oxford SEO page content (/seo-oxford), from the SEO brief. Shapes and section kinds: ./types */

import { WHATSAPP_HREF } from "@/lib/homepageData";
import type { SeoLocation } from "./types";

export const oxfordSeo: SeoLocation = {
  slug: "oxford",
  city: "Oxford",
  path: "/seo-oxford",
  canonical: "https://www.restorefine.co.uk/seo-oxford",
  title: "SEO Services Oxford | RestoRefine",
  description: "Call 0141 483 5850 for SEO services in Oxford from a Glasgow-based agency offering local SEO, website improvements and search-led strategies for enquiries.",
  h1: "SEO Services for Oxford Businesses",
  intro: [
    "Reach more potential customers searching for your services with RestoRefine's strategic SEO. We're a Glasgow-based growth marketing agency helping businesses targeting Oxford improve search visibility, attract relevant website traffic and generate more enquiries.",
    "Whether you want to win more local customers in Oxford or reach specialist buyers searching beyond the city, we shape your SEO strategy around the audiences you want to reach and the business opportunities you want to pursue.",
  ],
  introCtas: [
    {
      kind: "enquire",
      label: "Enquire Now",
      href: "/enquire-now",
    },
    {
      kind: "whatsapp",
      label: "Chat on WhatsApp",
      href: WHATSAPP_HREF,
    },
  ],
  sections: [
    {
      kind: "services",
      heading: "Our SEO Services for Oxford Businesses",
      id: "our-seo-services-for-oxford-businesses",
      body: [
        "We help Oxford-focused businesses strengthen their organic search presence through tailored SEO strategies, combining the right technical, on-page, content and off-page activities to reach relevant audiences. Each approach is shaped around your website, competitors and target market, with a clear focus on supporting your business goals.",
      ],
      items: [
        {
          title: "Local SEO",
          body: [
            "We help businesses serving Oxford improve their visibility when potential customers search online for the products and services they offer. This includes optimising eligible Google Business Profiles and strengthening your presence across map packs and local organic listings. While proximity can influence which businesses appear in map results, organic rankings also depend on factors such as search relevance, website content and overall SEO performance.",
          ],
          points: [
            {
              title: "Google Business Profile Optimisation",
              body: [
                "Optimise accurate business details and relevant categories for eligible businesses.",
              ],
            },
            {
              title: "Google Maps Visibility",
              body: [
                "Review relevance and prominence within genuine service areas; proximity remains a ranking consideration.",
              ],
            },
            {
              title: "Local Keyword Targeting",
              body: [
                "Map relevant Oxford and wider-market searches to suitable pages according to actual service coverage.",
              ],
            },
            {
              title: "Local Citations",
              body: [
                "Audit and correct business details on relevant directories where needed.",
              ],
            },
          ],
        },
        {
          title: "Technical SEO",
          body: [
            "We assess how effectively search engines can access, understand and index your website, while ensuring prospective customers can navigate and use it without unnecessary friction. Rather than treating every technical issue as equally important, we prioritise faults that could prevent key commercial pages from being discovered, weaken their search performance or disrupt the journey towards an enquiry.",
          ],
          points: [
            {
              title: "Crawlability and Indexing",
              body: [
                "Identify crawl restrictions, unwanted exclusions and conflicting indexing signals.",
              ],
            },
            {
              title: "Website Structure",
              body: [
                "Review navigation, internal pathways and URL organisation.",
              ],
            },
            {
              title: "Website Performance",
              body: [
                "Assess loading, responsiveness and mobile usability on important pages.",
              ],
            },
            {
              title: "Structured Data",
              body: [
                "Assess and validate relevant markup where appropriate.",
              ],
            },
          ],
        },
        {
          title: "On-Page SEO",
          body: [
            "We optimise important website pages to align more closely with the intent behind relevant customer searches. This means making each page more relevant to the services it represents, presenting information clearly for both search engines and prospective customers, and strengthening connections between related pages. The aim is to help the right pages appear for the intended searches while making it easier for potential customers to explore your services.",
          ],
          points: [
            {
              title: "Keyword Mapping",
              body: [
                "Assign search intents to the most relevant existing or proposed pages.",
              ],
            },
            {
              title: "Search Metadata",
              body: [
                "Write accurate titles and descriptions aligned with each page's purpose.",
              ],
            },
            {
              title: "Website Content Optimisation",
              body: [
                "Improve service information and address relevant customer questions.",
              ],
            },
            {
              title: "Internal Linking",
              body: [
                "Connect related pages with descriptive, contextual links.",
              ],
            },
          ],
        },
        {
          title: "SEO Content Strategy",
          body: [
            "We identify where your website content needs to be strengthened, which existing pages could better address customer searches and where new supporting content is justified by search demand. Our focus is on building a purposeful content strategy rather than creating pages for the sake of volume. We plan topics, priorities, and optimisation opportunities, and scope and agree any new SEO copywriting separately where required.",
          ],
          points: [
            {
              title: "Keyword Research",
              body: [
                "Assess relevant search demand, competition and commercial intent.",
              ],
            },
            {
              title: "Search Intent Analysis",
              body: [
                "Determine the page type and information that each search requires.",
              ],
            },
            {
              title: "Content Gap Analysis",
              body: [
                "Identify missing information based on customer needs and competing pages.",
              ],
            },
            {
              title: "Content Planning",
              body: [
                "Prioritise existing page improvements and new content with distinct purposes.",
              ],
            },
          ],
        },
        {
          title: "Link Building",
          body: [
            "We help strengthen your website's authority through relevant external references that support its credibility within your industry. Rather than pursuing links simply for volume, we assess potential opportunities based on their legitimacy and value to your website. This may include relevant industry directories, business listings, outreach and other appropriate link-building opportunities, with the approach guided by your website's needs and competitive landscape.",
          ],
          points: [
            {
              title: "Backlink Profile Assessment",
              body: [
                "Review existing referring domains, link relevance and potential risks.",
              ],
            },
            {
              title: "Relevant Link Opportunities",
              body: [
                "Identify legitimate outreach and editorial opportunities relevant to the business.",
              ],
            },
          ],
        },
        {
          title: "AI Search Optimisation",
          body: [
            "We apply SEO principles to help your business become easier for AI-powered search experiences to understand and reference. This involves making business information accurate, service details clear and website content structured for relevant questions. Rather than treating AI search as entirely separate from SEO, we approach it as an extension of building a strong, relevant and well-structured organic search presence.",
          ],
          points: [
            {
              title: "Answer Engine Optimisation (AEO)",
              body: [
                "Present clear, accurate answers to relevant customer questions.",
              ],
            },
            {
              title: "Generative Engine Optimisation (GEO)",
              body: [
                "Improve the accuracy and clarity of business and service information; AI mentions are not guaranteed.",
              ],
            },
          ],
        },
        {
          title: "SEO Strategy",
          body: [
            "We build SEO strategies around your business objectives, audience and the opportunities identified through intensive research and website analysis. For businesses focused on attracting Oxford customers, this may mean prioritising local search visibility and service-area relevance. For those targeting specialist buyers across wider markets, the focus may shift towards industry-specific service content and broader organic reach. Each strategy establishes clear priorities rather than relying on a one-size-fits-all approach.",
          ],
          points: [
            {
              title: "SEO Audit",
              body: [
                "Assess current performance, technical health, content and authority.",
              ],
            },
            {
              title: "Competitor Analysis",
              body: [
                "Review competitors for relevant Oxford and wider-market searches according to the intended audience.",
              ],
            },
            {
              title: "SEO Roadmap",
              body: [
                "Prioritise actions by commercial value, effort and available resources.",
              ],
            },
            {
              title: "SEO Consultancy",
              body: [
                "Provide guidance on priorities, implementation and performance measurement within the agreed scope.",
              ],
            },
          ],
        },
      ],
      faqs: [],
      ctas: [
        {
          kind: "enquire",
          label: "Enquire Now",
          href: "/enquire-now",
        },
      ],
      form: false,
      placeholders: [],
    },
    {
      kind: "challenges",
      heading: "SEO Challenges Oxford Businesses Face",
      id: "seo-challenges-oxford-businesses-face",
      body: [
        "Oxford businesses across industries compete for different audiences and search opportunities. While some struggle to stand out in local searches, others need to reach specialist buyers beyond the city. Common challenges include competing with established brands, attracting traffic, and giving potential customers a clear reason to choose them.",
      ],
      items: [
        {
          title: "Low Visibility in Oxford Local Searches",
          body: [
            "When your business struggles to appear in relevant local searches, nearby customers may find competitors first, reducing your chances of being discovered and considered when they're actively looking for the products or services you offer.",
          ],
          points: [],
        },
        {
          title: "Difficulty Reaching Specialist Buyers",
          body: [
            "Businesses offering specialised services may attract general website traffic while missing searches from buyers with specific requirements, limiting opportunities to connect with prospects who have a clearer need and stronger intention to enquire or purchase.",
          ],
          points: [],
        },
        {
          title: "Generic Service Page Content",
          body: [
            "Service pages that rely on broad descriptions, vague benefits and limited examples make it harder for visitors to compare your offering, understand who it suits and determine whether you serve their location.",
          ],
          points: [],
        },
        {
          title: "Poor Mobile Website Experience",
          body: [
            "Slow-loading pages, difficult navigation and poorly presented service information can frustrate or make visitors leave, making it harder to compare providers, find essential details and complete an enquiry, leaving fewer opportunities to convert mobile traffic.",
          ],
          points: [],
        },
        {
          title: "Limited Customer Trust Signals",
          body: [
            "When your website lacks clear service details, relevant project examples or accessible customer reviews, prospective buyers have less evidence to assess your experience and reliability, making them more hesitant to shortlist your business or submit an enquiry.",
          ],
          points: [],
        },
        {
          title: "Unclear Organic Enquiry Performance",
          body: [
            "Without reliable tracking of enquiries, calls and other meaningful actions from organic search, businesses struggle to identify which pages and search terms generate genuine interest, making it difficult to judge SEO's contribution to new business.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "benefits",
      heading: "Benefits of SEO for Oxford Businesses",
      id: "benefits-of-seo-for-oxford-businesses",
      body: [
        "A strong organic search presence can help Oxford businesses reach potential customers at different stages of the buying journey, from researching specialist services to comparing providers and making enquiries. By attracting more relevant search traffic and making your offering easier to discover, SEO creates opportunities to build brand awareness, earn customer consideration and generate enquiries beyond reliance on paid advertising alone.",
      ],
      items: [
        {
          title: "Reach Customers Searching for Your Services",
          body: [
            "SEO puts your business in front of people actively searching for the services you provide, helping you reach potential customers beyond existing brand awareness and compete for attention at the moment they're comparing options or looking for a provider.",
          ],
          points: [],
        },
        {
          title: "Attract More Relevant Website Visitors",
          body: [
            "By aligning your website with the intent behind your target customers' searches, SEO helps attract visitors looking for the specific services, solutions or expertise you offer, making each visit more relevant to your business and more likely to lead to an enquiry.",
          ],
          points: [],
        },
        {
          title: "Generate More Business Enquiries",
          body: [
            "When relevant visitors land on informative service pages with clear next steps, they have a stronger reason to get in touch, creating more opportunities to turn organic traffic into qualified calls, bookings and form enquiries.",
          ],
          points: [],
        },
        {
          title: "Improve Local Business Discovery",
          body: [
            "Stronger local search visibility can help businesses genuinely serving Oxford reach nearby customers looking for relevant products or services, making it easier for potential buyers to discover, evaluate and contact them when a local need arises.",
          ],
          points: [],
        },
        {
          title: "Reach Specialist Service Buyers",
          body: [
            "Detailed, service-specific pages can help your business appear for more precise searches from buyers researching particular solutions or industry expertise, connecting you with prospects actively comparing providers rather than simply looking for a nearby business.",
          ],
          points: [],
        },
        {
          title: "Support Longer-Term Organic Visibility",
          body: [
            "Ongoing SEO helps keep your website relevant and accessible as customer search behaviour, service expectations and competitors evolve, giving your business a stronger foundation for maintaining visibility and attracting potential customers over time.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "process",
      heading: "Our SEO Process for Oxford Businesses",
      id: "our-seo-process-for-oxford-businesses",
      body: [
        "Our RESTO process gives each SEO engagement a clear direction, from understanding your business and evaluating its search opportunities to implementing the right improvements and reviewing performance. We adapt each stage to your website, target market and priorities, so the work reflects your business needs rather than a checklist.",
      ],
      items: [
        {
          title: "Reach Out",
          body: [
            "We start by understanding your business, offerings, the customers you want to reach and the areas you genuinely serve. For Oxford-focused businesses, this means identifying whether you want to attract local customers, reach specialist buyers across wider markets or both. We also establish your commercial objectives to ensure subsequent keyword research and SEO decisions support the right opportunities.",
          ],
          points: [],
        },
        {
          title: "Evaluate",
          body: [
            "We assess your existing organic search performance, review how competitors appear for relevant Oxford and wider-market searches, and examine how effectively search engines and potential customers can access your website. This helps identify gaps in important service pages, missed search opportunities and issues that may be limiting your visibility.",
          ],
          points: [],
        },
        {
          title: "Strategize",
          body: [
            "We turn the research and evaluation findings into a prioritised SEO plan based on your business objectives, potential commercial value and available resources. Whether the focus is improving visibility for Oxford-based searches or reaching specialist buyers across wider markets, we identify which actions deserve attention first and establish a practical direction for the campaign.",
          ],
          points: [],
        },
        {
          title: "Transform",
          body: [
            "We put the agreed SEO strategy into action, carrying out the technical, local, on-page and authority-building improvements included in your engagement. This may involve improving important service pages, addressing search accessibility issues or strengthening local visibility for businesses serving Oxford. Each activity is guided by the agreed priorities and scope of work.",
          ],
          points: [],
        },
        {
          title: "Optimize",
          body: [
            "We review meaningful performance indicators, including organic search visibility, relevant website traffic and customer enquiries, to understand how your SEO activity is contributing to business objectives. These insights help identify what is working, where further improvements are needed and which opportunities should shape the next stage of your SEO strategy.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "reviews",
      heading: "Client Reviews",
      id: "client-reviews",
      body: [],
      items: [],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: ["Google Reviews"],
    },
    {
      kind: "why",
      heading: "Why Choose RestoRefine for SEO in Oxford?",
      id: "why-choose-restorefine-for-seo-in-oxford",
      body: [
        "RestoRefine combines SEO expertise with a wider growth marketing approach, helping Oxford-focused businesses connect search visibility with their broader commercial goals. We also provide direct founder involvement and a connected approach to services such as web development, branding and paid advertising when they support your wider growth plans.",
      ],
      items: [
        {
          title: "Glasgow-Based Agency Serving UK Businesses",
          body: [
            "Based in Glasgow, RestoRefine works with businesses across the UK, including those based in Oxford. Our approach brings strategic SEO and growth marketing support to businesses beyond our home city, without requiring a local Oxford office, bringing together strategic planning and practical delivery wherever your business operates.",
          ],
          points: [],
        },
        {
          title: "Commercially Focused SEO Planning",
          body: [
            "We focus on helping your business reach people actively looking for the services you provide, attract visitors who are more likely to become customers and create clearer paths from search discovery to genuine enquiries.",
          ],
          points: [],
        },
        {
          title: "Connected Website Capabilities",
          body: [
            "When improving search performance also requires changes to website structure, functionality or navigation, our web development capabilities help connect SEO strategy with the site improvements needed to make it easier for customers to explore your services.",
          ],
          points: [],
        },
        {
          title: "AI Search Optimisation",
          body: [
            "Our AEO and GEO capabilities extend our SEO approach to AI-powered search, helping make your business information, services and expertise clearer and easier for search systems to understand.",
          ],
          points: [],
        },
        {
          title: "Performance Measurement",
          body: [
            "We look beyond keyword rankings to understand how organic search contributes to relevant website traffic, customer engagement and business enquiries, using analytics to assess performance and guide future SEO decisions.",
          ],
          points: [],
        },
        {
          title: "Real Client Work",
          body: [
            "Our portfolio showcases examples of branding, website development and marketing work across different industries. These projects illustrate our wider capabilities and should not be treated as evidence of specific SEO results.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [
        {
          kind: "enquire",
          label: "Enquire Now",
          href: "/enquire-now",
        },
        {
          kind: "whatsapp",
          label: "Chat on WhatsApp",
          href: WHATSAPP_HREF,
        },
      ],
      form: false,
      placeholders: [],
    },
    {
      kind: "industries",
      heading: "Industries We Serve in Oxford",
      id: "industries-we-serve-in-oxford",
      body: [
        "We work with Oxford businesses across hospitality, lifestyle, leisure and professional services industry groups, tailoring SEO strategies to their offerings, customer search behaviour and commercial priorities. Whether customers are comparing providers, researching specialist solutions or looking for nearby businesses, we focus on helping each brand reach the audiences most relevant to its offering.",
      ],
      items: [
        {
          title: "Hospitality and Restaurants",
          body: [
            "We help restaurants, venues and hospitality businesses improve their visibility when Oxford residents and visitors search for places to eat, stay or book an experience. By making venue details, menus, services and booking information easier to find, we help businesses reach potential customers who are actively choosing where to spend and make a reservation.",
          ],
          points: [],
        },
        {
          title: "Sport and Leisure",
          body: [
            "We help Oxford sport and leisure businesses reach people searching for local activities, fitness facilities, classes and memberships. By targeting relevant searches within their actual service areas and customer catchments, we help connect businesses with potential members and customers actively looking to book sessions, join programmes or access facilities.",
          ],
          points: [],
        },
        {
          title: "Lifestyle Brands",
          body: [
            "We help lifestyle businesses improve their visibility across relevant category and product-related searches, making it easier for potential customers in Oxford to discover what they offer. By aligning website content with how people research, compare and shop for products, we create more opportunities to attract relevant visitors and turn product interest into purchases or enquiries.",
          ],
          points: [],
        },
        {
          title: "Professional Services",
          body: [
            "We help professional service firms targeting Oxford customers appear for searches related to their specific expertise and services. By making service information, experience and relevant credentials easier to discover, we help prospective clients compare providers, assess suitability and build confidence before making an enquiry, particularly when decisions involve longer research and consideration.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "stages",
      heading: "Businesses We Work With in Oxford",
      id: "businesses-we-work-with-in-oxford",
      body: [
        "Whether you're introducing a new business to the Oxford market, growing an existing customer base or competing with established providers, your SEO priorities will differ. We tailor the scope of work to your business's maturity, current search visibility and commercial objectives, focusing on the opportunities most relevant to your growth stage.",
      ],
      items: [
        {
          title: "New Businesses",
          body: [
            "For businesses entering the Oxford market, we focus on building a strong search foundation before expanding their website. This includes creating clear service pages, making essential business information accessible and ensuring search engines can understand what you offer and who you serve. The priority is to establish visibility for your core services before targeting a wider range of searches.",
          ],
          points: [],
        },
        {
          title: "Growing Businesses",
          body: [
            "For businesses looking to expand their reach in Oxford and beyond, we focus on improving underperforming service pages, addressing gaps in existing search visibility and identifying new keyword opportunities that align with evolving customer demand. This helps build on your existing SEO foundations while creating more ways for potential customers to discover your services and create more opportunities for qualified enquiries.",
          ],
          points: [],
        },
        {
          title: "Established Businesses",
          body: [
            "For established businesses serving Oxford and wider markets, we focus on protecting valuable search visibility while adapting to changing demand. By updating outdated service pages and refining keyword targeting as your offerings or customer markets evolve, we help maintain visibility for existing services and capture new opportunities without losing sight of the searches already bringing potential customers to your website.",
          ],
          points: [],
        },
      ],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "know",
      heading: "Oxford Search Landscape",
      id: "oxford-search-landscape",
      body: [
        "Oxford combines local consumer demand with a knowledge-intensive economy built around universities, research, healthcare, technology and professional services, alongside a substantial visitor market. This creates distinct search behaviours: residents and visitors looking for nearby restaurants, venues and service providers, and specialist buyers researching specific expertise or solutions across wider markets. Effective SEO needs to account for both, targeting local discovery and commercially relevant specialist searches according to each business's audience and service reach.",
      ],
      items: [],
      faqs: [],
      ctas: [],
      form: false,
      placeholders: [],
    },
    {
      kind: "resources",
      heading: "SEO Resources for Oxford Businesses",
      id: "seo-resources-for-oxford-businesses",
      body: [],
      items: [],
      faqs: [
        {
          question: "How Much Do SEO Services Cost in Oxford?",
          answer: [
            "SEO costs depend on the work your website needs, the competitiveness of your target searches and the level of ongoing support required. Technical issues, content improvements, local SEO and wider optimisation needs can all affect the scope of a proposal. RestoRefine determines the recommended work around your website and business objectives rather than applying a fixed package.",
          ],
        },
        {
          question: "How Long Does SEO Take to Show Results?",
          answer: [
            "SEO takes time, and the timeline varies depending on your website's condition, competition and the improvements implemented. Some technical changes can be completed relatively quickly, but search engines need time to process changes and measurable improvements in visibility, traffic and enquiries may take longer. SEO is an ongoing process rather than a one-time fix.",
          ],
        },
        {
          question: "Do I Need an SEO Agency Based in Oxford?",
          answer: [
            "No. What matters is finding an agency with the right SEO capabilities, clear communication and an understanding of your target market. RestoRefine is based in Glasgow and works with businesses across the UK, including those targeting customers in Oxford.",
          ],
        },
        {
          question: "Should My Business Target Local or National SEO?",
          answer: [
            "That depends on where your customers are. If you serve customers in Oxford or its surrounding areas, local SEO can help improve your visibility in relevant local searches. If you provide services across the UK, broader SEO targeting may be more appropriate. Businesses serving both markets can combine the two.",
          ],
        },
        {
          question: "Is SEO Still Relevant With AI Search?",
          answer: [
            "Yes. Traditional search results remain important, while AI-powered search creates additional ways for people to discover businesses and services. Strong SEO foundations, clear service information and useful, accurate content can support visibility across both conventional and AI-assisted search experiences, although AI recommendations cannot be guaranteed.",
          ],
        },
        {
          question: "Can SEO Improve My Existing Website Without a Rebuild?",
          answer: [
            "Yes. If your website has suitable foundations, targeted improvements to technical performance, page content, navigation and search relevance may be enough. A rebuild is only worth considering when significant structural, functional or usability issues cannot be addressed effectively through smaller changes.",
          ],
        },
      ],
      ctas: [],
      form: false,
      placeholders: ["existing resource links", "FAQs", "Blogs", "Case Studies"],
    },
    {
      kind: "start",
      heading: "Discuss SEO for Your Oxford Business",
      id: "discuss-seo-for-your-oxford-business",
      body: [
        "Want to reach more customers searching for your services in Oxford or attract specialist buyers across wider markets? Tell us about your business, share your website and outline the search challenges you're facing. We'll discuss your goals, current challenges and the SEO opportunities worth exploring to help move your business forward.",
        "Get in touch with RestoRefine to start the conversation.",
      ],
      items: [],
      faqs: [],
      ctas: [
        {
          kind: "enquire",
          label: "Enquire Now",
          href: "/enquire-now",
        },
        {
          kind: "whatsapp",
          label: "Chat on WhatsApp",
          href: WHATSAPP_HREF,
        },
      ],
      form: true,
      placeholders: [],
    },
  ],
  closingCtas: [],
};
