export const getImageFilename = (imageUrl: string | undefined): string => {
  if (!imageUrl) return '';
  return imageUrl.split('/').pop() || imageUrl;
};
