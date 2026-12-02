
import React, { useState } from 'react';
import {
  ActivityIndicator,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  ScrollView,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import * as Notifications from 'expo-notifications';

// Show notifications even when the app is open.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

export default function App() {
  const [message, setMessage] = useState('');
  const [feedback, setFeedback] = useState(
    'Enter a reminder and choose when you want to be notified.',
  );
  const [feedbackType, setFeedbackType] = useState<
    'info' | 'success' | 'error'
  >('info');
  const [loading, setLoading] = useState(false);

  const scheduleReminder = async (seconds: number) => {
    const reminderMessage = message.trim();

    if (!reminderMessage) {
      setFeedback('Please enter a reminder message first.');
      setFeedbackType('error');
      return;
    }

    setLoading(true);
    setFeedback('');

    try {
      // Ask the user for notification permission.
      const permission = await Notifications.requestPermissionsAsync();

      if (!permission.granted) {
        setFeedback(
          'Notification permission was not granted. Please allow notifications in your device settings to use reminders.',
        );
        setFeedbackType('error');
        return;
      }

      // Schedule the local notification.
      await Notifications.scheduleNotificationAsync({
        content: {
          title: 'My Smart Reminder',
          body: reminderMessage,
          sound: 'default',
        },
        trigger: {
          type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
          seconds,
        },
      });

      const timeText =
        seconds < 60
          ? `${seconds} seconds`
          : `${seconds / 60} minutes`;

      setFeedback(
        `Your reminder was scheduled successfully! You will receive it in ${timeText}.`,
      );
      setFeedbackType('success');
    } catch (error) {
      console.error('Reminder scheduling error:', error);
      setFeedback(
        'Something went wrong while scheduling your reminder. Please try again.',
      );
      setFeedbackType('error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <StatusBar style="dark" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.header}>
          <Text style={styles.emoji}>🔔</Text>
          <Text style={styles.title}>Smart Reminder</Text>
          <Text style={styles.subtitle}>
            Set a reminder so you don't forget the things that matter.
          </Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>Create a Reminder</Text>

          <Text style={styles.label}>
            What do you want to remember?
          </Text>

          <TextInput
            style={styles.input}
            placeholder="Example: Study for my programming class..."
            placeholderTextColor="#94A3B8"
            value={message}
            onChangeText={setMessage}
            multiline
            textAlignVertical="top"
            editable={!loading}
            maxLength={200}
          />

          <Text style={styles.characterCount}>
            {message.length}/200 characters
          </Text>

          <Text style={styles.label}>
            Choose when to remind you
          </Text>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              loading && styles.disabledButton,
            ]}
            onPress={() => scheduleReminder(5)}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              Remind Me in 5 Seconds
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.secondaryButton,
              loading && styles.disabledButton,
            ]}
            onPress={() => scheduleReminder(30)}
            disabled={loading}
          >
            <Text style={styles.secondaryButtonText}>
              Remind Me in 30 Seconds
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.primaryButton,
              loading && styles.disabledButton,
            ]}
            onPress={() => scheduleReminder(25 * 60)}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              Remind Me in 25 Minutes
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.secondaryButton,
              loading && styles.disabledButton,
            ]}
            onPress={() => scheduleReminder(35 * 60)}
            disabled={loading}
          >
            <Text style={styles.secondaryButtonText}>
              Remind Me in 35 Minutes
            </Text>
          </TouchableOpacity>

          {loading && (
            <View style={styles.loadingContainer}>
              <ActivityIndicator color="#2563EB" />
              <Text style={styles.loadingText}>
                Scheduling your reminder...
              </Text>
            </View>
          )}
        </View>

        {feedback !== '' && (
          <View
            style={[
              styles.feedbackBox,
              feedbackType === 'success' && styles.successBox,
              feedbackType === 'error' && styles.errorBox,
            ]}
          >
            <Text
              style={[
                styles.feedbackText,
                feedbackType === 'success' && styles.successText,
                feedbackType === 'error' && styles.errorText,
              ]}
            >
              {feedback}
            </Text>
          </View>
        )}

        <View style={styles.infoCard}>
          <Text style={styles.infoTitle}>How It Works</Text>

          <Text style={styles.infoText}>
            1. Enter a message for your reminder.
          </Text>

          <Text style={styles.infoText}>
            2. Choose one of the four reminder times.
          </Text>

          <Text style={styles.infoText}>
            3. Allow notification permission when requested.
          </Text>

          <Text style={styles.infoText}>
            4. Your device will show the notification when it is time.
          </Text>
        </View>

        <Text style={styles.footer}>
          Smart Reminder App | Mobile Development Module 12
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    alignItems: 'center',
    marginTop: 35,
    marginBottom: 25,
  },
  emoji: {
    fontSize: 42,
    marginBottom: 10,
  },
  title: {
    fontSize: 29,
    fontWeight: 'bold',
    color: '#172554',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 21,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 16,
    elevation: 3,
    marginBottom: 18,
  },
  sectionTitle: {
    fontSize: 21,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 9,
  },
  input: {
    minHeight: 115,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    padding: 13,
    fontSize: 15,
    color: '#172554',
    backgroundColor: '#F8FAFC',
  },
  characterCount: {
    textAlign: 'right',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 6,
    marginBottom: 22,
  },
  primaryButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  secondaryButton: {
    backgroundColor: '#E0EAFE',
    padding: 16,
    borderRadius: 11,
    alignItems: 'center',
    marginTop: 12,
  },
  secondaryButtonText: {
    color: '#1D4ED8',
    fontSize: 15,
    fontWeight: 'bold',
  },
  disabledButton: {
    opacity: 0.5,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 16,
    gap: 9,
  },
  loadingText: {
    color: '#2563EB',
    fontSize: 13,
  },
  feedbackBox: {
    backgroundColor: '#E2E8F0',
    padding: 15,
    borderRadius: 11,
    marginBottom: 18,
  },
  successBox: {
    backgroundColor: '#DCFCE7',
  },
  errorBox: {
    backgroundColor: '#FEE2E2',
  },
  feedbackText: {
    color: '#334155',
    fontSize: 14,
    lineHeight: 21,
  },
  successText: {
    color: '#166534',
  },
  errorText: {
    color: '#B91C1C',
  },
  infoCard: {
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 20,
  },
  infoTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#172554',
    marginBottom: 12,
  },
  infoText: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 24,
  },
  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 5,
  },
});

