import React, { useState } from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { CustomDatePicker } from '../CustomDatePicker';
import { useLanguage, Locale } from '../LanguageContext';

const locales: Locale[] = ['en-US', 'tr-TR', 'de-DE'];

function CustomPicker() {
  const [date, setDate] = useState(new Date());
  const { locale, setLocale } = useLanguage();

  const currentLocaleIndex = locales.indexOf(locale);
  const nextLocale = locales[(currentLocaleIndex + 1) % locales.length];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Custom Date Picker</Text>
      <CustomDatePicker value={date} onChange={setDate} />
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

export default CustomPicker;