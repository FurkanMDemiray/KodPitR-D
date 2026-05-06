import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import DateTimePickerModal from 'react-native-modal-datetime-picker';
import { useLanguage, Locale } from '../LanguageContext';

const locales: Locale[] = ['en-US', 'tr-TR', 'de-DE'];

function ModalDate() {
  const [date, setDate] = useState(new Date());
  const [isDatePickerVisible, setDatePickerVisible] = useState(false);
  const [isTimePickerVisible, setTimePickerVisible] = useState(false);
  const [isDateTimePickerVisible, setDateTimePickerVisible] = useState(false);
  const { locale, setLocale } = useLanguage();

  const currentLocaleIndex = locales.indexOf(locale);
  const nextLocale = locales[(currentLocaleIndex + 1) % locales.length];

  const handleDateConfirm = (selectedDate: Date) => {
    const newDate = new Date(selectedDate);
    newDate.setHours(date.getHours(), date.getMinutes(), date.getSeconds());
    setDate(newDate);
    setDatePickerVisible(false);
  };

  const handleTimeConfirm = (selectedDate: Date) => {
    const newDate = new Date(selectedDate);
    newDate.setFullYear(date.getFullYear(), date.getMonth(), date.getDate());
    setDate(newDate);
    setTimePickerVisible(false);
  };

  const handleDateTimeConfirm = (selectedDate: Date) => {
    setDate(selectedDate);
    setDateTimePickerVisible(false);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Modal Date Picker</Text>

      <Pressable
        style={styles.button}
        onPress={() => setDatePickerVisible(true)}
      >
        <Text style={styles.buttonText}>Pick Date</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => setTimePickerVisible(true)}
      >
        <Text style={styles.buttonText}>Pick Time</Text>
      </Pressable>

      <Pressable
        style={styles.button}
        onPress={() => setDateTimePickerVisible(true)}
      >
        <Text style={styles.buttonText}>Pick Date & Time</Text>
      </Pressable>

      <DateTimePickerModal
        isVisible={isDatePickerVisible}
        mode="date"
        display="spinner"
        date={date}
        locale={locale}
        onConfirm={handleDateConfirm}
        onCancel={() => setDatePickerVisible(false)}
      />

      <DateTimePickerModal
        isVisible={isTimePickerVisible}
        mode="time"
        display="spinner"
        date={date}
        locale={locale}
        onConfirm={handleTimeConfirm}
        onCancel={() => setTimePickerVisible(false)}
      />

      <DateTimePickerModal
        isVisible={isDateTimePickerVisible}
        mode="datetime"
        display="spinner"
        date={date}
        locale={locale}
        onConfirm={handleDateTimeConfirm}
        onCancel={() => setDateTimePickerVisible(false)}
      />

      <Text style={styles.value}>Date: {date.toLocaleDateString(locale)}</Text>
      <Text style={styles.value}>Time: {date.toLocaleTimeString(locale)}</Text>

      <Pressable
        style={styles.langButton}
        onPress={() => setLocale(nextLocale)}
      >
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
    minWidth: 200,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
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

export default ModalDate;
