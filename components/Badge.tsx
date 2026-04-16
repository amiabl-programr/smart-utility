import React from 'react';
import { StyleSheet, Text, View } from 'react-native';

interface Props {
  label: string;
  bg: string;
  fg: string;
  size?: 'sm' | 'md';
}

export default function Badge({ label, bg, fg, size = 'md' }: Props) {
  const pad = size === 'sm' ? { paddingHorizontal: 8, paddingVertical: 3 } : { paddingHorizontal: 12, paddingVertical: 5 };
  const fs = size === 'sm' ? 11 : 12;
  return (
    <View style={[styles.badge, pad, { backgroundColor: bg }]}>
      <Text style={[styles.text, { color: fg, fontSize: fs }]}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: { borderRadius: 20, alignSelf: 'flex-start' },
  text: { fontWeight: '700' },
});