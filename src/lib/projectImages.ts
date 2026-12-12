// ONE place that decides where project pictures live (safe for client and server code).
//
//   public/images/projects/<slug>/hero.png         the big picture (card + page header)
//   public/images/projects/<slug>/gallery-01.png   extra pictures, numbered 01, 02, 03 ...
//
// To update a picture later: save the new file with the SAME name in the SAME folder (PNG).
// Nothing in the code changes. New gallery pictures appear automatically as long as they
// are named gallery-01.png, gallery-02.png, ... (see projectGallery.ts).
export const PROJECT_IMAGE_ROOT = "/images/projects";
// Most heroes are .png; the newer ones came as .jpg. If you replace a hero with a file of the OTHER type,
// add or change its slug here (the only place that knows).
const HERO_EXT: Record<string, "png" | "jpg"> = {
  "lead-generation-tool": "jpg",
  "quiz-generation-automation": "jpg",
  "cost-material-estimator-java": "jpg",
  "movie-sentiment-nlp-pipeline": "jpg",
  "caran-car-brand-website": "jpg",
  "taskeen-music-player": "jpg",
  "omnihub-android-app": "jpg",
};
export const heroPath = (slug: string) => `${PROJECT_IMAGE_ROOT}/${slug}/hero.${HERO_EXT[slug] ?? "png"}`;
