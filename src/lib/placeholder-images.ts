import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  imageHint: string;
  address: string;
  neighborhood: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = data.placeholderImages;
