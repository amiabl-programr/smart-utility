import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/ScreenHeader';
import { useTheme } from '../../hooks/usetheme';
import { Note, useAppStore } from '../../store/appstore';

export default function NotesScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const { notes } = useAppStore();
  const [search, setSearch] = useState('');

  const filtered = notes.filter(
    (n) =>
      n.title.toLowerCase().includes(search.toLowerCase()) ||
      n.content.toLowerCase().includes(search.toLowerCase())
  );

  const s = styles(c);

  const renderNote = ({ item }: { item: Note }) => (
    <TouchableOpacity
      style={s.noteCard}
      onPress={() => router.push({ pathname: '/notes/edit', params: { id: item.id } })}
      activeOpacity={0.75}
    >
      <View style={s.noteIcon}>
        <Ionicons name="document-text-outline" size={20} color={c.accent} />
      </View>
      <View style={{ flex: 1 }}>
        <Text style={s.noteTitle}>{item.title || 'Untitled'}</Text>
        <Text style={s.notePreview} numberOfLines={1}>{item.content}</Text>
      </View>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader title="Notes" />
      <View style={s.searchWrap}>
        <Ionicons name="search-outline" size={18} color={c.placeholder} style={{ marginRight: 8 }} />
        <TextInput
          style={s.search}
          placeholder="Search notes..."
          placeholderTextColor={c.placeholder}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderNote}
        contentContainerStyle={{ padding: 20, gap: 10, paddingBottom: 100 }}
        ListEmptyComponent={
          <Text style={[s.notePreview, { textAlign: 'center', marginTop: 40 }]}>No notes yet</Text>
        }
      />

      <TouchableOpacity
        style={[s.fab, { backgroundColor: c.accent }]}
        onPress={() => router.push('/notes/edit')}
        activeOpacity={0.85}
      >
        <Ionicons name="pencil" size={22} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) =>
  StyleSheet.create({
    safe: { flex: 1 },
    searchWrap: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.inputBg,
      borderRadius: 14,
      marginHorizontal: 20,
      marginTop: 16,
      marginBottom: 4,
      paddingHorizontal: 14,
      paddingVertical: 10,
      borderWidth: 1,
      borderColor: c.border,
    },
    search: { flex: 1, color: c.textPrimary, fontSize: 14 },
    noteCard: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.cardBg,
      borderRadius: 16,
      padding: 16,
      gap: 14,
      borderWidth: 1,
      borderColor: c.border,
    },
    noteIcon: {
      width: 38,
      height: 38,
      borderRadius: 10,
      backgroundColor: c.surfaceElevated,
      justifyContent: 'center',
      alignItems: 'center',
    },
    noteTitle: { fontSize: 15, fontWeight: '700', color: c.textPrimary },
    notePreview: { fontSize: 12, color: c.textMuted, marginTop: 2 },
    fab: {
      position: 'absolute',
      bottom: 36,
      right: 24,
      width: 56,
      height: 56,
      borderRadius: 28,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: c.accent,
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.35,
      shadowRadius: 10,
      elevation: 6,
    },
  });