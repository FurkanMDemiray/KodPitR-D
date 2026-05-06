import React, { useCallback, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  NativeSyntheticEvent,
  NativeScrollEvent,
  Pressable,
} from 'react-native';
import { useLanguage } from './LanguageContext';
import Popover from 'react-native-popover-view';

const MONTHS = {
  en: [
    'Jan',
    'Feb',
    'Mar',
    'Apr',
    'May',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Oct',
    'Nov',
    'Dec',
  ],
  tr: [
    'Oca',
    'Şub',
    'Mar',
    'Nis',
    'May',
    'Haz',
    'Tem',
    'Ağu',
    'Eyl',
    'Eki',
    'Kas',
    'Ara',
  ],
  de: [
    'Jan',
    'Feb',
    'Mär',
    'Apr',
    'Mai',
    'Jun',
    'Jul',
    'Aug',
    'Sep',
    'Okt',
    'Nov',
    'Dez',
  ],
};

const FULL_MONTHS = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  tr: [
    'Ocak',
    'Şubat',
    'Mart',
    'Nisan',
    'Mayıs',
    'Haziran',
    'Temmuz',
    'Ağustos',
    'Eylül',
    'Ekim',
    'Kasım',
    'Aralık',
  ],
  de: [
    'Januar',
    'Februar',
    'März',
    'April',
    'Mai',
    'Juni',
    'Juli',
    'August',
    'September',
    'Oktober',
    'November',
    'Dezember',
  ],
};

const DAYS_EN = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAYS_TR = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
const DAYS_DE = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];

const ITEM_HEIGHT = 44;
const BASE_YEAR = new Date().getFullYear();
const YEAR_MIN = BASE_YEAR - 20;
const YEAR_MAX = BASE_YEAR + 29;

interface SpinnerProps {
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
  format?: (value: number) => string;
  label?: string;
  width?: number;
}

function Spinner({
  value,
  min,
  max,
  onChange,
  format,
  label,
  width = 80,
}: SpinnerProps) {
  const flatListRef = useRef<FlatList>(null);
  const hasMounted = useRef(false); // ADD THIS
  const items = Array.from({ length: max - min + 1 }, (_, i) => min + i);
  const initialIndex = value - min;

  useEffect(() => {
    if (hasMounted.current) return; // GUARD: only run once
    hasMounted.current = true;

    if (flatListRef.current && initialIndex >= 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToIndex({
          index: initialIndex,
          animated: false,
        });
      }, 100);
    }
  }, [initialIndex]);

  const handleScroll = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      const offsetY = event.nativeEvent.contentOffset.y;
      const index = Math.round(offsetY / ITEM_HEIGHT);
      const newValue = min + index; // pure offset math, no reference to `value`
      if (newValue >= min && newValue <= max) {
        onChange(newValue);
      }
    },
    [min, max, onChange], // REMOVE `value` from deps entirely
  );

  const renderItem = useCallback(
    ({ item }: { item: number }) => {
      const isSelected = item === value;
      return (
        <View style={[styles.spinnerItem, { height: ITEM_HEIGHT }]}>
          <Text
            style={[
              styles.spinnerItemText,
              isSelected && styles.spinnerItemTextSelected,
            ]}
          >
            {format ? format(item) : item.toString().padStart(2, '0')}
          </Text>
        </View>
      );
    },
    [value, format],
  );

  const keyExtractor = useCallback((item: number) => item.toString(), []);

  return (
    <View style={[styles.spinnerContainer, { width }]}>
      {label && <Text style={styles.spinnerLabel}>{label}</Text>}
      <View style={[styles.spinner, { width }]}>
        <FlatList
          ref={flatListRef}
          data={items}
          renderItem={renderItem}
          keyExtractor={keyExtractor}
          showsVerticalScrollIndicator={false}
          snapToInterval={ITEM_HEIGHT}
          decelerationRate="fast"
          contentContainerStyle={{ paddingVertical: ITEM_HEIGHT }}
          onMomentumScrollEnd={handleScroll}
          getItemLayout={(_, index) => ({
            length: ITEM_HEIGHT,
            offset: ITEM_HEIGHT * index,
            index,
          })}
          // REMOVE initialScrollIndex from here
        />
      </View>
    </View>
  );
}

interface CustomDatePickerProps {
  value: Date;
  onChange: (date: Date) => void;
}

