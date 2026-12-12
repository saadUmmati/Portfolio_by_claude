// Case-study copy for each project page.
//
// DRAFT: every line below is a rewording of facts already in projects.ts (descriptions,
// role highlights). Nothing here adds numbers or claims that were not in the original text.
// Review each project once; edit freely. Missing fields simply hide that part of the page.

export interface ArchNode {
  label: string;
  detail: string;
}

export interface ProjectStory {
  problem: string;
  approach: string;
  result: string;
  /** Left-to-right flow shown as the architecture diagram. 3-5 nodes. */
  architecture: ArchNode[];
  /** Short status chip, shown only when the project is not a plain "shipped" one. */
  status?: string;
  /** Captions for gallery-01, gallery-02, ... (same order as the files). */
  galleryCaptions?: string[];
  /** A YouTube walkthrough shown on the page (click to load, so nothing is fetched from YouTube before the visitor asks). */
  video?: { youtubeId: string; title: string };
}

export const projectStories: Record<string, ProjectStory> = {
  clipgallery: {
    problem:
      "Group a photo library by what the pictures look like, and name the groups, without any image data leaving the phone.",
    approach:
      "A quantized DINOv2 model (ONNX INT8) turns each photo into an embedding on the device, and photos are clustered by visual similarity. Clusters get readable names through CLIP zero-shot classification against a label set. A 30-day recycle bin keeps deletions from being immediate.",
    result:
      "A native Android gallery that clusters and names photos fully on-device, with a recycle bin so nothing is destroyed on the first tap.",
    architecture: [
      { label: "Photos", detail: "Stay on the phone" },
      { label: "DINOv2 INT8", detail: "ONNX embeddings" },
      { label: "Clustering", detail: "Visual similarity" },
      { label: "CLIP naming", detail: "Zero-shot labels" },
      { label: "Gallery", detail: "30-day recycle bin" },
    ],
    galleryCaptions: ["Cluster gallery", "Recycle bin, kept for 30 days"],
  },
  "e-wardrobe": {
    problem:
      "Let shoppers on a fashion store (built for Shopify) see a garment on their own photo, without AR glasses or a live camera.",
    approach:
      "CatVTON, a diffusion model that concatenates the garment and person images instead of using pose parsing or text conditioning. The U-Net + VAE backbone is about 899M parameters, and only the roughly 49.6M self-attention parameters were fine-tuned. The pipeline runs as its own service behind a MERN backend.",
    result:
      "A working web try-on flow on 1024x768 images in under about 8GB of VRAM, evaluated with FID and LPIPS against baseline methods.",
    architecture: [
      { label: "React UI", detail: "Upload photo, pick garment" },
      { label: "Express + Node API", detail: "Orchestrates the request" },
      { label: "CatVTON service", detail: "U-Net + VAE, Diffusers" },
      { label: "MongoDB", detail: "Logs metadata" },
      { label: "Shopify", detail: "Store integration" },
    ],
    galleryCaptions: ["Before and after try-on", "Garment selection"],
  },
  "yolov8-helmet-detection": {
    problem:
      "Spot workers who are not wearing safety helmets in video, in real time, on standard hardware.",
    approach:
      "A YOLOv8 object detection model trained on a custom-labeled dataset to tell helmet from no-helmet on each frame, sized to run at real-time speed without a GPU cluster.",
    result:
      "A detector that runs on video frames and flags non-compliant ones for review.",
    architecture: [
      { label: "Video feed", detail: "Frame by frame" },
      { label: "YOLOv8", detail: "Custom-trained" },
      { label: "Helmet check", detail: "Wearing or not" },
      { label: "Flagged frames", detail: "Sent for review" },
    ],
    galleryCaptions: ["Detection on a site frame", "Monitoring view"],
  },
  "ar-measurement-app": {
    problem:
      "An Android equivalent of the iPhone Measure app that also works on phones without a dedicated depth sensor.",
    approach:
      "A hybrid design: ARCore plane tracking and hit-testing, plus a quantized Depth Anything V2 model (ONNX) for monocular depth where ARCore's own depth data is missing or not reliable enough.",
    result:
      "Researched and architected as a plan for the hybrid approach. It is a design and research project, not a shipped app.",
    status: "Research and plan",
    architecture: [
      { label: "Camera", detail: "Android device" },
      { label: "ARCore", detail: "Planes + hit-testing" },
      { label: "Depth Anything V2", detail: "ONNX, when ARCore depth is lacking" },
      { label: "Measurement", detail: "Distance between points" },
    ],
    galleryCaptions: ["Camera view and depth map"],
  },
  "taskeen-music-player": {
    problem:
      "A full-featured Android music player whose controls stay available from the lock screen and the notification shade.",
    approach:
      "Kotlin with a traditional XML view system. Playback runs in a foreground Service tied to a MediaSession. Album art loads asynchronously with Glide and falls back gracefully when a track has no embedded artwork.",
    result:
      "A complete player with lock-screen and notification controls, a live seekbar, and clean fallbacks for missing artwork.",
    architecture: [
      { label: "XML UI", detail: "Now playing, controls" },
      { label: "Foreground Service", detail: "Keeps playback alive" },
      { label: "MediaSession", detail: "Lock screen + notification" },
      { label: "Glide", detail: "Async album art" },
    ],
    galleryCaptions: ["Lock-screen controls", "Notification controls"],
  },
  "ruhea-fragrances": {
    problem:
      "A premium online store for a luxury fragrance brand, with full product and order management behind it.",
    approach:
      "Next.js 16 App Router with Server Components for the catalog and a fast first paint. MongoDB through Mongoose for data, NextAuth v5 for sign-in (including OAuth), an admin panel, and Three.js with React Three Fiber for 3D bottle visuals.",
    result:
      "A full-stack e-commerce platform with an admin panel and 3D product visuals, live on Vercel.",
    architecture: [
      { label: "Next.js 16", detail: "Server Components" },
      { label: "NextAuth v5", detail: "Auth + OAuth" },
      { label: "MongoDB", detail: "Mongoose models" },
      { label: "Admin panel", detail: "Products and orders" },
      { label: "Three.js", detail: "3D product visuals" },
    ],
    galleryCaptions: ["Storefront product page", "Admin panel"],
  },
  "omnihub-android-app": {
    problem:
      "One Android app for the small everyday utilities: weather, tech news and contacts.",
    approach:
      "Kotlin with MVVM. Retrofit calls the OpenWeather API (dynamic icons per condition) and NewsAPI (card layout), contacts are managed on the device, and ViewPager2 handles the screen transitions inside an Obsidian Black and Electric Violet theme.",
    result:
      "A multi-utility app with live weather, tech news and contact management in a single custom-themed UI.",
    architecture: [
      { label: "ViewPager2 UI", detail: "Edge-to-edge theme" },
      { label: "ViewModel", detail: "MVVM layer" },
      { label: "Retrofit", detail: "Network client" },
      { label: "OpenWeather + NewsAPI", detail: "Live data" },
    ],
    galleryCaptions: ["Weather screen", "News cards"],
  },
  "original-ars": {
    problem:
      "A full marketing website for a Dubai-based moving company, with no framework and no build step.",
    approach:
      "Hand-written HTML, CSS and JavaScript: responsive hero, about, services grid (residential, corporate, specialty), an instant-quote section, project showcase, blog section and newsletter signup, with a mobile nav drawer and WhatsApp click-to-call.",
    result:
      "A client site delivered as source. No live demo is hosted for it.",
    status: "Delivered as source, no live demo",
    architecture: [
      { label: "HTML", detail: "Page structure" },
      { label: "CSS", detail: "Responsive layout" },
      { label: "JavaScript", detail: "Nav drawer, quote section" },
      { label: "WhatsApp", detail: "Click-to-call" },
    ],
    galleryCaptions: ["Services section", "Mobile menu and quote form"],
  },

  "lead-generation-tool": {
    problem:
      "Help a solo operator or small team do outbound prospecting without a full CRM: find real businesses, check they are a fit, collect their contact paths and write a tailored message to each.",
    approach:
      "Discovery runs through a local Google Maps scraper API. Each business website is crawled for public contact details and summarized, and the site is flagged if it is blocked, thin or parked. Deterministic rules score the lead and match an offer, so every decision is explainable. Only after a lead qualifies does an LLM write the pitch, with Gemini and Groq as automatic fallbacks for each other.",
    result:
      "A working pipeline with a browser interface that turns a niche search into scored, contactable leads with a drafted pitch for each, plus a harness for measuring extraction quality.",
    architecture: [
      { label: "Discover", detail: "Maps scraper API" },
      { label: "Enrich", detail: "Website crawl, emails, socials" },
      { label: "Score and match", detail: "Rules pick lead and offer" },
      { label: "Pitch", detail: "LLM drafts, Gemini or Groq" },
      { label: "Review", detail: "FastAPI browser workflow" },
    ],
    galleryCaptions: ["Lead dashboard", "Pitch draft view"],
  },
  "quiz-generation-automation": {
    problem:
      "Give teachers an automatic way to find what students are missing before a course starts: generate relevant quizzes, collect the answers and see where the class has gaps.",
    approach:
      "An n8n workflow with Google Apps Script. An AI model generates prerequisite topics from the course name, a verification step loops back until they are on topic, quiz questions are generated, a Google Form is built with code and sent to the class, and the answers are graded per topic. An AI step then analyzes the class's gaps and routes the follow-up: refresher material and a report if gaps exist, a report only if not. Retry and on-error routing keep it running when an AI module fails.",
    result:
      "A complete flow from course name to professor's report, with the verification stage keeping off-topic questions away from students.",
    architecture: [
      { label: "Course input", detail: "Teacher enters a course" },
      { label: "Prerequisites", detail: "AI generates, then verifies" },
      { label: "Quiz and form", detail: "Questions, Google Form, email" },
      { label: "Grade", detail: "Accuracy per topic" },
      { label: "Gap analysis", detail: "AI report, follow-up routing" },
    ],
    video: { youtubeId: "loEy0BTajEQ", title: "Walkthrough of the Automated Quiz Generation workflow" },
    galleryCaptions: ["The n8n workflow", "Knowledge-gap report"],
  },
  "cost-material-estimator-java": {
    problem:
      "Give someone planning a build a quick estimate of the materials and money involved, from a few simple inputs.",
    approach:
      "A plain Java Swing application with separate screens for profile creation, login and construction details. The estimation logic calculates quantities and costs per material and adds extras like windows, doors, wiring and furniture. Results are written to a text file.",
    result:
      "A working desktop estimator that covers the main materials and extra costs of a construction job in one flow.",
    architecture: [
      { label: "Profile and login", detail: "Swing screens" },
      { label: "Inputs", detail: "Area, stories, materials, labor" },
      { label: "Estimator", detail: "Quantities and costs" },
      { label: "Order file", detail: "Saved to text" },
    ],
    galleryCaptions: ["Estimator screens", "Order summary"],
  },
  "movie-sentiment-nlp-pipeline": {
    problem:
      "Turn raw, messy movie descriptions into clean text a sentiment or recommendation model can learn from.",
    approach:
      "Collect about 9,400 top-rated records from the TMDB API, then normalize the text, expand internet slang, correct spelling with SymSpell, remove stopwords and lemmatize with spaCy. Checkpoints in CSV and JSON let long runs resume.",
    result:
      "A cleaned, model-ready dataset with names, descriptions, genres and lemmatized tokens. Training the sentiment model and a recommender are the planned next stages.",
    status: "Data and NLP pipeline",
    architecture: [
      { label: "TMDB API", detail: "About 9,400 movies" },
      { label: "Clean", detail: "Lowercase, slang, spelling" },
      { label: "Lemmatize", detail: "spaCy, stopwords out" },
      { label: "Checkpoint", detail: "CSV and JSON" },
      { label: "Model-ready", detail: "Tokens and genres" },
    ],
    galleryCaptions: ["Cleaned dataset", "Pipeline steps"],
  },
  "caran-car-brand-website": {
    problem:
      "A clear, good-looking website for a car brand that shows its latest models and works on a phone.",
    approach:
      "Hand-written HTML, CSS and JavaScript with a racing-style typeface. A card grid presents the models, the navigation sticks on large screens and turns into a toggled menu on small ones, and a subscribe section and footer finish the page.",
    result:
      "A responsive brand website delivered as source.",
    architecture: [
      { label: "HTML", detail: "Page structure" },
      { label: "CSS", detail: "Models grid, responsive layout" },
      { label: "JavaScript", detail: "Sticky and mobile menu" },
    ],
    galleryCaptions: ["Models grid", "Mobile menu"],
  },
};
