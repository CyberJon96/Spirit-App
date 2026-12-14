import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

const quotes = [
  {
    text: "Breathing in, I calm body and mind. Breathing out, I smile.",
    author: "Thich Nhat Hanh"
  },
  {
    text: "The present moment is filled with joy and happiness. If you are attentive, you will see it.",
    author: "Thich Nhat Hanh"
  },
  {
    text: "Peace comes from within. Do not seek it without.",
    author: "Buddha"
  }
];

export default function MeditateScreen() {
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(600); // 10 minutes in seconds
  const [dailyStreak, setDailyStreak] = useState(5);
  const [totalMinutes, setTotalMinutes] = useState(120);
  const [quote, setQuote] = useState(quotes[0]);

  useEffect(() => {
    // Randomly select a quote when component mounts
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    setQuote(randomQuote);
  }, []);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (isTimerRunning && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((prev) => prev - 1);
      }, 1000);
    } else if (timeRemaining === 0) {
      setIsTimerRunning(false);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timeRemaining]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleTimer = () => {
    setIsTimerRunning(!isTimerRunning);
  };

  const resetTimer = () => {
    setIsTimerRunning(false);
    setTimeRemaining(600);
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient
        colors={['#1a1a1a', '#2d1a4a']}
        style={styles.gradient}
      >
        <View style={styles.header}>
          <Text style={styles.title}>Meditation</Text>
          <Text style={styles.subtitle}>Find your inner peace</Text>
        </View>

        <View style={styles.quoteContainer}>
          <BlurView intensity={20} style={styles.quoteCard}>
            <Text style={styles.quoteText}>"{quote.text}"</Text>
            <Text style={styles.quoteAuthor}>— {quote.author}</Text>
          </BlurView>
        </View>

        <View style={styles.timerSection}>
          <BlurView intensity={20} style={styles.timerCard}>
            <Text style={styles.timerText}>{formatTime(timeRemaining)}</Text>
            <View style={styles.timerControls}>
              <TouchableOpacity 
                style={styles.timerButton} 
                onPress={toggleTimer}
              >
                <Ionicons 
                  name={isTimerRunning ? "pause" : "play"} 
                  size={24} 
                  color="#9f7aea" 
                />
                <Text style={styles.buttonText}>
                  {isTimerRunning ? "Pause" : "Start"}
                </Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.timerButton} 
                onPress={resetTimer}
              >
                <Ionicons name="refresh" size={24} color="#9f7aea" />
                <Text style={styles.buttonText}>Reset</Text>
              </TouchableOpacity>
            </View>
          </BlurView>
        </View>

        <View style={styles.statsSection}>
          <BlurView intensity={20} style={styles.statsCard}>
            <View style={styles.statItem}>
              <Ionicons name="flame" size={24} color="#9f7aea" />
              <Text style={styles.statLabel}>Daily Streak</Text>
              <Text style={styles.statValue}>{dailyStreak} days</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Ionicons name="time" size={24} color="#9f7aea" />
              <Text style={styles.statLabel}>Total Time</Text>
              <Text style={styles.statValue}>{totalMinutes} mins</Text>
            </View>
          </BlurView>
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
  quoteContainer: {
    padding: 20,
  },
  quoteCard: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  quoteText: {
    fontSize: 18,
    color: '#fff',
    fontStyle: 'italic',
    lineHeight: 24,
  },
  quoteAuthor: {
    fontSize: 14,
    color: '#9f7aea',
    marginTop: 10,
    textAlign: 'right',
  },
  timerSection: {
    padding: 20,
  },
  timerCard: {
    padding: 30,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    alignItems: 'center',
  },
  timerText: {
    fontSize: 60,
    fontWeight: 'bold',
    color: '#fff',
    fontVariant: ['tabular-nums'],
  },
  timerControls: {
    flexDirection: 'row',
    marginTop: 20,
    gap: 20,
  },
  timerButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(159, 122, 234, 0.1)',
    padding: 15,
    borderRadius: 10,
    gap: 10,
  },
  buttonText: {
    color: '#9f7aea',
    fontSize: 16,
    fontWeight: '600',
  },
  statsSection: {
    padding: 20,
  },
  statsCard: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    flexDirection: 'row',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(159, 122, 234, 0.2)',
    marginHorizontal: 20,
  },
  statLabel: {
    color: '#9f7aea',
    fontSize: 14,
    marginTop: 5,
  },
  statValue: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
});
