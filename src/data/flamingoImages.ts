import lastLessonImg from "../assets/images/flamingo_last_lesson_1798282248817.jpg";
import lostSpringImg from "../assets/images/flamingo_lost_spring_1798282248986.jpg";
import deepWaterImg from "../assets/images/flamingo_deep_water_1798282249764.jpg";
import rattrapImg from "../assets/images/flamingo_the_rattrap_1798282249765.jpg";
import myMotherImg from "../assets/images/flamingo_my_mother_1798282250762.jpg";
import keepingQuietImg from "../assets/images/flamingo_keeping_quiet_1798282251503.jpg";
import type { FlamingoChapter } from "../types/flamingo";

export const FLAMINGO_PLATE_IMAGES: Partial<
  Record<NonNullable<FlamingoChapter["imageKey"]>, string>
> = {
  "last-lesson": lastLessonImg,
  "lost-spring": lostSpringImg,
  "deep-water": deepWaterImg,
  rattrap: rattrapImg,
  "my-mother": myMotherImg,
  "keeping-quiet": keepingQuietImg,
};
