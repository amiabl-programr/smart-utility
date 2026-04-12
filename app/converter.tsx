import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import { useTheme } from '../hooks/usetheme';
import { useAppStore } from '../store/appstore';

// ─── Conversion config ────────────────────────────────────────────────────────

type Category = {
  label: string;
  units: string[];
  convert: (value: number, from: string, to: string) => number;
};

const categories: Category[] = [
  {
    label: 'Length',
    units: ['meters', 'feet', 'km', 'miles', 'inches', 'cm'],
    convert: (v, from, to) => {
      const toMeters: Record<string, number> = {
        meters: 1, feet: 0.3048, km: 1000, miles: 1609.344, inches: 0.0254, cm: 0.01,
      };
      return (v * toMeters[from]) / toMeters[to];
    },
  },
  {
    label: 'Temperature',
    units: ['Celsius', 'Fahrenheit', 'Kelvin'],
    convert: (v, from, to) => {
      let celsius = v;
      if (from === 'Fahrenheit') celsius = (v - 32) * (5 / 9);
      else if (from === 'Kelvin') celsius = v - 273.15;
      if (to === 'Fahrenheit') return celsius * (9 / 5) + 32;
      if (to === 'Kelvin') return celsius + 273.15;
      return celsius;
    },
  },
  {
    label: 'Weight',
    units: ['kg', 'lbs', 'grams', 'ounces'],
    convert: (v, from, to) => {
      const toKg: Record<string, number> = { kg: 1, lbs: 0.453592, grams: 0.001, ounces: 0.0283495 };
      return (v * toKg[from]) / toKg[to];
    },
  },
  {
    label: 'Speed',
    units: ['km/h', 'mph', 'm/s'],
    convert: (v, from, to) => {
      const toMs: Record<string, number> = { 'km/h': 1 / 3.6, mph: 0.44704, 'm/s': 1 };
      return (v * toMs[from]) / toMs[to];
    },
  },
];

function round(n: number, decimals = 4) {
  return Math.round(n * 10 ** decimals) / 10 ** decimals;
}

