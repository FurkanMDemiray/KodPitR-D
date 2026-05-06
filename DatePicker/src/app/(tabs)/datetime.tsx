import React, { useState } from 'react';
import { View, Text, StyleSheet, Platform, Pressable } from 'react-native';
import DateTimePicker from '@react-native-community/datetimepicker';
import { useLanguage, Locale } from '../LanguageContext';

const locales: Locale[] = ['en-US', 'tr-TR', 'de-DE'];

function DateTime() {
  const [date, setDate] = useState(new Date());
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showTimePicker, setShowTimePicker] = useState(false);
  const { locale, setLocale } = useLanguage();

  const currentLocaleIndex = locales.indexOf(locale);
  const nextLocale = locales[(currentLocaleIndex + 1) % locales.length];

  const handleDateChange = (_event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) {
      const newDate = new Date(selectedDate);
      newDate.setHours(date.getHours(), date.getMinutes(), date.getSeconds());
      setDate(newDate);
    }
  };

  const handleTimeChange = (_event: any, selectedDate?: Date) => {
    setShowTimePicker(false);
    if (selectedDate) {
      const newDate = new Date(selectedDate);
      newDate.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
      setDate(newDate);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>DateTime Picker</Text>

      <Pressable style={styles.button} onPress={() => setShowDatePicker(true)}>
        <Text style={styles.buttonText}>Pick Date</Text>
      </Pressable>

      <Pressable style={styles.button} onPress={() => setShowTimePicker(true)}>
        <Text style={styles.buttonText}>Pick Time</Text>
      </Pressable>

      {showDatePicker && (
        <DateTimePicker
          value={date}
          mode="date"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onValueChange={handleDateChange}
          locale={locale}
          style={styles.picker}
        />
      )}

      {showTimePicker && (
        <DateTimePicker
          value={date}
          mode="time"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onValueChange={handleTimeChange}
          locale={locale}
          style={styles.picker}
        />
      )}

      <Text style={styles.value}>Date: {date.toLocaleDateString(locale)}</Text>
      <Text style={styles.value}>Time: {date.toLocaleTimeString(locale)}</Text>

      <Pressable style={styles.langButton} onPress={() => setLocale(nextLocale)}>
        <Text style={styles.langButtonText}>Language: {locale}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#FFFFFF',
  },
  label: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 16,
    color: '#000000',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    marginVertical: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  picker: {
    width: 300,
    height: 200,
  },
  value: {
    fontSize: 16,
    marginTop: 16,
    color: '#666666',
  },
  langButton: {
    marginTop: 24,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#007AFF',
  },
  langButtonText: {
    color: '#007AFF',
    fontSize: 14,
    fontWeight: '600',
  },
});

export default DateTime;