import { User } from '@/constants/data/users';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

const ListDetails = () => {
  const router = useRouter();
  const params = useLocalSearchParams();
  
  const user: User = JSON.parse(params.user as string) as User;

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.contentContainer}>
      <View style={styles.header}>
        <Text style={styles.title}>User Details</Text>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.detailsContainer}>
        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Name:</Text>
          <Text style={styles.value}>{user.name}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Email:</Text>
          <Text style={styles.value}>{user.email}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Age:</Text>
          <Text style={styles.value}>{user.age}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Date of Birth:</Text>
          <Text style={styles.value}>{user.dob}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Phone Number:</Text>
          <Text style={styles.value}>{user.number}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Address:</Text>
          <Text style={styles.value}>{user.address}</Text>
        </View>

        <View style={[styles.detailRow, styles.detailRowWithBorder]}>
          <Text style={styles.label}>Father's Name:</Text>
          <Text style={styles.value}>{user.f_name}</Text>
        </View>

        <View style={styles.detailRow}>
          <Text style={styles.label}>Mother's Name:</Text>
          <Text style={styles.value}>{user.m_name}</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  contentContainer: {
    padding: 20,
    paddingTop: 60,
  },
  header: {
    marginBottom: 30,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#333',
  },
  backButton: {
    padding: 8,
    paddingHorizontal: 12,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  backButtonText: {
    fontSize: 16,
    color: '#007AFF',
    fontWeight: '600',
  },
  detailsContainer: {
    backgroundColor: '#f9f9f9',
    borderRadius: 12,
    padding: 20,
    gap: 20,
  },
  detailRow: {
    paddingBottom: 15,
  },
  detailRowWithBorder: {
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
    marginBottom: 5,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  value: {
    fontSize: 18,
    color: '#333',
    fontWeight: '500',
  },
  button: {
    backgroundColor: '#007AFF',
    padding: 15,
    borderRadius: 8,
    marginTop: 20,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default ListDetails;


