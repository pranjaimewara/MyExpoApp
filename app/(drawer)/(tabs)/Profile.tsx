import { getInterFontFamily } from '@/constants/fonts';
import { fetchDummyImages, ImageItem } from '@/services/imageApi';
import * as Linking from 'expo-linking';
import { useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Platform,
  Share,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

type Props = {}

const Profile = (props: Props) => {
  const router = useRouter();
  const [images, setImages] = useState<ImageItem[]>([]);
  const [loading, setLoading] = useState(true);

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
      // Prefetch first 10 images for better performance
      const fetchedImages = await fetchDummyImages(10, 400, 400);
      const prefetchPromises = fetchedImages.map((item) => {
        return Image.prefetch(item.url).catch((err) => {
          console.warn('Prefetch failed for:', item.url, err);
        });
      });
      await Promise.all(prefetchPromises);
      console.log('Prefetched images successfully');
    } catch (error) {
      console.warn('Prefetch error:', error);
    }
  };

  const handleShareProfile = async () => {
    try {
      // Generate deep link URL
      const deepLinkUrl = Linking.createURL('/(drawer)/(tabs)/Profile', {
        scheme: 'myexpoapp',
      });

      const result = await Share.share({
        message: `Check out my profile! ${deepLinkUrl}`,
        title: 'Share Profile',
        url: Platform.OS === 'ios' ? deepLinkUrl : undefined,
      });

      if (result.action === Share.sharedAction) {
        console.log('Profile shared successfully');
      }
    } catch (error: any) {
      Alert.alert('Error', error.message);
    }
  };

  const renderImageItem = ({ item }: { item: ImageItem }) => {
    return (
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: item.url }}
          style={styles.image}
          // react-native Image uses default caching behavior
          // iOS: Uses NSURLCache with default policy
          // Android: Uses default HTTP cache
          resizeMode="cover"
        />
        <Text style={styles.imageId}>ID: {item.id}</Text>
      </View>
    );
  };

  if (loading) {
    return (
      <View style={styles.container}>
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
        <Text style={styles.title}>Profile</Text>
        <Text style={styles.subtitle}>Using react-native Image</Text>
        <Text style={styles.cacheInfo}>Cache: Default (NSURLCache on iOS, HTTP cache on Android)</Text>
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

      <View style={styles.footer}>
        <TouchableOpacity
          style={styles.settingsButton}
          onPress={handleShareProfile}
        >
          <Text style={styles.settingsButtonText}>🔗 Share Profile</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.settingsButton}
          onPress={() => router.push('/screens/Settings')}
        >
          <Text style={styles.settingsButtonText}>⚙️ Settings (expo-image)</Text>
        </TouchableOpacity>
      </View>
    </View>
  )
}

export default Profile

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
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    fontFamily: getInterFontFamily('bold'),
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
  footer: {
    padding: 20,
    backgroundColor: '#f9f9f9',
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  settingsButton: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
    alignItems: 'center',
  },
  settingsButtonText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#fff',
  },
})

