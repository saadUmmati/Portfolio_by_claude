import type { GalleryImage } from "./experience";

export interface ServiceFaq {
  question: string;
  answer: string;
}

export interface Service {
  slug: string;
  category: string;
  emoji: string;
  title: string;
  shortDescription: string;
  longDescription: string;
  tags: string[];
  whatsIncluded: string[];
  deliveryDays: number; // 0 = ongoing engagement, not a fixed delivery
  revisions: string;
  faqs: ServiceFaq[];
  gallery: GalleryImage[];
}

export const services: Service[] = [
  {
    slug: "custom-ai-chatbot-development",
    category: "🧠 AI Agents & Automation",
    emoji: "💬",
    title: "Custom AI Chatbot Development",
    shortDescription: "A chatbot grounded in your actual data, deployed where your customers already are.",
    longDescription: "A conversational AI assistant built on retrieval-augmented generation so it answers from your real documentation, product data, or knowledge base — not a generic model guessing. Deployed to web, WhatsApp, or Slack.",
    tags: ["Chatbots", "RAG", "LLMs"],
    whatsIncluded: ["RAG setup over your documents/data", "Deployment to web, WhatsApp, or Slack", "Escalation logic for when it should hand off to a human", "Basic conversation analytics"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "How is this different from a generic chatbot widget?", answer: "It's grounded in your actual data via RAG, so answers come from your documentation, not a generic model's guesswork — and it knows when to escalate to a human instead of guessing." },
      { question: "Which platforms can it deploy to?", answer: "Most commonly a website widget, WhatsApp, or Slack — happy to scope a different channel if that fits your use case better." },
    ],
    gallery: [
      { label: "Chatbot conversation flow", src: "/images/gallery/chatbot-conversation-flow.jpg" },
    ],
  },

  {
    slug: "multi-step-autonomous-agents",
    category: "🧠 AI Agents & Automation",
    emoji: "🧩",
    title: "Multi-Step Autonomous Agent Systems",
    shortDescription: "Agents that plan, call tools, and complete multi-step tasks — not just answer questions.",
    longDescription: "Built with LangGraph-style graph orchestration rather than a single prompt loop, so the agent's state, branching, and retries are explicit and debuggable, not hidden inside a chat transcript.",
    tags: ["AI Agents", "LangGraph", "Automation"],
    whatsIncluded: ["Graph-based agent architecture (state, branching, retries)", "Tool/API integrations the agent can call", "Error handling for failed steps", "Full documentation of the agent's decision flow"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "What counts as a 'multi-step' task here?", answer: "Anything requiring more than a single lookup-and-respond — e.g. checking an order, deciding next action based on what it finds, then calling a second tool to complete the task." },
      { question: "How do you prevent the agent from doing something wrong?", answer: "Explicit branching and bounded retries in the graph, plus human-in-the-loop checkpoints for any high-stakes action." },
    ],
    gallery: [
      { label: "Agent tool-calling diagram", src: "/images/gallery/agent-tool-calling-diagram.jpg" },
    ],
  },

  {
    slug: "rag-implementation",
    category: "🧠 AI Agents & Automation",
    emoji: "📚",
    title: "RAG (Retrieval-Augmented Generation) Implementation",
    shortDescription: "Ground an LLM in your real documents, product data, or knowledge base.",
    longDescription: "Retrieval pipeline setup — embedding your data, indexing it, and connecting retrieval to generation — so answers are grounded in your actual content instead of the model's training data.",
    tags: ["RAG", "Embeddings", "LLMs"],
    whatsIncluded: ["Document ingestion & chunking strategy", "Embedding + vector index setup", "Retrieval tuned for your content type", "Grounding checks to reduce hallucination"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "What data sources can this work with?", answer: "PDFs, docs, help center articles, structured data — most text-based sources can be indexed for retrieval." },
      { question: "Does this eliminate hallucination completely?", answer: "It significantly reduces it by grounding answers in real content, but a separate grounding-check step is worth adding for anything high-stakes." },
    ],
    gallery: [
      { label: "RAG", src: "/images/gallery/rag-implementation.jpg" },
    ],
  },

  {
    slug: "llm-fine-tuning-prompt-engineering",
    category: "🧠 AI Agents & Automation",
    emoji: "🎯",
    title: "LLM Fine-Tuning & Prompt Engineering",
    shortDescription: "Consistent tone, format, and behavior at volume — beyond what prompting alone reliably holds.",
    longDescription: "For tasks needing a specific structured output or tone held consistently at high volume, or a smaller fine-tuned model that can match a larger one's quality for a narrow task at a fraction of the cost.",
    tags: ["Fine-Tuning", "Prompt Engineering", "LLMs"],
    whatsIncluded: ["Dataset preparation for fine-tuning", "Fine-tuning run + evaluation", "Prompt engineering for the surrounding system", "Structured output validation"],
    deliveryDays: 12,
    revisions: "3 revisions",
    faqs: [
      { question: "Do I need fine-tuning, or is prompting enough?", answer: "Most 'the model doesn't know X' problems are solved by RAG, not fine-tuning. Fine-tuning earns its cost for consistent behavior/format at high volume — happy to assess which fits your case." },
      { question: "What model providers do you fine-tune on?", answer: "Depends on the task — I'll recommend the right provider and model size based on your volume and budget." },
    ],
    gallery: [
      { label: "LLM fine-tuning & prompt engineering", src: "/images/gallery/llm-fine-tuning-prompt-engineering.jpg" },
    ],
  },

  {
    slug: "workflow-automation-n8n-zapier-make",
    category: "🧠 AI Agents & Automation",
    emoji: "🔗",
    title: "n8n / Zapier / Make Workflow Automation",
    shortDescription: "Connect your tools and remove repetitive manual work, on whichever platform actually fits.",
    longDescription: "Automation builds across n8n, Zapier, or Make depending on complexity, data sensitivity, and who'll maintain it — not a one-size-fits-all default.",
    tags: ["n8n", "Zapier", "Make", "Automation"],
    whatsIncluded: ["Platform recommendation based on your actual needs", "Multi-step workflow build with error handling", "Tool/API integrations", "Documentation your team can maintain"],
    deliveryDays: 7,
    revisions: "3 revisions",
    faqs: [
      { question: "Which platform will you use for my project?", answer: "Depends on complexity and whether AI is core to the workflow — I'll walk you through the trade-offs before building, not just default to one." },
      { question: "Can you migrate an existing automation to a different platform?", answer: "Yes — this is usually closer to a rebuild than a copy-paste, so I'll scope it properly rather than underestimate it." },
    ],
    gallery: [
      { label: "n8n workflow diagram", src: "/images/gallery/n8n-workflow-diagram.jpg" },
    ],
  },

  {
    slug: "b2b-sales-automation-lead-enrichment",
    category: "🧠 AI Agents & Automation",
    emoji: "📈",
    title: "B2B Sales Automation & Lead Enrichment",
    shortDescription: "Automated lead scoring, enrichment, and routing so your team focuses on the leads worth their time.",
    longDescription: "A pipeline that enriches inbound leads with additional data, scores them, and routes them to the right person or sequence automatically — removing hours of manual triage.",
    tags: ["Sales Automation", "Lead Enrichment", "CRM"],
    whatsIncluded: ["Lead enrichment via third-party data sources", "Scoring logic tuned to your ICP", "CRM sync and routing rules", "Notification/alerting for hot leads"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "Which CRMs do you integrate with?", answer: "Most CRMs with a usable API — HubSpot, Salesforce, Pipedrive, and others. I'll confirm compatibility before starting." },
      { question: "Can this replace our SDR process entirely?", answer: "It removes the manual enrichment/triage work, not the actual selling — your team still handles conversations, just with better-qualified leads reaching them faster." },
    ],
    gallery: [
      { label: "B2B sales & lead enrichment", src: "/images/gallery/b2b-sales-automation-lead-enrichment.jpg" },
    ],
  },

  {
    slug: "customer-support-automation",
    category: "🧠 AI Agents & Automation",
    emoji: "🎧",
    title: "Customer Support Automation",
    shortDescription: "Automated triage and response for support tickets, with reliable escalation to a human.",
    longDescription: "A support automation system that answers what it can confidently answer and escalates the rest — designed around when to escalate as much as how to answer, since that's where most support bots fail.",
    tags: ["Support Automation", "AI Agents", "Customer Support"],
    whatsIncluded: ["Ticket classification & routing", "Grounded auto-responses for common questions", "Escalation logic (topic, confidence, and behavior-based)", "Handoff context passed to human agents"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "How do you decide when it should escalate?", answer: "Three signals: fixed categories that always route to a human (billing, legal), a confidence check on whether retrieved context actually supports the answer, and behavioral signals like repeated questions." },
      { question: "Will it ever give a wrong answer confidently?", answer: "The whole design is built to minimize that specific failure — grounding checks run separately from answer generation, not folded into one step." },
    ],
    gallery: [
      { label: "Customer support automation", src: "/images/gallery/customer-support-automation.jpg" },
    ],
  },

  {
    slug: "ai-content-generation-pipelines",
    category: "🧠 AI Agents & Automation",
    emoji: "✍️",
    title: "AI Content Generation Pipelines",
    shortDescription: "Automated content drafting pipelines — from brief to publish-ready draft.",
    longDescription: "A pipeline that takes a topic or brief and produces a structured draft — blog posts, social captions, product descriptions — ready for human review before publishing.",
    tags: ["Content Automation", "LLMs", "Automation"],
    whatsIncluded: ["Content pipeline from brief to draft", "Tone/style consistency tuning", "Integration with your CMS or publishing tool", "Human-review checkpoint before publish"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "Does this publish content automatically without review?", answer: "I build in a human-review checkpoint by default — fully automated publishing is possible but not something I'd recommend without one." },
      { question: "Can it match our existing brand voice?", answer: "Yes, this is largely a prompting and few-shot examples problem — the more real examples of your voice you can provide, the better the match." },
    ],
    gallery: [
      { label: "AI content generation pipelines", src: "/images/gallery/ai-content-generation-pipelines.jpg" },
    ],
  },

  {
    slug: "email-crm-automation",
    category: "🧠 AI Agents & Automation",
    emoji: "📧",
    title: "Email / CRM Automation",
    shortDescription: "Automated email sequences and CRM updates that keep records accurate without manual entry.",
    longDescription: "Automation connecting your inbox and CRM so contact records, deal stages, and follow-up sequences update automatically based on real activity, not manual data entry.",
    tags: ["Email Automation", "CRM", "Automation"],
    whatsIncluded: ["Email sequence automation", "CRM record sync and updates", "Trigger-based follow-ups", "Deduplication and data hygiene rules"],
    deliveryDays: 7,
    revisions: "3 revisions",
    faqs: [
      { question: "Will this send emails on my behalf without approval?", answer: "Sequences run automatically once approved, but I'll set up draft/review steps for anything sensitive if you'd prefer that layer of control." },
      { question: "Which email/CRM tools do you work with?", answer: "Most major providers with an API — happy to confirm compatibility with your specific stack before starting." },
    ],
    gallery: [
      { label: "Email & CRM automation", src: "/images/gallery/email-crm-automation.jpg" },
    ],
  },

  {
    slug: "voice-ai-ivr-automation",
    category: "🧠 AI Agents & Automation",
    emoji: "📞",
    title: "Voice AI / IVR Automation",
    shortDescription: "Voice-based automation for call handling, routing, and basic query resolution.",
    longDescription: "An AI-driven voice system that handles routine calls — answering common questions, routing to the right department, or capturing structured information — before a human needs to step in.",
    tags: ["Voice AI", "IVR", "Automation"],
    whatsIncluded: ["Voice flow design for common call types", "Speech-to-text and intent handling", "Routing logic to the right team/number", "Fallback to a human for anything complex"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "Does this replace our call center?", answer: "It handles routine, repetitive calls so your team spends time on the calls that actually need a person — not a full replacement." },
      { question: "What happens if the system doesn't understand the caller?", answer: "A clear fallback to a human, rather than looping the caller through a confusing menu." },
    ],
    gallery: [
      { label: "Voice AI / IVR automation", src: "/images/gallery/voice-ai-ivr-automation.jpg" },
    ],
  },

  {
    slug: "whatsapp-business-api-automation",
    category: "🧠 AI Agents & Automation",
    emoji: "🟢",
    title: "WhatsApp Business API Automation",
    shortDescription: "Automated WhatsApp conversations for orders, support, and updates — where your customers already are.",
    longDescription: "WhatsApp Business API integration for automated order updates, support triage, or booking flows — a common ask for businesses whose customers primarily communicate over WhatsApp rather than email.",
    tags: ["WhatsApp API", "Automation", "Customer Support"],
    whatsIncluded: ["WhatsApp Business API setup & verification", "Automated conversation flows (orders, support, bookings)", "Integration with your existing CRM/order system", "Human handoff for anything outside the automated flow"],
    deliveryDays: 10,
    revisions: "3 revisions",
    faqs: [
      { question: "Do I need a WhatsApp Business API account already?", answer: "Not necessarily — I can help with the setup and verification process as part of the project." },
      { question: "Can it handle both text and template messages?", answer: "Yes — automated flows can use both, and I'll design around WhatsApp's messaging policy requirements so nothing gets flagged." },
    ],
    gallery: [
      { label: "WhatsApp Business API automation", src: "/images/gallery/whatsapp-business-api-automation.jpg" },
    ],
  },

  {
    slug: "langgraph-multi-agent-systems",
    category: "🧠 AI Agents & Automation",
    emoji: "🕸️",
    title: "LangGraph Multi-Agent System Design",
    shortDescription: "Graph-based agent architecture for tasks too complex for a single prompt loop.",
    longDescription: "Design and build of multi-agent systems using LangGraph's graph orchestration — explicit state, conditional branching, and bounded retries for agent tasks with real decision complexity.",
    tags: ["LangGraph", "AI Agents", "System Design"],
    whatsIncluded: ["Graph architecture design (nodes, edges, state)", "Multi-agent coordination where needed", "Checkpointing for long-running or human-in-the-loop flows", "Debuggable, documented decision flow"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "When does this make sense over a simpler agent setup?", answer: "Once a task has more than two or three real decision points, needs reliable retries, or needs a human able to step in mid-process — simpler tasks don't need this complexity." },
      { question: "Can you migrate an existing simple agent to this architecture?", answer: "Yes, and it's often worth it once the simple version starts hitting the edge cases a graph structure handles more reliably." },
    ],
    gallery: [
      { label: "LangGraph multi-agent system design", src: "/images/gallery/langgraph-multi-agent-systems.jpg" },
    ],
  },

  {
    slug: "custom-gpt-claude-assistant-setup",
    category: "🧠 AI Agents & Automation",
    emoji: "🤖",
    title: "Custom GPT / Claude Assistant Setup for Businesses",
    shortDescription: "A branded, grounded AI assistant for your team or customers, built on Claude or GPT.",
    longDescription: "Setup of a custom AI assistant — grounded in your business's real information, scoped to what it should and shouldn't answer, deployed for internal team use or customer-facing.",
    tags: ["Claude", "GPT", "Custom Assistants"],
    whatsIncluded: ["Assistant scoped to your business's real data", "Guardrails on what it should/shouldn't answer", "Deployment for internal or customer-facing use", "Basic usage documentation for your team"],
    deliveryDays: 7,
    revisions: "3 revisions",
    faqs: [
      { question: "Is this the same as just using ChatGPT or Claude directly?", answer: "No — this is a scoped, grounded assistant configured around your specific business context and guardrails, not a general-purpose chat interface." },
      { question: "Which model should we use, Claude or GPT?", answer: "Depends on the task — I'll walk through the trade-offs (reasoning quality, cost, ecosystem fit) before recommending one." },
    ],
    gallery: [
      { label: "Custom GPT / Claude assistant setup", src: "/images/gallery/custom-gpt-claude-assistant-setup.jpg" },
    ],
  },

  {
    slug: "on-device-ml-model-integration",
    category: "🤖 On-Device & Applied AI",
    emoji: "📱",
    title: "On-Device ML Model Integration & AI Apps",
    shortDescription: "Apps that run the AI model on the phone itself: fast, private and working offline, with no server round-trip.",
    longDescription: "I take a trained model and make it run inside your mobile app: export to ONNX or TFLite, quantization so it runs smoothly on real phones, the runtime setup and a complete on-device inference pipeline. The same approach powers my own ClipGallery app, which groups and names photos with DINOv2 and CLIP entirely on the device. The result is an app where the intelligence ships with the app: instant responses, no per-request cloud cost and user data that never leaves the phone.",
    tags: ["ONNX", "TFLite", "DINOv2", "On-Device AI"],
    whatsIncluded: ["Model export to ONNX or TFLite", "Quantization for real-world phones", "Android runtime and inference pipeline wired into your app", "On-device features such as clustering, search or classification", "Testing on real devices, including budget ones"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "What if my model isn't currently exportable to ONNX or TFLite?", answer: "Most architectures are, but some operators need workarounds. I flag any export blockers early, before the integration work starts." },
      { question: "Will this work on older or budget Android devices?", answer: "That is what I test for: benchmarking on the cheapest device in your target range, not just a flagship." },
      { question: "Have you built an on-device AI app before?", answer: "Yes. ClipGallery is an Android gallery app with fully on-device AI clustering and naming, built with quantized DINOv2 and CLIP." },
    ],
    gallery: [
      { label: "Sample integration screen", src: "/images/gallery/sample-integration-screen.jpg" },
      { label: "ClipGallery clustering UI", src: "/images/gallery/clipgallery-clustering-ui.jpg" },
    ],
  },

  {
    slug: "ai-recommendation-systems",
    category: "🤖 On-Device & Applied AI",
    emoji: "🎯",
    title: "AI-Powered Recommendation Systems",
    shortDescription: "Recommendations grounded in real user behavior and content similarity, not guesswork.",
    longDescription: "A recommendation system built on your actual data — collaborative filtering, content-based similarity, or a hybrid — sized appropriately for your data volume rather than over-engineered.",
    tags: ["Recommendations", "Machine Learning", "Personalization"],
    whatsIncluded: ["Recommendation approach suited to your data volume", "Model training and evaluation", "API/integration into your product", "Basic A/B testing setup if useful"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "Do I need a lot of user data for this to work well?", answer: "It helps, but content-based approaches can work with limited interaction data — I'll recommend the right approach for what you actually have." },
      { question: "Can this run on-device or does it need a server?", answer: "Depends on model size and your latency needs — happy to discuss both paths." },
    ],
    gallery: [
      { label: "AI-powered recommendation system", src: "/images/gallery/ai-recommendation-systems.jpg" },
    ],
  },

  {
    slug: "computer-vision-object-detection",
    category: "🤖 On-Device & Applied AI",
    emoji: "👁️",
    title: "Computer Vision & Object Detection Systems",
    shortDescription: "Custom-trained detection models for real-world visual monitoring use cases.",
    longDescription: "Custom object detection using YOLO-family architectures — trained on your specific use case, from safety monitoring to inventory counting to defect detection.",
    tags: ["YOLO", "Computer Vision", "Object Detection"],
    whatsIncluded: ["Custom model training on your specific objects/use case", "Real-time or batch inference setup", "Deployment to server or edge device", "Accuracy evaluation on your real-world footage"],
    deliveryDays: 14,
    revisions: "3 revisions",
    faqs: [
      { question: "Do I need to provide labeled training data?", answer: "Some labeled examples help a lot — I can also assist with the labeling/annotation process if you're starting from scratch." },
      { question: "Can this run in real-time on a live camera feed?", answer: "Yes, depending on hardware — YOLO architectures are specifically built for real-time inference, and I'll size the model to your target device." },
    ],
    gallery: [
      { label: "Computer vision system", src: "/images/gallery/computer-vision-object-detection.jpg" },
    ],
  },

  {
    slug: "android-application-development",
    category: "📱 Mobile Development",
    emoji: "📲",
    title: "Android Application Development (Kotlin)",
    shortDescription: "A complete Android app built in Kotlin with a clean, maintainable architecture from day one.",
    longDescription: "From first screens to a finished, tested app: Android development in Kotlin with MVVM and Jetpack components, built for maintainability from the start instead of retrofitted later. I can work from your design or make sensible UI decisions with you along the way, and I leave you with a codebase another developer can pick up.",
    tags: ["Kotlin", "Android", "MVVM", "Jetpack"],
    whatsIncluded: ["Kotlin and MVVM architecture", "Jetpack components", "A clean, documented codebase", "Testing on real devices"],
    deliveryDays: 21,
    revisions: "3 revisions",
    faqs: [
      { question: "Can you work from an existing design, or do you need one provided?", answer: "I can build from a provided design, or work from rougher direction and make reasonable UI decisions along the way. Happy to discuss which fits your project." },
      { question: "Will the codebase be maintainable by another developer later?", answer: "That is a priority: clean MVVM architecture and documentation, so the app does not depend on one person." },
    ],
    gallery: [
      { label: "App screen flow", src: "/images/gallery/app-screen-flow.jpg" },
    ],
  },

  {
    slug: "fullstack-web-app-development",
    category: "💻 Web & Backend / SaaS",
    emoji: "💻",
    title: "Full-Stack Web App Development (React/Next.js)",
    shortDescription: "A full-stack web app built on React/Next.js, from frontend to backend API.",
    longDescription: "Full-stack development combining a modern React/Next.js frontend with a backend API — for dashboards, internal tools, or product-facing web apps.",
    tags: ["React", "Next.js", "TypeScript"],
    whatsIncluded: ["Modern React/Next.js frontend", "Backend API architecture", "Database design and integration", "Responsive, production-ready build"],
    deliveryDays: 21,
    revisions: "3 revisions",
    faqs: [
      { question: "Can you also handle the backend, or just the frontend?", answer: "Both — full-stack means the API, database, and any third-party integrations are covered, not just the UI layer." },
      { question: "What if I already have a backend and just need the frontend?", answer: "That works too — happy to scope frontend-only work against your existing API." },
    ],
    gallery: [
      { label: "Landing page mockup", src: "/images/gallery/landing-page-mockup.jpg" },
      { label: "Mobile responsive view", src: "/images/gallery/mobile-responsive-view.jpg" },
    ],
  },

  {
    slug: "saas-mvp-development",
    category: "💻 Web & Backend / SaaS",
    emoji: "🚢",
    title: "SaaS MVP Development",
    shortDescription: "Go from idea to a working, testable product fast — scoped for validation, not over-built.",
    longDescription: "MVP development scoped specifically for validation speed — the smallest real version of your product that lets you test the actual hypothesis with real users.",
    tags: ["SaaS", "MVP", "Next.js"],
    whatsIncluded: ["MVP scoped to your core hypothesis, not every feature", "Auth, billing, and core workflow implementation", "Deployment setup", "Built to extend, not thrown away after launch"],
    deliveryDays: 28,
    revisions: "3 revisions",
    faqs: [
      { question: "How do you decide what's 'MVP' vs. what gets cut?", answer: "Whatever tests your core hypothesis with real users, and nothing more — I'll push back on scope creep that delays getting real feedback." },
      { question: "Will the MVP codebase be usable long-term, or is it throwaway?", answer: "Built to extend, not thrown away — an MVP done right becomes the foundation of the real product, not a prototype you rebuild from scratch." },
    ],
    gallery: [
      { label: "Dashboard mockup", src: "/images/gallery/dashboard-mockup.jpg" },
    ],
  },

  {
    slug: "third-party-api-integrations",
    category: "💻 Web & Backend / SaaS",
    emoji: "🔌",
    title: "Third-Party API Integrations",
    shortDescription: "Connect your app to payment processors, CRMs, or any external service cleanly.",
    longDescription: "Integration work for third-party APIs — payments, CRMs, communication tools, or any external service your product needs to talk to — handled with proper error handling, not brittle glue code.",
    tags: ["API Integration", "Backend", "Third-Party Services"],
    whatsIncluded: ["Integration architecture for the specific service(s)", "Error handling and retry logic", "Webhook handling where relevant", "Documentation for future maintenance"],
    deliveryDays: 7,
    revisions: "3 revisions",
    faqs: [
      { question: "Which APIs do you have experience integrating?", answer: "Payment processors, CRMs, communication APIs, and general REST/GraphQL services — happy to confirm experience with your specific provider before starting." },
      { question: "What happens if the third-party API changes or goes down?", answer: "Proper error handling and retry logic are built in from the start, not added after the first outage." },
    ],
    gallery: [
      { label: "Third-party API integration", src: "/images/gallery/third-party-api-integrations.jpg" },
    ],
  },

  {
    slug: "ecommerce-virtual-tryon-integration",
    category: "💻 Web & Backend / SaaS",
    emoji: "🛍️",
    title: "E-Commerce & Virtual Try-On Integration",
    shortDescription: "Let shoppers preview products before buying — virtual try-on integrated into your storefront.",
    longDescription: "Integration of AI-powered virtual try-on (CATVTON-style) into an existing e-commerce storefront, letting customers preview clothing or products in real time before purchase.",
    tags: ["E-Commerce", "Computer Vision", "Virtual Try-On"],
    whatsIncluded: ["Virtual try-on model integration", "Storefront UI integration (React/Shopify/custom)", "Performance tuning for real-time preview", "Fallback handling for unsupported images"],
    deliveryDays: 18,
    revisions: "3 revisions",
    faqs: [
      { question: "Does this work with our existing storefront platform?", answer: "Depends on the platform (Shopify, custom React storefront, etc.) — I'll confirm integration feasibility before scoping the project." },
      { question: "How realistic does the try-on preview look?", answer: "Quality depends on the underlying model and input image quality — I'll set realistic expectations upfront based on a quick test with your product images." },
    ],
    gallery: [
      { label: "E-commerce & virtual try-on integration", src: "/images/gallery/ecommerce-virtual-tryon-integration.jpg" },
    ],
  },

  {
    slug: "ai-feasibility-assessments",
    category: "💡 Consulting & Advisory",
    emoji: "🔬",
    title: "AI Feasibility Assessments",
    shortDescription: "An honest, technical read on whether an AI feature is actually worth building.",
    longDescription: "An assessment of whether a proposed AI feature is technically feasible, what it would actually cost to build well, and whether a simpler non-AI approach might serve you better.",
    tags: ["Consulting", "AI Strategy", "Feasibility"],
    whatsIncluded: ["Technical feasibility review of the proposed feature", "Cost/complexity estimate", "Alternative approaches considered, including non-AI ones", "Written recommendation"],
    deliveryDays: 5,
    revisions: "1 revision",
    faqs: [
      { question: "Will you tell me if AI isn't actually the right solution?", answer: "Yes — that's the point of an honest assessment. If a simpler rules-based approach solves it better or cheaper, I'll say so." },
      { question: "Does this include a build afterward?", answer: "Not by default — it's a standalone assessment, though happy to continue into a build if the feature is a good fit." },
    ],
    gallery: [
      { label: "AI feasibility assessment", src: "/images/gallery/ai-feasibility-assessments.jpg" },
    ],
  },
];

export const serviceCategories = [
  "All Categories",
  "🧠 AI Agents & Automation",
  "🤖 On-Device & Applied AI",
  "📱 Mobile Development",
  "💻 Web & Backend / SaaS",
  "💡 Consulting & Advisory",
];