import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { useTheme } from '../hooks/usetheme';

interface Props {
  title: string;
  right?: React.ReactNode;
}

export default function ScreenHeader({ title, right }: Props) {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();

  return (
    <View style={[styles.header, { borderBottomColor: c.border }]}>
      <TouchableOpacity onPress={() => router.back()} style={styles.back}>
        <Ionicons name="arrow-back" size={22} color={c.textPrimary} />
      </TouchableOpacity>
      <Text style={[styles.title, { color: c.textPrimary }]}>{title}</Text>
      <View style={styles.right}>{right ?? <View style={{ width: 36 }} />}</View>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderBottomWidth: 1,
  },
  back: { padding: 4, marginRight: 8 },
  title: { flex: 1, fontSize: 18, fontWeight: '700' },
  right: { minWidth: 36, alignItems: 'flex-end' },
});