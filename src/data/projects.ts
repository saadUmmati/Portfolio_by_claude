import { heroPath } from "@/lib/projectImages";

export interface Project {
  slug: string;
  title: string;
  category: string;
  description: string;
  longDescription: string;
  tags: string[];
  href: string;
  hrefLabel?: string; // button text for href when it is not a code repository (default "View code")
  liveUrl?: string; // shows a second "Live Demo" link when set
  image?: string; // real hero image, falls back to a flat accent tile if omitted
  gallery?: { label: string; src: string }[]; // filled automatically from public/images/projects/<slug>/gallery-NN.png
  roleHighlights?: { title: string; detail: string }[]; // structured "my role" breakdown
  codeSnippet: { language: string; code: string };
}

// Your real projects. Swap `href` to a live URL once one exists.
//
// NOTE on codeSnippet: these are short, illustrative snippets representative of the
// real approach/stack for each project (ONNX inference calls, ARCore hit-testing,
// MediaSession setup, etc.) -- written to be technically accurate to what's
// described, not pasted from the actual repo files. Send real snippets from your
// repos any time and I'll swap these for the genuine code.
export const projects: Project[] = [
  {
    slug: "clipgallery",
    title: "ClipGallery",
    category: "ON-DEVICE AI",
    description:
      "A native Android gallery app with fully on-device AI clustering using DINOv2 (ONNX INT8), semantic cluster naming via CLIP, and a 30-day recycle bin.",
    longDescription:
      "ClipGallery runs semantic photo clustering entirely on-device using a quantized DINOv2 model exported to ONNX INT8, so photos are grouped by visual similarity without any of the image data ever leaving the phone. Clusters get human-readable names via CLIP-based zero-shot classification against a label set, and the app includes a 30-day recycle bin so deletions are never immediately destructive.",
    tags: ["Kotlin", "ONNX", "DINOv2", "CLIP"],
    href: "https://github.com/saadUmmati/clip_gallery",
    image: heroPath("clipgallery"),
    codeSnippet: {
      language: "kotlin",
      code: `// On-device embedding extraction via ONNX Runtime, used for clustering.
fun extractEmbedding(bitmap: Bitmap): FloatArray {
    val input = preprocessToTensor(bitmap, size = 224)
    val output = ortSession.run(mapOf("pixel_values" to input))
    return normalizeL2(output[0] as FloatArray)
}`,
    },
  },
  {
    slug: "e-wardrobe",
    title: "E-Wardrobe (Virtual Try-On)",
    category: "COMPUTER VISION",
    description:
      "A web-based virtual try-on system for fashion e-commerce (built for Shopify) that overlays garments onto a user's own photo using CatVTON, a diffusion-based model -- no AR glasses or live camera needed.",
    longDescription:
      "E-Wardrobe is a web-based Virtual Try-On (VTON) system for fashion e-commerce platforms, particularly Shopify. Instead of AR glasses or a live camera feed, it overlays a selected garment onto a pre-uploaded user photo using CatVTON, a diffusion-based model that spatially concatenates the garment and person images rather than relying on pose parsing or text conditioning. The stack is MERN (MongoDB, Express, React, Node) end to end, with the CatVTON pipeline exposed as its own service the backend calls.\n\nThe diffusion U-Net + VAE backbone runs at roughly 899M total parameters but only about 49.6M of those (the self-attention layers) were actually fine-tuned for the try-on task -- everything else stays frozen. That keeps training cost down and inference simple: no pose estimation, no parsing step, no text encoder, just the concatenated image inputs, running on 1024x768 images in under about 8GB of VRAM.",
    tags: ["MERN", "Computer Vision", "Diffusion Models"],
    href: "https://github.com/saadUmmati/E-wardrobe-fyp",
    image: heroPath("e-wardrobe"),
    roleHighlights: [
      {
        title: "AI Model Integration",
        detail:
          "Implemented the CatVTON U-Net + VAE using HuggingFace Diffusers, with custom self-attention tuning for the try-on task.",
      },
      {
        title: "DevOps & Deployment",
        detail:
          "Deployed a Gradio interface (app.py) and assembled a ComfyUI node; containerized the environment for Shopify integration.",
      },
      {
        title: "Evaluation & Metrics",
        detail:
          "Ran eval.py for quantitative results (FID, LPIPS), benchmarked CatVTON against baseline methods, and documented the performance gains.",
      },
      {
        title: "Full-Stack Orchestration",
        detail:
          "Connected the UI to the API to the AI pipeline to Shopify, logged metadata in MongoDB, and coordinated team tasks and code reviews.",
      },
    ],
    codeSnippet: {
      language: "python",
      code: `# CatVTON inference -- garment and person images are concatenated
# spatially, no pose parsing or text conditioning needed.
def generate_tryon(person_img: Image, garment_img: Image) -> Image:
    with torch.no_grad():
        result = catvton_pipeline(
            person=preprocess(person_img),
            garment=preprocess(garment_img),
        )
    return postprocess(result.images[0])`,
    },
  },
  {
    slug: "yolov8-helmet-detection",
    title: "YOLOv8 Helmet Detection",
    category: "COMPUTER VISION",
    description:
      "A custom-trained YOLOv8 model for real-time helmet detection, built for workplace safety monitoring use cases.",
    longDescription:
      "Trained a YOLOv8 object detection model on a custom-labeled dataset to identify workers wearing (or not wearing) safety helmets in real time. Built for workplace safety monitoring — the model runs on video feed frames and flags non-compliant frames for review, sized to run at real-time speed on standard hardware rather than requiring a GPU cluster.",
    tags: ["YOLOv8", "Python", "Computer Vision"],
    href: "https://github.com/saadUmmati/Helmet-Detection-in-CV",
    image: heroPath("yolov8-helmet-detection"),
    codeSnippet: {
      language: "python",
      code: `model = YOLO("helmet_detection_best.pt")

def detect_helmets(frame):
    results = model.predict(frame, conf=0.5)[0]
    return [
        {"label": model.names[int(b.cls)], "confidence": float(b.conf)}
        for b in results.boxes
    ]`,
    },
  },
  {
    slug: "ar-measurement-app",
    title: "AR Measurement App",
    category: "ON-DEVICE AI",
    description:
      "Researched and planned a hybrid ARCore + Depth Anything V2 (ONNX) measurement app for Android — an iPhone Measure-app equivalent.",
    longDescription:
      "Researched and architected a hybrid measurement approach combining ARCore's plane-tracking and hit-testing with a quantized Depth Anything V2 model (exported to ONNX) for monocular depth estimation where ARCore's own depth data isn't available or reliable enough. The goal: an Android equivalent to iPhone's Measure app, usable on devices without a dedicated depth sensor.",
    tags: ["ARCore", "Depth Anything V2", "Android"],
    href: "https://github.com/saadummati",
    image: heroPath("ar-measurement-app"),
    codeSnippet: {
      language: "kotlin",
      code: `// Hit-test a tapped point against detected AR planes to anchor it.
fun placeAnchorAt(x: Float, y: Float, frame: Frame): Anchor? {
    val hit = frame.hitTest(x, y).firstOrNull {
        it.trackable is Plane && (it.trackable as Plane).isPoseInPolygon(it.hitPose)
    }
    return hit?.let { session.createAnchor(it.hitPose) }
}`,
    },
  },
  {
    slug: "taskeen-music-player",
    title: "Taskeen Music Player",
    category: "MOBILE APP",
    description:
      "A complete Kotlin/XML music player with MediaSession, a foreground service, notification seekbar, and Glide-powered album art.",
    longDescription:
      "A full-featured Android music player built in Kotlin with a traditional XML view system. Playback runs through a foreground Service tied to a MediaSession, so controls stay available from the lock screen and notification shade with a live seekbar. Album art loads asynchronously via Glide, with graceful fallbacks for tracks missing embedded artwork.",
    tags: ["Kotlin", "XML", "MediaSession"],
    href: "https://github.com/saadUmmati/TaskeenMusicPlayer",
    image: heroPath("taskeen-music-player"),
    codeSnippet: {
      language: "kotlin",
      code: `// MediaSession callbacks so lock-screen controls drive the player.
private val callback = object : MediaSessionCompat.Callback() {
    override fun onPlay() {
        player.play()
        startForeground(NOTIFICATION_ID, buildNotification())
    }
    override fun onPause() = player.pause()
    override fun onSeekTo(pos: Long) = player.seekTo(pos)
}`,
    },
  },
  {
    slug: "ruhea-fragrances",
    title: "RUHEA Fragrances",
    category: "WEB & BACKEND",
    description:
      "A full-stack luxury fragrance e-commerce platform on Next.js 16 — MongoDB/Mongoose backend, NextAuth v5, Cloudinary image uploads, an admin panel with order/product management, and Three.js 3D product visuals.",
    longDescription:
      "A premium e-commerce platform for a luxury fragrance brand, built on Next.js 16's App Router with Server Components handling product catalog rendering for fast first paint. MongoDB via Mongoose backs the data layer, NextAuth v5 handles authentication (including OAuth), and an admin panel supports full product/order management. Three.js and React Three Fiber render 3D product visuals for select bottles.",
    tags: ["Next.js", "MongoDB", "Three.js", "NextAuth"],
    href: "https://github.com/saadUmmati/Ruhea_Scents_and_Fragrances_final",
    liveUrl: "https://ruheafragrances.vercel.app",
    image: heroPath("ruhea-fragrances"),
    codeSnippet: {
      language: "typescript",
      code: `const ProductSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  images: [{ url: String, publicId: String }], // Cloudinary refs
});

export const getProductBySlug = (slug: string) =>
  Product.findOne({ slug }).lean();`,
    },
  },
  {
    slug: "omnihub-android-app",
    title: "OmniHub",
    category: "MOBILE APP",
    description:
      "A multi-utility Android app with real-time weather, tech news, and contact management, built with Kotlin, MVVM, and a custom 'Spectral Intelligence' UI theme.",
    longDescription:
      "A multi-utility Android app combining real-time weather (OpenWeather API, with dynamic icons per condition), tech news headlines (NewsAPI) in a card layout, and on-device contact management, wrapped in an Obsidian Black & Electric Violet theme with edge-to-edge display and fluid ViewPager2 transitions.",
    tags: ["Kotlin", "MVVM", "Retrofit"],
    href: "https://github.com/saadUmmati/OmniHub-Android-App",
    image: heroPath("omnihub-android-app"),
    codeSnippet: {
      language: "kotlin",
      code: `class WeatherViewModel(private val repo: WeatherRepository) : ViewModel() {
    private val _weather = MutableLiveData<WeatherUiState>()
    val weather: LiveData<WeatherUiState> = _weather

    fun loadWeather(lat: Double, lon: Double) = viewModelScope.launch {
        _weather.value = runCatching { repo.getCurrentWeather(lat, lon) }
            .fold(WeatherUiState::Success, WeatherUiState::Error)
    }
}`,
    },
  },
  {
    slug: "original-ars",
    title: "Arab Relocation Services",
    category: "WEB",
    description:
      "A marketing website for a UAE-based moving and relocation company -- built from scratch with vanilla HTML, CSS, and JavaScript.",
    longDescription:
      "A full marketing site for Arab Relocation Services, a Dubai-based moving company. Built with vanilla HTML, CSS, and JavaScript (no framework) -- a responsive hero section, an about section, a services grid covering residential, corporate, and specialty relocation, an instant-quote/estimation section, a project showcase, a blog section, and a newsletter signup, with a mobile nav drawer and WhatsApp click-to-call built in. No live demo is currently hosted for this one -- it's a client site delivered as source, not deployed under this repo.",
    tags: ["HTML", "CSS", "JavaScript"],
    href: "https://github.com/saadUmmati/Original-ARS",
    image: heroPath("original-ars"),
    codeSnippet: {
      language: "javascript",
      code: `// Mobile nav drawer toggle, shared by the open/close/overlay buttons.
const navTogglers = document.querySelectorAll("[data-nav-toggler]");
navTogglers.forEach((btn) =>
  btn.addEventListener("click", () => {
    navbar.classList.toggle("active");
    overlay.classList.toggle("active");
  })
);`,
    },
  },
  {
    slug: "lead-generation-tool",
    title: "Lead Generation Tool",
    category: "AI & AUTOMATION",
    description:
      "A Python pipeline that finds local businesses, enriches their contact details from public websites, scores the leads, matches an offer and drafts personalized outreach with an LLM.",
    longDescription:
      "A Python-based lead generation and outreach pipeline for small, practical outbound sales. It discovers businesses through a local Google Maps scraper API, crawls each business website to collect public contact details (emails including obfuscated ones, mailto links, social links and a compact summary of the site) and flags sites that are blocked, thin or parked. A deterministic scoring and filtering layer decides which leads are worth contacting and matches each one to the right offer. Only then does an LLM write the pitch, with automatic fallback between Gemini and Groq when one fails or hits a rate limit. A FastAPI backend with a browser front end manages the workflow, and an evaluation harness measures extraction quality.",
    tags: ["Python", "FastAPI", "LLM", "Gemini / Groq", "Web Scraping"],
    href: "https://github.com/saadUmmati/lead-generation-tool-by-claude",
    image: heroPath("lead-generation-tool"),
    codeSnippet: {
      language: "python",
      code: `# Rules decide who gets a pitch; the LLM only writes the message afterwards.
def is_eligible(lead: dict) -> bool:
    if lead["site_status"] in {"blocked_or_parked", "none"}:
        return False
    return bool(lead["emails"] or lead["social_links"]) and lead["score"] >= MIN_SCORE

def draft_pitches(leads, offers, llm):
    for lead in filter(is_eligible, leads):
        offer = match_offer(lead, offers)      # category + keyword rules, no black box
        yield lead, llm.write_pitch(lead, offer)  # Gemini first, Groq as fallback`,
    },
  },
  {
    slug: "quiz-generation-automation",
    title: "Automated Quiz Generation AI Automation",
    category: "AI & AUTOMATION",
    description:
      "An n8n and Google Apps Script automation for education: a teacher enters a course, and the system generates verified prerequisite quizzes, grades the answers and reports the class's knowledge gaps.",
    longDescription:
      "Built for the education sector with n8n and Google Apps Script. A teacher enters a course name; an AI model generates the prerequisite topics, which are structured as JSON and checked by a verification step. If the prerequisites do not match the course, the flow loops back and regenerates them. Verified topics become quiz questions, a Google Form is created automatically with JavaScript, and the quiz is sent to the whole class using the roster's email addresses. The workflow then waits for submissions, grades the responses, calculates accuracy per topic, and has an AI step analyze the class's knowledge gaps. If gaps exist, refresher material goes to the students and a report to the professor; if not, only the professor gets the report. Node-level error handling (retry on fail, on-error routing) keeps the flow running when an AI module is unresponsive.",
    tags: ["n8n", "Google Apps Script", "AI Agents", "EdTech", "Automation"],
    href: "https://youtu.be/loEy0BTajEQ",
    hrefLabel: "Watch walkthrough",
    image: heroPath("quiz-generation-automation"),
    codeSnippet: {
      language: "javascript",
      code: `// n8n Code node: only verified, on-topic prerequisites move on to quiz creation.
const { course, prerequisites, verdict } = $input.first().json;

if (verdict.related !== true) {
  // loop back: regenerate the prerequisites for this course
  return [{ json: { course, action: "regenerate" } }];
}
return [{ json: { course, prerequisites, action: "create_quiz" } }];`,
    },
  },
  {
    slug: "cost-material-estimator-java",
    title: "Cost & Material Estimator (Java)",
    category: "DESKTOP",
    description:
      "A Java Swing desktop application that estimates construction materials and costs from a few inputs: area, stories, materials, labor and extras.",
    longDescription:
      "A desktop application written in plain Java with Swing and AWT, with no external libraries. Users create a profile and log in, then enter construction details: area, number of stories, material types and labor. The estimator calculates quantities and costs for bricks, sand, gravel, iron, tiles and ceilings, plus windows and doors and other costs such as gardening, boring, furniture, wiring, appliances and sanitary work. Choices are made through combo boxes and checkboxes (including paint color), and each estimate is saved to a text file and printed to the console.",
    tags: ["Java", "Swing", "Desktop App", "OOP"],
    href: "https://github.com/saadUmmati/Cost-and-Material-estimator-in-JAVA",
    image: heroPath("cost-material-estimator-java"),
    codeSnippet: {
      language: "java",
      code: `// Quantity and cost for one material line, from the entered area and stories.
double bricks = areaSqFt * stories * BRICKS_PER_SQFT;
double bricksCost = bricks * pricePerBrick;

double total = bricksCost + sandCost + gravelCost + ironCost + tilingCost + otherCosts;
Files.writeString(Path.of("order.txt"), formatEstimate(total, lines));`,
    },
  },
  {
    slug: "movie-sentiment-nlp-pipeline",
    title: "Movie Sentiment & NLP Pipeline",
    category: "NLP & DATA",
    description:
      "A Python NLP pipeline that collects about 9,400 top-rated movie records from TMDB and cleans their text so it is ready for sentiment and recommendation models.",
    longDescription:
      "An end-to-end data collection and NLP preprocessing pipeline. It pulls roughly 9,400 top-rated movie records from the TMDB API and prepares the descriptions for model training: lowercasing and noise removal, expansion of internet slang (for example 'lol' to 'laughing out loud'), fast spelling correction with SymSpell, stopword removal and spaCy lemmatization. A checkpoint system saves progress to CSV and JSON so long runs can resume. The cleaned dataset (name, description, genre and lemmatized tokens) is the input for the next stages: training a sentiment analysis model and a content-based recommender.",
    tags: ["Python", "NLP", "spaCy", "SymSpell", "TMDB API", "pandas"],
    href: "https://github.com/saadUmmati/Sentiment_analyzer_for_movies",
    image: heroPath("movie-sentiment-nlp-pipeline"),
    codeSnippet: {
      language: "python",
      code: `# One record through the pipeline: normalize, expand slang, fix spelling, lemmatize.
def preprocess(text: str) -> list[str]:
    text = re.sub(r"[^a-z\s]", " ", text.lower())
    text = expand_slang(text)                       # "lol" -> "laughing out loud"
    text = symspell.lookup_compound(text, max_edit_distance=2)[0].term
    return [t.lemma_ for t in nlp(text) if not t.is_stop]`,
    },
  },
  {
    slug: "caran-car-brand-website",
    title: "Car'an Car Brand Website",
    category: "WEB",
    description:
      "A responsive website for a car brand, built with plain HTML, CSS and JavaScript: a latest-models showcase, a mobile menu and a subscribe section.",
    longDescription:
      "A car brand website built from scratch with HTML, CSS and vanilla JavaScript, with no framework. It shows the brand's latest models in a card grid with a bold racing-style typeface, a navigation that sticks on larger screens and collapses into a toggled menu on phones, a subscribe section and a footer with page links.",
    tags: ["HTML", "CSS", "JavaScript", "Responsive Design"],
    href: "https://github.com/saadUmmati/Car-an",
    image: heroPath("caran-car-brand-website"),
    codeSnippet: {
      language: "javascript",
      code: `// Mobile menu: swap the visible state of the menu and its buttons.
function toggleMenu() {
  const open = mainMenu.classList.toggle("showMenu");
  mainMenu.classList.toggle("hideMenu", !open);
  button1.classList.toggle("hideMenu", open);
  button2.classList.toggle("hideMenu", !open);
}`,
    },
  },
];

// The home page shows only these four, the projects most directly about AI. All projects live on /projects.
export const homeProjectSlugs = ["clipgallery", "quiz-generation-automation", "lead-generation-tool", "e-wardrobe"];
