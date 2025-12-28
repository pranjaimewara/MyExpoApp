import { fetchDummyImages, ImageItem } from '@/services/imageApi';
import { RootState } from '@/src/redux/store';
import { Image } from 'expo-image';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { useSelector } from 'react-redux';

type Props = {}

const Settings = (props: Props) => {
  const router = useRouter();
  const token = useSelector((state: RootState) => state.notification.token);
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);

  console.log("PUSHTOKEN====", token);

  useEffect(() => {
    loadImages();
    prefetchImageUrls();
  }, []);

  const loadImages = async () => {
    try {
      setLoading(true);
      const fetchedImages = await fetchDummyImages(50, 400, 400);
      setImages(fetchedImages);
    } catch (error) {
      Alert.alert('Error', 'Failed to load images');
      console.error('Error loading images:', error);
    } finally {
      setLoading(false);
    }
  };

  const prefetchImageUrls = async () => {
    try {
      // Prefetch first 10 images for better performance using expo-image
      const fetchedImages = await fetchDummyImages(10, 400, 400);
      const prefetchPromises = fetchedImages.map((item) => {
        return Image.prefetch(item.url, {
          cachePolicy: 'memory-disk',
        }).catch((err) => {
          console.warn('Prefetch failed for:', item.url, err);
        });
      });
      await Promise.all(prefetchPromises);
      console.log('Prefetched images successfully with expo-image');
    } catch (error) {
      console.warn('Prefetch error:', error);
    }
  };

  const renderImageItem = ({ item }: { item: ImageItem }) => {
    return (
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.url }}
          style={styles.image}
          contentFit="cover"
          transition={200}
          // Cache policy for expo-image
          cachePolicy="memory-disk"
          // Enable placeholder while loading
          placeholder={{ blurhash: 'L6PZfSi_.AyE_3t7t7R**0o#DgR4' }}
        />
        <Text style={styles.imageId}>ID: {item.id}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <TouchableOpacity
              style={styles.backButton}
              onPress={() => router.back()}
            >
              <Text style={styles.backButtonText}>← Back</Text>
            </TouchableOpacity>
          </View>
          <Text style={styles.title}>Settings</Text>
          <Text style={styles.subtitle}>Using expo-image</Text>
        </View>
        <View style={styles.loadingContainer}>
          <ActivityIndicator size="large" color="#007AFF" />
          <Text style={styles.loadingText}>Loading images...</Text>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => router.back()}
          >
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
        </View>
        <Text style={styles.title}>Settings</Text>
        <Text style={styles.subtitle}>Using expo-image</Text>
        <Text style={styles.cacheInfo}>Cache: memory-disk</Text>
      </View>

      <FlatList
        data={images}
        renderItem={renderImageItem}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={true}
        onEndReached={() => {
          // Load more images when reaching the end
          loadImages();
        }}
        onEndReachedThreshold={0.5}
      />
    </View>
  )
}

export default Settings

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  header: {
    padding: 20,
    paddingTop: 60,
    backgroundColor: '#f9f9f9',
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTop: {
    marginBottom: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    backgroundColor: '#007AFF',
  },
  backButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#666',
    marginBottom: 4,
  },
  cacheInfo: {
    fontSize: 12,
    color: '#999',
    marginTop: 4,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: '#666',
  },
  listContent: {
    padding: 10,
  },
  row: {
    justifyContent: 'space-between',
  },
  imageContainer: {
    width: '48%',
    marginBottom: 10,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: 200,
    backgroundColor: '#e0e0e0',
  },
  imageId: {
    padding: 8,
    fontSize: 10,
    color: '#666',
    textAlign: 'center',
  },
})