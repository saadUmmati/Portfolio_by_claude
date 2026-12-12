// Client testimonials. Confirmed by the site owner as real, with permission to publish.
// Each one belongs to a project (projectSlug) and links to its page. No star ratings are shown:
// the average rating on the site comes from the platforms, not from these quotes.
export interface Testimonial {
  name: string;
  organization?: string;
  location?: string;
  project: string;
  projectSlug: string;
  quote: string;
  initials: string;
  image?: string; // optional real photo (with permission); otherwise a monogram panel is shown
}

/** "MindByte Studios" or "Australia" (whichever the client gave), or nothing. */
export const testimonialWho = (t: Testimonial) => t.organization ?? t.location ?? "";

export const testimonials: Testimonial[] = [
  {
    name: "Asif Mehmood",
    
    project: "YOLOv8 Helmet Detection",
    projectSlug: "yolov8-helmet-detection",
    initials: "AM",
    quote:
      "Saad did a great job developing the helmet detection system. What I appreciated most was the focus on making the model practical for real-world workplace safety monitoring rather than just achieving results in testing. The detection process was straightforward, and the overall implementation was well organized. He also communicated the technical aspects clearly throughout the project.",
  },
  {
    name: "Hassan Iftikhar",
    organization: "MindByte Studios",
    project: "AR Measurement App",
    projectSlug: "ar-measurement-app",
    initials: "HI",
    quote:
      "We discussed an Android measurement solution that could work across devices without depending entirely on dedicated depth sensors. Saad approached the problem thoughtfully, combining ARCore with Depth Anything V2 as a potential solution. I particularly appreciated the research behind the architecture and the attention given to device compatibility and practical limitations. His ability to break down a technically challenging idea into an understandable implementation plan was impressive.",
  },
  {
    name: "Abdul Basit",
    organization: "IQRA",
    project: "Taskeen Music Player",
    projectSlug: "taskeen-music-player",
    initials: "AB",
    quote:
      "Saad developed a well-structured Android music player with all the essential playback features we wanted. The integration of background playback, notification controls, and lock-screen functionality made the application feel much more complete than a basic music player. I also appreciated the attention to album artwork and the overall user experience. Communication was clear, and the work was delivered professionally.",
  },
  {
    name: "Waqas Zahoor",
    organization: "RUHEA Store",
    project: "RUHEA Fragrances",
    projectSlug: "ruhea-fragrances",
    initials: "WZ",
    quote:
      "Saad did an excellent job building our fragrance e-commerce website. We wanted something that reflected the premium identity of our brand while also providing the functionality needed to manage products and orders. The website has a clean presentation, and the 3D product visuals add a distinctive touch to the shopping experience. The admin functionality also makes managing the store much easier. Overall, a professional experience working with him.",
  },
  {
    name: "Jamal Asif",
    location: "Australia",
    project: "OmniHub",
    projectSlug: "omnihub-android-app",
    initials: "JA",
    quote:
      "I liked Saad's approach to bringing multiple useful features together in one Android application. OmniHub combines weather updates, technology news, and contact management without making the interface feel unnecessarily complicated. The visual design is particularly distinctive, and the transitions between sections make the experience smooth. He paid attention to both functionality and presentation, which made the project stand out.",
  },
  {
    name: "Awais Bin Khalid",
    location: "UAE",
    project: "Arab Relocation Services",
    projectSlug: "original-ars",
    initials: "AK",
    quote:
      "Saad worked on our website with a clear understanding of what a relocation business needs to communicate to potential customers. The website brings our services together in a structured way, making it easier for visitors to understand what we offer and get in touch with us. I particularly liked the inclusion of the quotation section and WhatsApp contact functionality. Communication throughout the project was smooth, and he was receptive to our requirements.",
  },
  {
    name: "BD Sol",
    location: "USA",
    project: "Lead Generation Tool",
    projectSlug: "lead-generation-tool",
    initials: "BS",
    quote:
      "Saad developed a lead generation solution with a practical focus on simplifying the process of finding and organizing potential business leads. What I appreciated was his attention to making the workflow useful rather than simply adding features. The overall approach was well thought out, and he demonstrated a good understanding of how automation and AI-assisted workflows can support business development. It was a positive experience working with him.",
  },
  {
    name: "Fariha Azmat",
    organization: "HEC",
    project: "Automated Quiz Generation AI Automation",
    projectSlug: "quiz-generation-automation",
    initials: "FA",
    quote:
      "Saad worked on an interesting automation solution for the education sector. The workflow takes a course as input, generates relevant prerequisite topics, creates quizzes, and analyzes student responses to identify learning gaps. I particularly liked the verification stage, which helps ensure that generated questions remain relevant to the course. The automated reporting and follow-up process also make the concept useful for educators who want better insight into their students' understanding.",
  },
];
