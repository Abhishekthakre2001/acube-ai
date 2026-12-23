
export const HR_EMAIL = "careers@example.com"; // Replace with your actual hiring email

export type JobSection = {
  heading: string;
  items: string[];
};

export type Job = {
  team: string;
  title: string;
  exp: string;
  type: string;
  place: string;
  tags: string[];
  overview: string;
  closed: boolean;
  sections: JobSection[];
};

export type Reason = [string, string];
export type LifeItem = [string, string];

const list = (value: string): string[] =>
  value
    ? value.split("|").map((item) => item.trim()).filter(Boolean)
    : [];

const job = (
  team: string,
  title: string,
  exp: string,
  type: string,
  place: string,
  tags: string,
  overview: string,
  does: string,
  needs: string,
  good?: string,
  learn?: string,
  closed = false
): Job => {
  const sections: JobSection[] = [
    { heading: "Key responsibilities", items: list(does) },
    { heading: "Required skills", items: list(needs) },
    { heading: "Good to have", items: list(good ?? "") },
    { heading: "What you will learn", items: list(learn ?? "") },
  ].filter((section) => section.items.length > 0);

  return {
    team,
    title,
    exp,
    type,
    place,
    tags: list(tags),
    overview,
    closed,
    sections,
  };
};

export const reasons: Reason[] = [
  [
    "Work on Meaningful Technology",
    "Build real-world Data, Analytics, AI and Automation solutions that improve decisions and operational efficiency.",
  ],
  [
    "Continuous Learning & Growth",
    "Grow through hands-on projects, mentorship, certifications and emerging technologies.",
  ],
  [
    "Global Business Exposure",
    "Work with customers and partners across India and international markets.",
  ],
  [
    "Client & Consulting Exposure",
    "Join customer discussions, solution design, workshops and enterprise implementations.",
  ],
  [
    "Ownership-Driven Culture",
    "Contribute ideas, communicate openly and take responsibility for meaningful work.",
  ],
  [
    "Learn Beyond Your Role",
    "Collaborate across AI, Analytics, Engineering, Automation, Product and Business teams.",
  ],
  [
    "Connected & Engaging Workplace",
    "Learn together through knowledge sessions, innovation activities, hackathons and team events.",
  ],
];

export const life: LifeItem[] = [
  [
    "India AI Impact Summit",
    "Representing ideas with real-world impact",
  ],
  [
    "Partner Learning",
    "Staying close to the technology ecosystem",
  ],
  [
    "AI Impact Buildathon",
    "Building and learning on a national stage",
  ],
];

