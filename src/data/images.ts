/**
 * Every image on the site, with the alt text written under CLAUDE.md D4.
 *
 * The live site ships empty or missing `alt` on all 15 images (ISSUES.md #6).
 * D4 is a scoped exception to rule 1: alt text is written here, decorative
 * marks keep `alt=""`, and every string is listed in docs/alt-text-review.md
 * for the client to sign off. Visible copy is untouched.
 *
 * Filenames are the originals from wp-content/uploads (CLAUDE.md rule 5).
 */
import confidenceSelfworthHope from '../assets/images/confidence-selfworth-hope.png';
import countryside from '../assets/images/countryside.png';
import ejbpSusannah2 from '../assets/images/EJBP-Susannah2.jpg';
import hands from '../assets/images/Hands.png';
import kidgePhoto2024 from '../assets/images/Kidge-photo-2024.jpg';
import laptopCoffee from '../assets/images/laptop-coffee.png';
import leafCapital from '../assets/images/leaf-capital.png';
import leafCentre from '../assets/images/leaf-centre.png';
import leafLeft from '../assets/images/leaf-left.png';
import leafRight from '../assets/images/leaf-right.png';
import leafUp from '../assets/images/leaf-up.png';
import sfTherapyBook from '../assets/images/sf-therapy-book.jpg';
import susannahsobart from '../assets/images/susannahsobart.jpg';

export const images = {
  hands: {
    src: hands,
    alt: 'Single-line drawing of two open hands held side by side, palms up.',
  },
  countryside: {
    src: countryside,
    alt: 'Single-line drawing of a winding path leading through hills, trees and wildflowers.',
  },
  confidenceSelfworthHope: {
    src: confidenceSelfworthHope,
    alt: 'Single-line drawing in which a tangled knot unwinds into the handwritten words hope, self worth and confidence, ending in a sunburst.',
  },
  laptopCoffee: {
    src: laptopCoffee,
    alt: 'Single-line drawing of an open laptop, keyboard and mug of coffee on a desk.',
  },
  leafCapital: {
    src: leafCapital,
    alt: 'Single-line drawing of a seedling growing beside rising stacks of coins.',
  },
  susannahPortraitHome: {
    src: ejbpSusannah2,
    alt: 'Susannah Stobart, seated, wearing glasses and a blue floral shirt.',
  },
  susannahPortraitTraining: {
    src: susannahsobart,
    alt: 'Susannah Stobart, smiling, wearing glasses and a dark red cardigan.',
  },
  kidgePortrait: {
    src: kidgePhoto2024,
    alt: 'Kidge Burns, smiling, wearing a dark top.',
  },
  sfTherapyBook: {
    src: sfTherapyBook,
    alt: 'Cover of Working with Solution Focused Brief Therapy in Healthcare Settings: A Practical Guide by Kidge Burns and Sarah Northcott.',
  },

  /*
   * Decorative. These leaf marks sit beside or above text that already says
   * everything they convey, so they are hidden from assistive tech (D4).
   */
  leafUp: { src: leafUp, alt: '' },
  leafLeft: { src: leafLeft, alt: '' },
  leafCentre: { src: leafCentre, alt: '' },
  leafRight: { src: leafRight, alt: '' },
} as const;
