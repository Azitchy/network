import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { StyleSheet, ScrollView } from 'react-native';
import { Image } from 'expo-image';

export default function EcologyScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#181C23' }} contentContainerStyle={styles.container}>
      <ThemedView style={styles.section}>
        <ThemedText type="title">ATM Ecology</ThemedText>
        <ThemedText style={styles.text}>
          With every new connection made through Ecologi, ATM is committed to planting a tree. Join us in making a positive impact on the environment while enjoying seamless and secure transactions.
        </ThemedText>
        <Image source={require('@/assets/images/ecology.png')} style={{width: 120, height: 60, marginTop: 12, resizeMode: 'contain'}} />
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Ecologi Wallet</ThemedText>
        <ThemedText style={styles.text}>
          0xb6c83fA7Bb9B5C23e96130CDEFD70977460031B9
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Eco-Friendly Initiative</ThemedText>
        <ThemedText style={styles.text}>
          ATM is committed to planting a tree for every new connection. Switch to ATM today and watch your financial footprint transform into a greener future!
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
