import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { BlurView } from 'expo-blur';
import { Ionicons } from '@expo/vector-icons';

type FastingState = 'idle' | 'active' | 'completed';

export default function TrackScreen() {
  const [fastingState, setFastingState] = useState<FastingState>('idle');
  const [startTime, setStartTime] = useState<Date | null>(null);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [streak, setStreak] = useState(7);
  const [totalFasts, setTotalFasts] = useState(32);
  const [longestFast, setLongestFast] = useState(18);
  const [targetHours] = useState(16);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval>;
    if (fastingState === 'active' && startTime) {
      interval = setInterval(() => {
        const now = new Date();
        const elapsed = Math.floor((now.getTime() - startTime.getTime()) / 1000);
        setElapsedTime(elapsed);

        // Auto-complete fast if target reached
        if (elapsed >= targetHours * 3600) {
          setFastingState('completed');
          clearInterval(interval);
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [fastingState, startTime, targetHours]);

  const startFast = () => {
    setStartTime(new Date());
    setFastingState('active');
    setElapsedTime(0);
  };

  const endFast = () => {
    setFastingState('completed');
    // In a real app, we'd save this to storage/backend
    setTotalFasts(prev => prev + 1);
  };

  const resetFast = () => {
    setFastingState('idle');
    setStartTime(null);
    setElapsedTime(0);
  };

  const formatTime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes
      .toString()
      .padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const calculateProgress = () => {
    if (!startTime || fastingState === 'idle') return 0;
    const progress = (elapsedTime / (targetHours * 3600)) * 100;
    return Math.min(progress, 100);
  };

  const renderProgressRing = () => {
    const size = Dimensions.get('window').width * 0.7;
    const strokeWidth = 15;
    const radius = (size - strokeWidth) / 2;
    const circumference = radius * 2 * Math.PI;
    const progress = calculateProgress();
    const offset = circumference - (progress / 100) * circumference;

    return (
      <View style={[styles.progressRing, { width: size, height: size }]}>
        {/* Background circle */}
        <View style={styles.progressBackground} />
        
        {/* Progress circle */}
        <View style={styles.progressForeground}>
          <BlurView intensity={20} style={styles.progressContent}>
            <Text style={styles.timerText}>{formatTime(elapsedTime)}</Text>
            <Text style={styles.targetText}>
              Target: {targetHours} hours
            </Text>
            <Text style={styles.progressText}>
              {Math.min(Math.round(progress), 100)}%
            </Text>
          </BlurView>
        </View>
      </View>
    );
  };

  return (
    <ScrollView style={styles.container}>
      <LinearGradient colors={['#1a1a1a', '#2d1a4a']} style={styles.gradient}>
        <View style={styles.header}>
          <Text style={styles.title}>Spiritual Fasting</Text>
          <Text style={styles.subtitle}>Track Your Journey</Text>
        </View>

        <View style={styles.statsContainer}>
          <BlurView intensity={20} style={styles.statsCard}>
            <View style={styles.stat}>
              <Ionicons name="flame" size={24} color="#9f7aea" />
              <Text style={styles.statValue}>{streak}</Text>
              <Text style={styles.statLabel}>Day Streak</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="time" size={24} color="#9f7aea" />
              <Text style={styles.statValue}>{totalFasts}</Text>
              <Text style={styles.statLabel}>Total Fasts</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.stat}>
              <Ionicons name="trophy" size={24} color="#9f7aea" />
              <Text style={styles.statValue}>{longestFast}h</Text>
              <Text style={styles.statLabel}>Longest</Text>
            </View>
          </BlurView>
        </View>

        <View style={styles.timerContainer}>
          {renderProgressRing()}
        </View>

        <View style={styles.controlsContainer}>
          {fastingState === 'idle' && (
            <TouchableOpacity style={styles.startButton} onPress={startFast}>
              <Text style={styles.buttonText}>Start Fasting</Text>
            </TouchableOpacity>
          )}
          {fastingState === 'active' && (
            <TouchableOpacity style={styles.endButton} onPress={endFast}>
              <Text style={styles.buttonText}>End Fast</Text>
            </TouchableOpacity>
          )}
          {fastingState === 'completed' && (
            <TouchableOpacity style={styles.resetButton} onPress={resetFast}>
              <Text style={styles.buttonText}>Start New Fast</Text>
            </TouchableOpacity>
          )}
        </View>

        <View style={styles.tipsContainer}>
          <BlurView intensity={20} style={styles.tipsCard}>
            <Text style={styles.tipsTitle}>Fasting Tips</Text>
            <Text style={styles.tipText}>• Stay hydrated with water</Text>
            <Text style={styles.tipText}>• Meditate during hunger waves</Text>
            <Text style={styles.tipText}>• Break fast gently with light foods</Text>
            <Text style={styles.tipText}>• Use this time for spiritual reflection</Text>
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
    minHeight: '100%',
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
  statsContainer: {
    padding: 20,
  },
  statsCard: {
    flexDirection: 'row',
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    justifyContent: 'space-between',
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statDivider: {
    width: 1,
    backgroundColor: 'rgba(159, 122, 234, 0.2)',
    marginHorizontal: 10,
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginVertical: 5,
  },
  statLabel: {
    fontSize: 14,
    color: '#9f7aea',
  },
  timerContainer: {
    alignItems: 'center',
    marginVertical: 20,
  },
  progressRing: {
    position: 'relative',
    alignItems: 'center',
    justifyContent: 'center',
  },
  progressBackground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 1000,
    borderWidth: 15,
    borderColor: 'rgba(159, 122, 234, 0.1)',
  },
  progressForeground: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 1000,
    borderWidth: 15,
    borderColor: '#9f7aea',
    transform: [{ rotate: '-90deg' }],
  },
  progressContent: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '90deg' }],
    borderRadius: 1000,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
  },
  timerText: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#fff',
    fontVariant: ['tabular-nums'],
  },
  targetText: {
    fontSize: 16,
    color: '#9f7aea',
    marginTop: 5,
  },
  progressText: {
    fontSize: 24,
    color: '#fff',
    marginTop: 5,
  },
  controlsContainer: {
    padding: 20,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#9f7aea',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    width: '80%',
  },
  endButton: {
    backgroundColor: '#ef4444',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    width: '80%',
  },
  resetButton: {
    backgroundColor: '#9f7aea',
    paddingHorizontal: 40,
    paddingVertical: 15,
    borderRadius: 25,
    width: '80%',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  tipsContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  tipsCard: {
    padding: 20,
    borderRadius: 15,
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
  },
  tipsTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 15,
  },
  tipText: {
    fontSize: 16,
    color: '#fff',
    marginBottom: 10,
    opacity: 0.8,
  },
});