export function CustomDatePicker({ value, onChange }: CustomDatePickerProps) {
  const { locale } = useLanguage();
  const lang = locale.split('-')[0] as 'en' | 'tr' | 'de';
  const months = MONTHS[lang];
  const fullMonths = FULL_MONTHS[lang];
  const days = lang === 'tr' ? DAYS_TR : lang === 'de' ? DAYS_DE : DAYS_EN;

  const currentYear = value.getFullYear();
  const currentMonth = value.getMonth();
  const currentDay = value.getDate();
  const currentHour = value.getHours();
  const currentMinute = value.getMinutes();

  const getDaysInMonth = (year: number, month: number) =>
    new Date(year, month + 1, 0).getDate();

  const handleYearChange = useCallback(
    (year: number) => {
      const newDate = new Date(value);
      newDate.setFullYear(year);
      // const maxDay = getDaysInMonth(year, currentMonth);
      // if (currentDay > maxDay) newDate.setDate(maxDay);
      onChange(newDate);
    },
    [value, currentMonth, currentDay, onChange],
  );

  const handleMonthChange = useCallback(
    (month: number) => {
      const newDate = new Date(value);
      newDate.setMonth(month);
      const maxDay = getDaysInMonth(currentYear, month);
      if (currentDay > maxDay) newDate.setDate(maxDay);
      onChange(newDate);
    },
    [value, currentYear, currentDay, onChange],
  );

  const handleDayChange = useCallback(
    (day: number) => {
      const newDate = new Date(value);
      newDate.setDate(day);
      onChange(newDate);
    },
    [value, onChange],
  );

  const handleHourChange = useCallback(
    (hour: number) => {
      const newDate = new Date(value);
      newDate.setHours(hour);
      onChange(newDate);
    },
    [value, onChange],
  );

  const handleMinuteChange = useCallback(
    (minute: number) => {
      const newDate = new Date(value);
      newDate.setMinutes(minute);
      onChange(newDate);
    },
    [value, onChange],
  );

  const years = Array.from({ length: 50 }, (_, i) => currentYear - 20 + i);
  const daysInMonth = getDaysInMonth(currentYear, currentMonth);

  return (
    <View style={styles.container}>
      <View
        style={{
          alignContent: 'center',
          gap: 10,
          margin: 16,
          borderWidth: 1,
          borderRadius: 10,
          padding: 10,
        }}
      >
        <Popover
          from={
            <Pressable>
              <Text style={{ fontSize: 20 }}>
                {lang === 'tr' ? 'Tarih' : lang === 'de' ? 'Datum' : 'Date'}{' '}
              </Text>
            </Pressable>
          }
        >
          <View style={styles.pickerRow}>
            <Spinner
              value={currentYear}
              min={YEAR_MIN}
              max={YEAR_MAX}
              onChange={handleYearChange}
              label={lang === 'tr' ? 'Yıl' : lang === 'de' ? 'Jahr' : 'Year'}
              width={80}
            />
            <Spinner
              value={currentMonth}
              min={0}
              max={11}
              onChange={handleMonthChange}
              format={i => months[i]}
              label={lang === 'tr' ? 'Ay' : lang === 'de' ? 'Monat' : 'Month'}
              width={65}
            />
            <Spinner
              value={currentDay}
              min={1}
              max={daysInMonth}
              onChange={handleDayChange}
              label={lang === 'tr' ? 'Gün' : lang === 'de' ? 'Tag' : 'Day'}
              width={50}
            />
          </View>
        </Popover>

        <Popover
          from={
            <Pressable>
              <Text style={{ fontSize: 20 }}>
                {lang === 'tr' ? 'Saat' : lang === 'de' ? 'Stunde' : 'Hour'}{' '}
              </Text>
            </Pressable>
          }
        >
          <View style={styles.pickerRow}>
            <Spinner
              value={currentHour}
              min={0}
              max={23}
              onChange={handleHourChange}
              label={lang === 'tr' ? 'Saat' : lang === 'de' ? 'Stunde' : 'Hour'}
              width={55}
            />
            <Spinner
              value={currentMinute}
              min={0}
              max={59}
              onChange={handleMinuteChange}
              label={
                lang === 'tr' ? 'Dakika' : lang === 'de' ? 'Minute' : 'Minute'
              }
              width={55}
            />
          </View>
        </Popover>
      </View>

      <Text style={styles.selectedText}>
        {days[value.getDay()]}, {fullMonths[currentMonth]} {currentDay},{' '}
        {currentYear} {currentHour.toString().padStart(2, '0')}:
        {currentMinute.toString().padStart(2, '0')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    padding: 16,
  },
  pickerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 16,
    padding: 8,
  },
  spinnerContainer: {
    alignItems: 'center',
    marginHorizontal: 4,
  },
  spinnerLabel: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666666',
    marginBottom: 4,
  },
  spinner: {
    height: 132,
    backgroundColor: '#F2F2F7',
    borderRadius: 10,
    overflow: 'hidden',
  },
  spinnerItem: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  spinnerItemText: {
    fontSize: 18,
    color: '#000000',
  },
  spinnerItemTextSelected: {
    color: '#007AFF',
    fontWeight: '600',
  },
  selectedText: {
    fontSize: 14,
    marginTop: 8,
    color: '#333333',
  },
});

export default CustomDatePicker;
