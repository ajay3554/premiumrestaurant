
import { assetPath } from "../lib/asset";

export const products = [
  // 1. ORIGINAL ROAST CHICKEN
  {
    name: "COQ RÔTI",
    subtitle: "THE ORIGINAL ROAST",
    description:
      "Golden roasted chicken, seasoned with our signature herbs and slowly cooked to perfection.",
    price: "10,90 €",
    image: assetPath("/images/coq-roti.jpg"),
  },

  // 2. SIGNATURE ROAST CHICKEN
  {
    name: "COQ RÔTI",
    subtitle: "SIGNATURE EDITION",
    description:
      "Our signature whole roasted chicken, rich in flavour and beautifully caramelised.",
    price: "11,90 €",
    image: assetPath("/images/coq-signature.jpg"),
  },

  // 3. HALF ROAST CHICKEN
  {
    name: "COQ RÔTI DEMI",
    subtitle: "HALF PORTION",
    description:
      "A delicious half roasted chicken, perfectly seasoned and freshly served.",
    price: "6,50 €",
    image: assetPath("/images/coq-demi.jpg"),
  },

  // 4. CHICKEN DRUMSTICKS
  {
    name: "COQ PILON",
    subtitle: "THREE PIECES",
    description:
      "Three tender chicken drumsticks, roasted until beautifully golden.",
    price: "3,90 €",
    image: assetPath("/images/coq-pilon.jpg"),
  },

  // 5. ROASTED CHICKEN THIGHS
  {
    name: "COQ CUISSES",
    subtitle: "ROASTED CHICKEN THIGHS",
    description:
      "Juicy roasted chicken thighs with a delicious golden finish.",
    price: "3,50 €",
    image: assetPath("/images/coq-cuisses.jpg"),
  },

  // 6. HONEY GLAZED GRILLED WINGS
  {
    name: "COQ MIEL",
    subtitle: "HONEY GLAZED WINGS",
    description:
      "Juicy grilled chicken wings coated in a rich honey glaze with sesame and fresh herbs.",
    price: "À définir",
    image: assetPath("/images/coq-miel.webp"),
  },

  // 7. SPICY GRILLED CHICKEN SKEWERS
  {
    name: "COQ ÉPICÉ",
    subtitle: "SPICY GRILLED SKEWERS",
    description:
      "Tender chicken skewers grilled with spicy chilli, garlic and our signature seasoning.",
    price: "À définir",
    image: assetPath("/images/coq-epice.webp"),
  },

  // 8. HERB GRILLED CHICKEN
  {
    name: "COQ GRILLÉ",
    subtitle: "HERB GRILLED CHICKEN",
    description:
      "A succulent grilled chicken leg with aromatic herbs, roasted spices and a smoky finish.",
    price: "À définir",
    image: assetPath("/images/coq-grillee.webp"),
  },
] as const;
