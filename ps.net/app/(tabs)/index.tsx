import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';

export default function HomeScreen() {
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#181C23', dark: '#181C23' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.heroLogo}
        />
      }
    >
      {/* Hero Section */}
      <ThemedView style={styles.heroSection}>
        <ThemedText type="title" style={styles.heroTitle}>
          A meta-community based on our new concept of relative consensus.
        </ThemedText>
        <ThemedText style={styles.heroSubtitle}>
          When combined with our ATM Rank algorithm these powerful tools will make the DeFi ecosystem more stable, healthy & prosperous.
        </ThemedText>
      </ThemedView>

      {/* Statistic Cards */}
      <ThemedView style={styles.statsRow}>
        <ThemedView style={styles.statCard}>
          <Image source={require('@/assets/images/cc-icon.png')} style={styles.statIcon} />
          <ThemedText type="subtitle">Number of CC</ThemedText>
          <ThemedText style={styles.statNumber}>54,680,669</ThemedText>
        </ThemedView>
        <ThemedView style={styles.statCard}>
          <Image source={require('@/assets/images/stake-icon.png')} style={styles.statIcon} />
          <ThemedText type="subtitle">Amount staked in CC</ThemedText>
          <ThemedText style={styles.statNumber}>72,774,148</ThemedText>
        </ThemedView>
        <ThemedView style={styles.statCard}>
          <Image source={require('@/assets/images/supply-icon.png')} style={styles.statIcon} />
          <ThemedText type="subtitle">Total supply</ThemedText>
          <ThemedText style={styles.statNumber}>--</ThemedText>
        </ThemedView>
      </ThemedView>

      {/* News/Announcement Section */}
      <ThemedView style={styles.newsCard}>
        <ThemedText type="subtitle">ATM Network Rings in 2024 with Achievements and Bold Plans for 2025</ThemedText>
        <ThemedText>
          On January 6, ATM Network hosted an extraordinary two-day event in Bangkok to celebrate its 2024 milestones and share its bold vision for 2025. This vibrant New Year gathering brought together industry leaders, developers, and partners, highlighting a year of success and inspiring plans for the future.
        </ThemedText>
      </ThemedView>
      
      {/* RuneStone Kingdom Section */}
      <ThemedView style={styles.sectionCard}>
        <ThemedText type="subtitle">Presale and Launch in this August - RuneStone Kingdom</ThemedText>
        <ThemedText>
          The exclusive Deer Girl presale has officially sold out — all 1,000 units were claimed in just 4 hours! Public Beta Launch: August 8, 08:00 UTC. Experience the full game: alchemy, combat, and multi-reward systems.
        </ThemedText>
        <Image source={require('@/assets/images/runestone-kingdom.png')} style={styles.sectionImage} />
      </ThemedView>
      
      {/* LUCA Travel Section */}
      <ThemedView style={styles.sectionCard}>
        <ThemedText type="subtitle">LUCA Travel is Live – Travel with joy, Travel with value!</ThemedText>
        <ThemedText>
          Massive Travel Discounts — Up to 70% Off. Multiple Payment Options — Including Crypto. Token Burn with Every Booking. Try LUCA Travel to explore the world with a brand-new experience.
        </ThemedText>
        <Image source={require('@/assets/images/luca-travel.png')} style={styles.sectionImage} />
        <ThemedText style={{marginTop: 12, color: '#7ecbff'}}>
          Built for the Future of Travel. Book your next flight, hotel, or activity easily with LUCA Travel and enjoy exclusive crypto-powered benefits.
        </ThemedText>
      </ThemedView>

      {/* Timeline Section */}
      <ThemedView style={styles.sectionCard}>
        <ThemedText type="subtitle">Timeline</ThemedText>
        <ThemedText>August 1, 10:00 UTC – Presale for Deer Girl begins</ThemedText>
        <ThemedText>August 8, 08:00 UTC – Public beta of RuneStone Kingdom opens</ThemedText>
        <ThemedText>August 14, 20:00 UTC – Presale ends</ThemedText>
        <ThemedText>August 25–29 – Deer Girl Hero Distribution</ThemedText>
        <ThemedText>August 30, 20:00 UTC – PR weighted airdrop</ThemedText>
      </ThemedView>

      {/* More News Section */}
      <ThemedView style={styles.newsCard}>
        <ThemedText type="subtitle">ATM Network: The Future Is Bright</ThemedText>
        <ThemedText>
          With an incredibly successful 2024 behind them and a sharp vision for the future, ATM Network is ready to make 2025 an even more exciting year. The Bangkok event not only highlighted the platform’s impressive achievements but also emphasised the importance of community, growth, decentralisation, and innovation.
        </ThemedText>
      </ThemedView>

      {/* Feature Highlights Section */}
      <ThemedView style={styles.sectionCard}>
        <ThemedText type="subtitle">Features</ThemedText>
        <ThemedText>• Create your digital-self</ThemedText>
        <ThemedText>• Earn rewards with your PR value</ThemedText>
        <ThemedText>• Connect with a friend through Consensus Contract</ThemedText>
        <ThemedText>• Receive AI-Powered Professional Support</ThemedText>
        <ThemedText>• Elevate engagement with Our Dynamic Messaging Platform</ThemedText>
        <ThemedText>• Redefining Your Social Experience</ThemedText>
      </ThemedView>
      
      {/* Community, Gaming, Ecology, Traveling Section */}
      <ThemedView style={styles.infoRow}>
        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Community</ThemedText>
          <ThemedText>Unleash your influence. Your voice holds power – become a part of our vibrant community and lead the way to a groundbreaking tomorrow.</ThemedText>
        </ThemedView>
        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Gaming</ThemedText>
          <ThemedText>Embark on an exhilarating journey into the future of gaming, where innovation knows no bounds.</ThemedText>
        </ThemedView>
      </ThemedView>
      <ThemedView style={styles.infoRow}>
        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Ecology</ThemedText>
          <ThemedText>With every new connection made through Ecologi, ATM is committed to planting a tree. Join us in making a positive impact on the environment.</ThemedText>
        </ThemedView>
        <ThemedView style={styles.infoCard}>
          <ThemedText type="subtitle">Traveling</ThemedText>
          <ThemedText>Elevate your travel experience with LUCA. Use LUCA to explore the globe, unlocking a new era of convenience and flexibility in travel.</ThemedText>
        </ThemedView>
      </ThemedView>
      
      {/* Social Links & Footer */}
      <ThemedView style={styles.footer}>
        <ThemedText style={styles.footerText}>Follow Our Official Channels</ThemedText>
        <ThemedText style={styles.footerLink}>ATM Official Site: https://www.atm.network</ThemedText>
        <ThemedText style={styles.footerLink}>ATM X: https://x.com/ATMrank</ThemedText>
        <ThemedText style={styles.footerLink}>ATM Telegram: https://t.me/atm_luca</ThemedText>
        <ThemedText style={styles.footerCopyright}>© 2020 - 2025 Autonomous Trust Momentum All Rights Reserved</ThemedText>
      </ThemedView>

    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  heroSection: {
    alignItems: 'center',
    paddingVertical: 32,
    paddingHorizontal: 16,
    backgroundColor: '#181C23',
  },
  heroTitle: {
    textAlign: 'center',
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 8,
    color: '#fff',
  },
  heroSubtitle: {
    textAlign: 'center',
    fontSize: 16,
    color: '#b0b0b0',
    marginBottom: 0,
  },
  heroLogo: {
    height: 120,
    width: 200,
    alignSelf: 'center',
    marginTop: 24,
    marginBottom: 0,
  },
  statsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 24,
    marginHorizontal: 8,
    gap: 8,
  },
  statCard: {
    flex: 1,
    backgroundColor: '#23272F',
    borderRadius: 16,
    alignItems: 'center',
    padding: 16,
    marginHorizontal: 4,
    elevation: 2,
  },
  statIcon: {
    width: 40,
    height: 40,
    marginBottom: 8,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 4,
  },
  newsCard: {
    backgroundColor: '#23272F',
    borderRadius: 16,
    padding: 20,
    margin: 16,
    elevation: 2,
  },
  sectionCard: {
    backgroundColor: '#23272F',
    borderRadius: 16,
    padding: 20,
    marginHorizontal: 16,
    marginBottom: 16,
    alignItems: 'center',
    elevation: 2,
  },
  sectionImage: {
    width: 120,
    height: 60,
    marginTop: 12,
    resizeMode: 'contain',
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginHorizontal: 8,
    marginBottom: 12,
    gap: 8,
  },
  infoCard: {
    flex: 1,
    backgroundColor: '#23272F',
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    elevation: 1,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 24,
    marginTop: 24,
    backgroundColor: '#181C23',
  },
  footerText: {
    color: '#fff',
    fontWeight: 'bold',
    marginBottom: 8,
  },
  footerLink: {
    color: '#7ecbff',
    textDecorationLine: 'underline',
    marginBottom: 4,
  },
  footerCopyright: {
    color: '#b0b0b0',
    fontSize: 12,
    marginTop: 12,
    textAlign: 'center',
  },
});
