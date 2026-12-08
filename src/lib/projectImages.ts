// ONE place that decides where project pictures live (safe for client and server code).
//
//   public/images/projects/<slug>/hero.png         the big picture (card + page header)
//   public/images/projects/<slug>/gallery-01.png   extra pictures, numbered 01, 02, 03 ...
//
// To update a picture later: save the new file with the SAME name in the SAME folder (PNG).
// Nothing in the code changes. New gallery pictures appear automatically as long as they
// are named gallery-01.png, gallery-02.png, ... (see projectGallery.ts).
export const PROJECT_IMAGE_ROOT = "/images/projects";
export const heroPath = (slug: string) => `${PROJECT_IMAGE_ROOT}/${slug}/hero.png`;