export default function ConverterScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const { conversionHistory, addConversionRecord } = useAppStore();

  const [catIndex, setCatIndex] = useState(0);
  const cat = categories[catIndex];

  const [fromUnit, setFromUnit] = useState(cat.units[0]);
  const [toUnit, setToUnit] = useState(cat.units[1]);
  const [inputVal, setInputVal] = useState('100');

  const [showFromPicker, setShowFromPicker] = useState(false);
  const [showToPicker, setShowToPicker] = useState(false);

  const parsedInput = parseFloat(inputVal) || 0;
  const result = round(cat.convert(parsedInput, fromUnit, toUnit));

  const swap = () => {
    const prev = fromUnit;
    setFromUnit(toUnit);
    setToUnit(prev);
    setInputVal(String(result));
  };

  const handleCatChange = (idx: number) => {
    setCatIndex(idx);
    const newCat = categories[idx];
    setFromUnit(newCat.units[0]);
    setToUnit(newCat.units[1]);
    setInputVal('1');
  };

  const handleConvert = () => {
    const label = `${parsedInput} ${fromUnit} → ${result} ${toUnit}`;
    addConversionRecord(label);
  };

  const s = styles(c);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader title="Converter" />
      <ScrollView contentContainerStyle={s.scroll} keyboardShouldPersistTaps="handled">

        {/* Category selector */}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            {categories.map((cat, i) => (
              <TouchableOpacity
                key={cat.label}
                style={[
                  s.chip,
                  catIndex === i && { backgroundColor: c.accent },
                ]}
                onPress={() => handleCatChange(i)}
              >
                <Text
                  style={[
                    s.chipText,
                    { color: catIndex === i ? '#fff' : c.textSecondary },
                  ]}
                >
                  {cat.label}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </ScrollView>

        {/* From input */}
        <View style={s.card}>
          <TextInput
            style={s.valueInput}
            value={inputVal}
            onChangeText={setInputVal}
            keyboardType="numeric"
            onEndEditing={handleConvert}
          />
          <TouchableOpacity onPress={() => { setShowFromPicker(!showFromPicker); setShowToPicker(false); }}>
            <Text style={s.unitLabel}>{fromUnit}</Text>
          </TouchableOpacity>
        </View>

        {showFromPicker && (
          <View style={[s.picker, { backgroundColor: c.surface }]}>
            {cat.units.map((u) => (
              <TouchableOpacity key={u} style={s.pickerItem} onPress={() => { setFromUnit(u); setShowFromPicker(false); }}>
                <Text style={[s.pickerText, u === fromUnit && { color: c.accent, fontWeight: '700' }]}>{u}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Swap button */}
        <View style={{ alignItems: 'center', marginVertical: 8 }}>
          <TouchableOpacity style={[s.swapBtn, { backgroundColor: c.accent }]} onPress={swap}>
            <Ionicons name="swap-vertical" size={20} color="#fff" />
          </TouchableOpacity>
        </View>

        {/* To output */}
        <View style={[s.card, { backgroundColor: c.cardBg }]}>
          <Text style={[s.valueInput, { color: c.textPrimary }]}>{result}</Text>
          <TouchableOpacity onPress={() => { setShowToPicker(!showToPicker); setShowFromPicker(false); }}>
            <Text style={s.unitLabel}>{toUnit}</Text>
          </TouchableOpacity>
        </View>

        {showToPicker && (
          <View style={[s.picker, { backgroundColor: c.surface }]}>
            {cat.units.map((u) => (
              <TouchableOpacity key={u} style={s.pickerItem} onPress={() => { setToUnit(u); setShowToPicker(false); }}>
                <Text style={[s.pickerText, u === toUnit && { color: c.accent, fontWeight: '700' }]}>{u}</Text>
              </TouchableOpacity>
            ))}
          </View>
        )}

        {/* Recent */}
        {conversionHistory.length > 0 && (
          <View style={{ marginTop: 28 }}>
            <Text style={s.recentTitle}>Recent</Text>
            {conversionHistory.slice(0, 5).map((rec) => (
              <Text key={rec.id} style={s.recentItem}>{rec.label}</Text>
            ))}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) =>
  StyleSheet.create({
    safe: { flex: 1 },
    scroll: { padding: 20, paddingBottom: 60 },
    chip: {
      paddingHorizontal: 18,
      paddingVertical: 9,
      borderRadius: 20,
      backgroundColor: c.surface,
      borderWidth: 1,
      borderColor: c.border,
    },
    chipText: { fontSize: 13, fontWeight: '600' },
    card: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      backgroundColor: c.surface,
      borderRadius: 16,
      padding: 18,
      borderWidth: 1,
      borderColor: c.border,
    },
    valueInput: {
      fontSize: 28,
      fontWeight: '700',
      color: c.textPrimary,
      flex: 1,
    },
    unitLabel: {
      fontSize: 14,
      fontWeight: '600',
      color: c.accent,
      backgroundColor: c.surfaceElevated,
      paddingHorizontal: 12,
      paddingVertical: 6,
      borderRadius: 10,
      overflow: 'hidden',
    },
    swapBtn: {
      width: 44,
      height: 44,
      borderRadius: 22,
      justifyContent: 'center',
      alignItems: 'center',
    },
    picker: {
      borderRadius: 14,
      marginTop: 6,
      overflow: 'hidden',
      borderWidth: 1,
      borderColor: c.border,
    },
    pickerItem: {
      padding: 14,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    pickerText: { fontSize: 14, color: c.textPrimary },
    recentTitle: { fontSize: 15, fontWeight: '700', color: c.textPrimary, marginBottom: 10 },
    recentItem: {
      fontSize: 14,
      color: c.textSecondary,
      marginBottom: 6,
    },
  });