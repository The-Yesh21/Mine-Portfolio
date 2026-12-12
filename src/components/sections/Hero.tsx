import { Elias } from "@/components/ui/elias-author-hero";
import {
  HERO_BOOKS,
  HERO_LETTER,
  HERO_PORTRAIT,
  HERO_PROFILE,
} from "@/data/portfolio";

export function Hero() {
  return (
    <Elias
      brand={HERO_PROFILE.brand}
      navLinks={HERO_PROFILE.navLinks}
      navCta={HERO_PROFILE.navCta}
      navStatus={HERO_PROFILE.navStatus}
      name={HERO_PROFILE.name}
      intro={HERO_PROFILE.intro}
      socialLinks={HERO_PROFILE.socialLinks}
      bookCard={HERO_PROFILE.bookCard}
      books={HERO_BOOKS}
      letter={HERO_LETTER}
      portrait={HERO_PORTRAIT}
    />
  );
}