export const jobs: Job[] = [
  job(
    "Cloud & Engineering",
    "DevOps Engineer",
    "2–3 Years",
    "Full Time",
    "Nagpur / Hybrid",
    "CI/CD|Docker|Cloud|Linux|Infrastructure as Code",
    "Acube AI is looking for a DevOps Engineer with 2–3 years of experience to automate software delivery, manage cloud environments and improve the reliability, security and observability of enterprise applications and AI services.",
    "Build and maintain CI/CD pipelines for application and AI service deployments.|Manage cloud infrastructure, Linux environments and containerized workloads.|Automate infrastructure provisioning and configuration.|Implement monitoring, logging, alerting and incident response practices.|Maintain secure secrets, access controls and deployment configurations.|Support backups, disaster recovery and performance optimization.|Collaborate with engineering teams on reliable releases and troubleshooting.",
    "2–3 years of relevant DevOps or cloud engineering experience.|Hands-on Linux, Git, Docker and CI/CD experience.|Experience with Azure, AWS or another cloud platform.|Scripting skills in Bash or Python.|Understanding of networking, security and production troubleshooting.",
    "Terraform or other Infrastructure as Code tools.|Kubernetes and container orchestration.|GitHub Actions, Azure DevOps or Jenkins.|Experience supporting AI workloads and production observability."
  ),

  job(
    "Digital Marketing & SEO",
    "SEO Executive",
    "1–2 Years",
    "Full Time",
    "Nagpur · In Office",
    "SEO|AEO|GEO|On-Page SEO|Off-Page SEO|AI Tools",
    "Acube AI is looking for an in-office SEO Executive in Nagpur with 1–2 years of practical experience. The role requires an immediate joiner who can confidently manage multiple SEO projects, learn quickly and stay current with AEO, GEO, search-engine updates and emerging AI tools.",
    "Plan and execute SEO activities across multiple client and internal projects at the same time.|Perform keyword research, competitor analysis, content-gap analysis and search-intent mapping.|Implement and monitor on-page SEO, including metadata, internal linking, content structure and technical recommendations.|Execute ethical off-page SEO, link-building, citation and authority-development activities.|Track rankings, organic traffic, conversions and project-level SEO performance.|Prepare clear reports, action plans and updates for stakeholders.|Research and apply current AEO and GEO practices for AI-driven search experiences.|Use modern AI tools responsibly to improve SEO research, content workflows and analysis.",
    "1–2 years of hands-on SEO experience.|Practical on-page and off-page SEO knowledge.|Ability to manage multiple SEO projects and priorities simultaneously.|Strong learning capability and willingness to adapt to search changes.|Current understanding of AEO, GEO and relevant AI tools.|Immediate availability and ability to work from the Nagpur office.",
    "Google Search Console, Google Analytics and keyword research tools.|Technical SEO auditing and basic HTML understanding.|Local SEO, schema markup and content optimization experience."
  ),

  job(
    "Product Engineering",
    "Full Stack Engineer",
    "Relevant Experience",
    "Full Time",
    "Nagpur / Hybrid",
    "Node.js|Express.js|NestJS|PHP|Laravel|CodeIgniter",
    "Acube AI is looking for a Full Stack Engineer who can contribute across application architecture, backend engineering, databases, API integration and production delivery. The role suits an engineer comfortable working across modern Node.js and PHP ecosystems while collaborating on enterprise product engineering assignments.",
    "Design, build and maintain reliable web applications and backend services.|Develop REST APIs and integrate internal and third-party platforms.|Build solutions using Node.js with Express.js or NestJS and PHP with Laravel or CodeIgniter.|Model, query and optimize relational databases.|Implement authentication, authorization, validation and application security controls.|Write maintainable code, tests and technical documentation.|Troubleshoot application, integration and database issues.|Collaborate with product, frontend, cloud and DevOps teams throughout delivery.|Support deployment, monitoring and continuous improvement of production applications.",
    "Strong practical experience with Node.js, Express.js or NestJS.|Hands-on PHP experience using Laravel or CodeIgniter.|Database experience with MySQL, PostgreSQL or Microsoft SQL Server.|Sound API design, development and integration knowledge.|Understanding of Git, application security and structured debugging.|Ability to contribute across the full software delivery lifecycle.",
    "Cloud platform exposure on Azure, AWS or a comparable platform.|Docker, CI/CD and general DevOps exposure.|Frontend experience with a modern JavaScript framework.|Experience with enterprise integrations, queues, caching or microservices."
  ),

  job(
    "Sales & Business Development",
    "Lead Generation – Business Development Executive",
    "0–1 Year",
    "Full Time",
    "Nagpur / Hybrid",
    "Lead Generation|LinkedIn|Market Research|B2B Sales|Communication",
    "We are looking for an energetic and research-driven Lead Generation Executive to support Acube AI's business development initiatives. The role focuses on identifying potential customers, researching target companies, initiating outreach and creating qualified opportunities for our AI, Analytics, Automation and Product Engineering services.",
    "Identify potential customers across India and international markets.|Research companies, decision-makers, CXOs, IT Heads and Digital Transformation leaders.|Generate leads using LinkedIn, email, business directories, events and online research.|Maintain and update lead databases and CRM records.|Support email, LinkedIn and professional outreach campaigns.|Qualify leads based on industry, requirement, company size and opportunity.|Coordinate introductory meetings with the Business Development team.|Conduct competitor and market research.|Track outreach performance and follow-up status.|Support exhibitions, conferences and networking initiatives.",
    "Strong internet research and communication skills.|Understanding of B2B sales and lead generation.|Good written and verbal English.|Familiarity with LinkedIn.|Basic CRM and Excel / Google Sheets skills.|Ability to understand technology services.|Organized and target-oriented approach.",
    "LinkedIn Sales Navigator experience.|Lead generation tools.|IT services or SaaS exposure.|Cold email or LinkedIn outreach experience."
  ),

  job(
    "Business Development",
    "Business Development Executive",
    "2–3 Years",
    "Full Time",
    "Nagpur / Hybrid",
    "B2B Sales|Enterprise Sales|Proposals|CRM|Client Management",
    "Acube AI is looking for a Business Development Executive who can identify, develop and manage enterprise opportunities across Artificial Intelligence, Analytics, Automation and Product Engineering services.",
    "Generate and manage enterprise business opportunities.|Conduct discovery conversations with customers.|Understand customer challenges and map requirements to technology capabilities.|Build relationships with CXOs and IT leadership.|Prepare proposals, presentations and commercial offers.|Coordinate with technical and pre-sales teams.|Manage opportunities through the sales cycle.|Maintain CRM pipeline and forecasts.|Participate in conferences and B2B meetings.|Identify partnerships and new markets.",
    "2–3 years of B2B technology sales experience.|Strong communication and presentation skills.|Experience preparing business proposals.|Understanding of sales pipelines.|Strong follow-up and negotiation ability.|CRM experience.",
    "Artificial Intelligence and Generative AI.|Analytics, Power BI and Automation.|Computer Vision and Product Engineering."
  ),

  job(
    "Data & AI / Pre-Sales",
    "Pre-sales Solution Architect (Data & AI)",
    "4–5 Years",
    "Full Time",
    "Nagpur / Hybrid",
    "Generative AI|Solution Architecture|Data Platforms|RAG|Pre-Sales",
    "Work closely with customers, Business Development and engineering teams to design technically feasible, commercially viable and outcome-driven Data & AI solutions.",
    "Participate in technical discovery discussions.|Understand business processes and technical environments.|Translate requirements into AI and Data solution architectures.|Create architecture diagrams and workflows.|Prepare technical proposals and solution decks.|Support Proof of Concept planning and conduct technical presentations.|Estimate solution scope and implementation effort.|Evaluate LLM, RAG, Computer Vision, OCR, analytics and automation use cases.|Support enterprise RFP and RFQ responses.|Define cloud and on-premise infrastructure requirements.",
    "4–5 years in technical pre-sales, solution engineering or AI/Data consulting.|AI/ML fundamentals and Generative AI understanding.|RAG architecture, Computer Vision and OCR understanding.|APIs, databases and data-platform knowledge.|Cloud and on-premise deployment knowledge.|Strong presentation and documentation skills.",
    "Python, OpenAI / Azure OpenAI and Llama / Qwen.|LangChain / LlamaIndex and vector databases.|Power BI, Microsoft Fabric, Azure / AWS and Docker.|PostgreSQL and SAP / ERP integration."
  ),

  job(
    "Engineering / AI",
    "AI-First Backend Engineer",
    "2–3 Years",
    "Full Time",
    "Nagpur / Hybrid",
    "Python|FastAPI|LLM|RAG|PostgreSQL",
    "Acube AI is looking for an AI-First Backend Engineer to build intelligent enterprise applications where AI becomes part of the core backend architecture. We are looking for engineers who think AI-first—not developers who simply add an AI API to an existing application.",
    "Develop scalable backend APIs and integrate LLMs and AI models.|Build RAG pipelines, AI agents and document ingestion systems.|Integrate enterprise APIs and work with relational and vector databases.|Implement RBAC, authentication and API security.|Design scalable backend architectures and asynchronous processing pipelines.|Implement logging and monitoring.|Optimize AI latency and token consumption.|Containerize applications and deploy production services.",
    "2–3 years of backend experience.|Python and FastAPI / Django / Flask.|REST APIs and PostgreSQL.|Git and Docker.|Authentication and API security.|Strong debugging ability.|LLM APIs, prompt engineering, RAG and embeddings.|Vector databases, tool calling, structured outputs and AI agents.",
    "LangChain, LlamaIndex, Redis and Celery.|Azure / AWS and open-source LLM deployment.|MCP, Multi-Agent Systems and CI/CD."
  ),

  job(
    "AI Engineering",
    "AI Engineer",
    "2+ Years",
    "Full Time",
    "Nagpur / Hybrid",
    "Python|LLM|RAG|APIs",
    "Work with the Acube AI engineering team to design, build and deploy dependable AI capabilities for enterprise workflows, knowledge and operations.",
    "Build and evaluate LLM, RAG and machine-learning applications.|Develop secure APIs and integrate enterprise data sources.|Support testing, deployment, monitoring and continuous improvement.",
    "2+ years of relevant engineering experience.|Strong Python and API development skills.|Experience with LLMs, RAG or machine learning.|Understanding of databases and production deployment.",
    "Cloud platforms, containers and vector databases.|Enterprise integration and responsible AI practices."
  ),

  job(
    "AI Engineering",
    "Forward Deployed Engineer",
    "Early Career",
    "Full Time",
    "Nagpur",
    "",
    "The Forward Deployed Engineer works at the intersection of customers, engineering and Artificial Intelligence. Instead of working only on isolated development tasks, the engineer will help understand real customer problems, quickly prototype solutions, integrate AI technologies and support deployment into enterprise environments.",
    "Work with customers and engineering teams.|Understand business and operational problems.|Build prototypes and Proofs of Concept.|Integrate APIs, databases and AI models.|Develop backend services and work with Generative AI and RAG.|Assist AI agent development.|Analyze enterprise datasets and documents.|Support deployments and troubleshoot integrations.|Prepare technical documentation.|Convert customer feedback into improvements.",
    "Programming fundamentals and Python.|APIs and database fundamentals.|Git and structured problem-solving.|Ability to learn quickly.|Good communication.",
    "FastAPI, Flask / Django and JavaScript.|SQL, PostgreSQL, LLM APIs and prompt engineering.|RAG, Docker, Linux and cloud fundamentals.",
    "How enterprise problems become technical solutions.|Rapid prototyping with production-aware engineering.|Customer discovery, integration and deployment practices.",
    true
  ),

  job(
    "Founder’s Office / Strategy",
    "Founder’s Office Intern",
    "Intern / Fresher",
    "Internship",
    "Nagpur",
    "",
    "Work directly with Abhishek Pophali, Sales and Marketing Head, and Akash Kirtane, Technology and Operations Head, at Acube AI. This opportunity offers hands-on exposure to entrepreneurship, leadership, enterprise connections and business development, including opportunities to travel with the founders for customer meetings, industry events and business engagements as required. Acube AI is looking for a Founder’s Office Intern to work closely with the founders on strategic initiatives across business development, market research, partnerships, AI initiatives, operations and growth. This cross-functional position provides exposure to how a growing Data & AI company identifies opportunities, develops enterprise partnerships and transforms ideas into execution. Ideal for someone interested in technology, AI, strategy, business and entrepreneurship who wants exposure beyond a single functional role.",
    "Work directly with Abhishek Pophali (Sales and Marketing Head) and Akash Kirtane (Technology and Operations Head) on strategic initiatives.|Accompany the founders for customer meetings, networking, industry events and work-related travel as required.|Research AI technologies and market opportunities.|Identify potential customers and partnerships.|Prepare business presentations and executive summaries.|Support enterprise proposals and capability decks.|Conduct competitive and industry research.|Support customer meetings and B2B events.|Track strategic opportunities and follow-ups.|Support new product and solution research.|Coordinate across AI, Engineering, Sales and Operations teams.|Research international expansion opportunities.|Evaluate potential AI use cases and business models.|Prepare meeting notes, action items and support special projects.",
    "Strong research ability and analytical thinking.|Excellent communication and presentation skills.|PowerPoint and Excel / Google Sheets.|Ability to understand technology and business.|Structured problem solving and high ownership.|Ability to manage multiple initiatives.",
    "Generative AI and ChatGPT / Claude / Gemini.|B2B technology exposure and LinkedIn / Sales Navigator.|Market research and analytics exposure.|Interest in startups and entrepreneurship.",
    "Entrepreneurship and leadership through direct mentorship from both founders.|Building professional connections and understanding enterprise relationships.|Practical business exposure through meetings, events and work-related travel with the founders.|How strategy moves from research to execution.|Enterprise partnerships, proposals and market development.|Cross-functional operations inside a Data & AI company.",
    true
  ),

  job(
    "AI Engineering",
    "AI Engineer Intern",
    "Intern / Fresher",
    "Internship",
    "Nagpur",
    "",
    "Learn through hands-on contribution to applied AI prototypes and enterprise use cases alongside experienced engineering and delivery teams.",
    "Support data preparation, research and AI prototyping.|Assist with Python services, testing and technical documentation.|Learn from feedback and contribute to team delivery.",
    "Python programming fundamentals.|Interest in AI, LLMs and data engineering.|Problem-solving and learning mindset.|Clear written and verbal communication.",
    "APIs, SQL, Git and basic cloud concepts.|Academic or personal AI projects.",
    "Applied AI engineering practices.|How enterprise requirements become working solutions.",
    true
  ),
];
