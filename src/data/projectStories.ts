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
};
