/**
 * Dummy API service for fetching image URLs
 * Uses Picsum Photos API for demonstration purposes
 */

export interface ImageItem {
  id: string;
  url: string;
  width: number;
  height: number;
  author?: string;
}

const PICSUM_BASE_URL = 'https://picsum.photos';

/**
 * Generate a list of dummy image URLs
 * @param count Number of images to fetch
 * @param width Image width
 * @param height Image height
 * @returns Array of ImageItem objects
 */
export const fetchDummyImages = async (
  count: number = 50,
  width: number = 400,
  height: number = 400
): Promise<ImageItem[]> => {
  // Simulate API delay
  await new Promise((resolve) => setTimeout(resolve, 500));

  const images: ImageItem[] = [];
  
  for (let i = 0; i < count; i++) {
    // Use different seeds to get different images
    const seed = Math.floor(Math.random() * 1000) + i;
    images.push({
      id: `image-${seed}`,
      url: `${PICSUM_BASE_URL}/seed/${seed}/${width}/${height}`,
      width,
      height,
      author: `Author ${seed}`,
    });
  }

  return images;
};

/**
 * Prefetch images for better performance
 * @param urls Array of image URLs to prefetch
 */
export const prefetchImages = async (urls: string[]): Promise<void> => {
  // This will be implemented in the components using the respective Image libraries
  return Promise.resolve();
};

