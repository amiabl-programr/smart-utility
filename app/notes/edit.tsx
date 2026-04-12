import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useEffect, useState } from 'react';
import {
    KeyboardAvoidingView,
    Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../../components/ScreenHeader';
import { useTheme } from '../../hooks/usetheme';
import { useAppStore } from '../../store/appstore';

export default function EditNoteScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { notes, addNote, updateNote, deleteNote } = useAppStore();

  const existing = id ? notes.find((n) => n.id === id) : null;

  const [title, setTitle] = useState(existing?.title ?? '');
  const [content, setContent] = useState(existing?.content ?? '');
  const [saved, setSaved] = useState(false);

  // Auto-save indicator
  useEffect(() => {
    if (!title && !content) return;
    setSaved(false);
    const t = setTimeout(() => {
      if (existing) {
        updateNote(existing.id, title, content);
      }
      setSaved(true);
    }, 800);
    return () => clearTimeout(t);
  }, [title, content]);

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      router.back();
      return;
    }
    if (existing) {
      updateNote(existing.id, title, content);
    } else {
      addNote(title || 'Untitled', content);
    }
    router.back();
  };

  const handleDelete = () => {
    if (existing) deleteNote(existing.id);
    router.back();
  };

  const s = styles(c);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader
        title="Edit Note"
        right={
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
            {existing && (
              <TouchableOpacity onPress={handleDelete}>
                <Ionicons name="trash-outline" size={20} color={c.red} />
              </TouchableOpacity>
            )}
            {saved && (
              <Text style={{ color: c.green, fontSize: 12, fontWeight: '600' }}>Auto-saved</Text>
            )}
          </View>
        }
      />
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView style={{ flex: 1 }} keyboardShouldPersistTaps="handled">
          <View style={s.content}>
            <TextInput
              style={s.titleInput}
              placeholder="Untitled"
              placeholderTextColor={c.placeholder}
              value={title}
              onChangeText={setTitle}
              returnKeyType="next"
            />
            <View style={s.divider} />
            <TextInput
              style={s.bodyInput}
              placeholder="Start typing..."
              placeholderTextColor={c.placeholder}
              value={content}
              onChangeText={setContent}
              multiline
              textAlignVertical="top"
            />
          </View>
        </ScrollView>

        {/* Formatting toolbar */}
        <View style={[s.toolbar, { backgroundColor: c.surface, borderTopColor: c.border }]}>
          {[
            { icon: 'text', label: 'B' },
            { icon: 'italic', label: 'I' },
          ].map((item) => (
            <TouchableOpacity key={item.label} style={s.toolBtn}>
              <Text style={[s.toolLabel, { color: c.textPrimary }]}>{item.label}</Text>
            </TouchableOpacity>
          ))}
          <TouchableOpacity style={s.toolBtn}>
            <Ionicons name="list-outline" size={20} color={c.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={s.toolBtn}>
            <Ionicons name="image-outline" size={20} color={c.textPrimary} />
          </TouchableOpacity>
          <TouchableOpacity style={s.toolBtn}>
            <Ionicons name="mic-outline" size={20} color={c.textPrimary} />
          </TouchableOpacity>
          <View style={{ flex: 1 }} />
          <TouchableOpacity
            style={[s.saveBtn, { backgroundColor: c.accent }]}
            onPress={handleSave}
          >
            <Text style={{ color: '#fff', fontWeight: '700', fontSize: 13 }}>Save</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) =>
  StyleSheet.create({
    safe: { flex: 1 },
    content: { padding: 20, flex: 1 },
    titleInput: {
      color: c.textPrimary,
      fontSize: 22,
      fontWeight: '700',
      marginBottom: 12,
      padding: 0,
    },
    divider: { height: 1, backgroundColor: c.border, marginBottom: 16 },
    bodyInput: {
      color: c.textPrimary,
      fontSize: 15,
      lineHeight: 24,
      minHeight: 300,
      padding: 0,
    },
    toolbar: {
      flexDirection: 'row',
      alignItems: 'center',
      paddingHorizontal: 16,
      paddingVertical: 10,
      borderTopWidth: 1,
      gap: 8,
    },
    toolBtn: {
      width: 36,
      height: 36,
      borderRadius: 8,
      justifyContent: 'center',
      alignItems: 'center',
      backgroundColor: 'transparent',
    },
    toolLabel: { fontSize: 15, fontWeight: '700' },
    saveBtn: {
      paddingHorizontal: 16,
      paddingVertical: 8,
      borderRadius: 10,
    },
  });