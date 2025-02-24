import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Link } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#2d1a4a']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Spirit</Text>
          <Text style={styles.subtitle}>Your AI Spiritual Guide</Text>
        </View>

        <View style={styles.cardContainer}>
          <Link href="/chat" asChild>
            <BlurView intensity={20} style={styles.card}>
              <Ionicons name="chatbubbles" size={24} color="#9f7aea" />
              <Text style={styles.cardTitle}>Chat with AI Sage</Text>
              <Text style={styles.cardDescription}>
                Get personalized spiritual guidance and wisdom
              </Text>
            </BlurView>
          </Link>

          <Link href="/meditate" asChild>
            <BlurView intensity={20} style={styles.card}>
              <Ionicons name="leaf" size={24} color="#9f7aea" />
              <Text style={styles.cardTitle}>Meditate</Text>
              <Text style={styles.cardDescription}>
                Guided meditations tailored to your needs
              </Text>
            </BlurView>
          </Link>

          <Link href="/track" asChild>
            <BlurView intensity={20} style={styles.card}>
              <Ionicons name="timer" size={24} color="#9f7aea" />
              <Text style={styles.cardTitle}>Spiritual Fasting</Text>
              <Text style={styles.cardDescription}>
                Track your fasting journey and build mindful eating habits
              </Text>
            </BlurView>
          </Link>
        </View>
      </LinearGradient>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a1a',
  },
  gradient: {
    flex: 1,
    minHeight: 800,
  },
  header: {
    padding: 20,
    paddingTop: 60,
    alignItems: 'center',
  },
  title: {
    fontSize: 40,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 18,
    color: '#9f7aea',
    opacity: 0.8,
  },
  cardContainer: {
    padding: 20,
    gap: 20,
  },
  card: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    overflow: 'hidden',
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginTop: 10,
  },
  cardDescription: {
    fontSize: 16,
    color: '#ccc',
    marginTop: 5,
  },
});