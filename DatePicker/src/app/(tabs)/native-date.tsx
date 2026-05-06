import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import DateTimePicker, {
  useDefaultStyles,
  DateType,
} from 'react-native-ui-datepicker';
import { useLanguage, Locale } from '../LanguageContext';
import dayjs from 'dayjs';
import 'dayjs/locale/en';
import 'dayjs/locale/tr';
import 'dayjs/locale/de';

const locales: Locale[] = ['en-US', 'tr-TR', 'de-DE'];

function NativeDate() {
  const [selectedDate, setSelectedDate] = useState<DateType>(new Date());
  const defaultStyles = useDefaultStyles();
  const { locale, setLocale } = useLanguage();

  const currentLocaleIndex = locales.indexOf(locale);
  const nextLocale = locales[(currentLocaleIndex + 1) % locales.length];

  useEffect(() => {
    const dayjsLocale = locale.split('-')[0];
    dayjs.locale(dayjsLocale);
  }, [locale]);

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Native Date Picker</Text>
      <DateTimePicker
        mode="single"
        date={selectedDate}
        onChange={({ date }) => setSelectedDate(date)}
        locale={locale.split('-')[0]}
        timePicker={true}
        styles={defaultStyles}
        style={styles.picker}
      />
      <Text style={styles.value}>
        Selected:{' '}
        {selectedDate
          ? new Date(selectedDate.toString()).toLocaleString(locale)
          : 'No date selected'}
      </Text>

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
  picker: {
    width: 320,
    minHeight: 350,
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

export default NativeDate;
