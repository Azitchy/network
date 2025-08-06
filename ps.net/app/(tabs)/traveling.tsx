import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';

export default function TravelingScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#181C23' }} contentContainerStyle={styles.container}>
      <ThemedView style={styles.section}>
        <ThemedText type="title">LUCA Travel</ThemedText>
        <ThemedText style={styles.text}>
          LUCA Travel is built on a sustainable model. Book your next flight, hotel, or activity easily with one of the most valuable prices in a crypto context.
        </ThemedText>
        <Image source={require('@/assets/images/luca-travel.png')} style={{width: 120, height: 60, marginTop: 12, resizeMode: 'contain'}} />
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">What You Can Expect</ThemedText>
        <ThemedText style={styles.text}>• Massive Travel Discounts — Up to 70% Off</ThemedText>
        <ThemedText style={styles.text}>• Multiple Payment Options — Including Crypto</ThemedText>
        <ThemedText style={styles.text}>• Token Burn with Every Booking</ThemedText>
        <ThemedText style={styles.text}>• Built for the Future of Travel</ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">How It Works</ThemedText>
        <ThemedText style={styles.text}>
          A portion of all revenue from bookings is used to burn LUCA tokens, reducing supply and supporting a healthier, more stable ecosystem for our community.
        </ThemedText>
      </ThemedView>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
    backgroundColor: '#181C23',
  },
  section: {
    marginBottom: 24,
    backgroundColor: '#23272F',
    borderRadius: 16,
    padding: 20,
    alignItems: 'center',
  },
  text: {
    color: '#fff',
    marginTop: 8,
    marginBottom: 8,
    textAlign: 'center',
  },
});
