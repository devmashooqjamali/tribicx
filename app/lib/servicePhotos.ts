/*
  Two photos per service, in public/assets/img/services/photos/:
  "hero" sits beside the overview text on some services, "detail" is used in the challenges section.
  All are from Pexels (free to use, no attribution needed); the number is the Pexels photo id,
  e.g. https://www.pexels.com/photo/1181675/
*/

export type ServicePhotos = { hero: string; detail: string; alt: string };

const dir = "/assets/img/services/photos";

const list: [slug: string, alt: string, heroId: number, detailId: number][] = [
  ["web-development", "Developer working on code across two monitors", 1181675, 3184339],
  ["mobile-app-development", "Hand holding a phone with an app open in front of a laptop", 5082579, 1181244],
  ["saas-development", "Laptop with code open on a desk in a bright office", 1181467, 3184360],
  ["crm-solutions", "Sales team reviewing a dashboard together at a table", 3184338, 3184287],
  ["erp-systems", "Team working on laptops around one table, seen from above", 3183150, 669615],
  ["ai-machine-learning", "Hand reaching into a network of connected points", 8386440, 6153354],
  ["cms-development", "Editor updating a website on a laptop", 3584994, 3194519],
  ["graphic-design", "Wireframe sketches in a notebook beside a phone", 196644, 3760529],
  ["devops-consulting", "Network cables plugged into a server rack", 1148820, 1181354],
  ["social-media-marketing", "Person scrolling a social feed on a phone", 4549408, 3184418],
  ["ecommerce-development", "Laptop showing an online shop with parcels and a cart", 6214476, 4968391],
  ["blockchain-development", "Crypto coins on a trading chart", 8370752, 6771900],
];

export const servicePhotos: Record<string, ServicePhotos> = Object.fromEntries(
  list.map(([slug, alt]) => [slug, { hero: `${dir}/${slug}-hero.webp`, detail: `${dir}/${slug}-detail.webp`, alt }]),
);
