// Petites fonctions partagées par les pages Reviews.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { ImageMetadata } from 'astro';

export type Review = CollectionEntry<'reviews'>;

// slug = valeur de « type » dans le front matter ; label = colonne 2 ; one = une seule critique
export const categories = [
  { slug: 'film', label: 'Film', one: 'Film' },
  { slug: 'stage', label: 'Stage', one: 'Stage' },
  { slug: 'live', label: 'Live', one: 'Live' },
  { slug: 'exhibition', label: 'Exhibitions', one: 'Exhibition' },
  { slug: 'read-listen', label: 'Read & Listen', one: 'Read & Listen' },
] as const;

export const categoryOf = (review: Review) => categories.find((c) => c.slug === review.data.type)!;

// Adresse d'une page, valable aussi si le site est rangé dans un sous-dossier.
export const url = (path = '') => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
export const reviewUrl = (review: Review) => url(`reviews/${review.data.type}/${review.id}/`);

// Les critiques publiques, de la plus récente à la plus ancienne.
export const getReviews = async () =>
  (await getCollection('reviews', ({ data }) => data.public))
    .sort((a, b) => b.data.seen_on.valueOf() - a.data.seen_on.valueOf());

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });

// Le champ « image » contient un nom de fichier rangé dans src/assets/reviews/.
const images = import.meta.glob<ImageMetadata>('../assets/reviews/*.{jpg,jpeg,png,webp,avif}', {
  eager: true,
  import: 'default',
});
export const imageOf = (review: Review) => {
  if (!review.data.image) return undefined;
  const image = images[`../assets/reviews/${review.data.image}`];
  if (!image) throw new Error(`${review.id} : image introuvable dans src/assets/reviews/ : ${review.data.image}`);
  return image;
};
