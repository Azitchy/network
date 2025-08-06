import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Image, ScrollView, StyleSheet } from 'react-native';

export default function GamingScreen() {
  return (
    <ScrollView style={{ backgroundColor: '#181C23' }} contentContainerStyle={styles.container}>
      <ThemedView style={styles.section}>
        <ThemedText type="title">RuneStone Kingdom</ThemedText>
        <ThemedText style={styles.text}>
          RuneStone Kingdom is a blockchain-based game that gained significant community acclaim. Experience alchemy, combat, and multi-reward systems. Public Beta Launch: August 8, 08:00 UTC.
        </ThemedText>
        <Image source={require('@/assets/images/runestone-kingdom.png')} style={styles.image} />
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Game Fund Success</ThemedText>
        <ThemedText style={styles.text}>
          The ATM Game Fund played a vital role in supporting all game developers, users, and contributors in 2024. Notable outcome: the successful development and launch of RuneStone Kingdom.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Deer Girl Presale</ThemedText>
        <ThemedText style={styles.text}>
          The exclusive Deer Girl presale sold out in 4 hours! Another 1,000 Deer Girl heroes are waiting to be forged directly in-game.
        </ThemedText>
      </ThemedView>
      <ThemedView style={styles.section}>
        <ThemedText type="subtitle">Gameplay Overview</ThemedText>
        <ThemedText style={styles.text}>
          Produce RuneStones through hero alchemy, upgrade heroes, and earn rewards. Gold is the essential in-game currency, earned via PvE and PvP challenges.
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
  image: {
    width: 120,
    height: 60,
    marginTop: 12,
    resizeMode: 'contain',
  },
});
