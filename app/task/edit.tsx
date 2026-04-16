import React, { useState } from 'react';
import {
  View, Text, StyleSheet, TouchableOpacity,
  TextInput, ScrollView, KeyboardAvoidingView, Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { Ionicons } from '@expo/vector-icons';
import { useTheme } from '../../hooks/usetheme';
import { useAppStore, Priority, TaskStatus } from '../../store/appstore';
import { ALL_PRIORITIES, ALL_STATUSES, priorityColor, statusColor } from '../../utils/taskUtils';
import ScreenHeader from '../../components/ScreenHeader';

export default function EditTaskScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const { tasks, addTask, updateTask } = useAppStore();

  const existing = id ? tasks.find((t) => t.id === id) : null;

  const [title, setTitle]           = useState(existing?.title ?? '');
  const [description, setDesc]      = useState(existing?.description ?? '');
  const [priority, setPriority]     = useState<Priority>(existing?.priority ?? 'Medium');
  const [status, setStatus]         = useState<TaskStatus>(existing?.status ?? 'In Process');
  const [dueDate]                   = useState(existing?.dueDate ?? new Date(Date.now() + 7 * 86400000).toISOString());

  const s = styles(c);

  const handleSave = () => {
    if (!title.trim()) return;
    if (existing) {
      updateTask(existing.id, { title, description, priority, status });
    } else {
      addTask({ title, description, priority, status, dueDate, checklist: [] });
    }
    router.back();
  };

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader title={existing ? 'Edit Task' : 'New Task'} />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.scroll}>

          <Text style={s.label}>Title</Text>
          <TextInput
            style={s.input}
            placeholder="Task title..."
            placeholderTextColor={c.placeholder}
            value={title}
            onChangeText={setTitle}
          />

          <Text style={s.label}>Description</Text>
          <TextInput
            style={[s.input, { height: 100, textAlignVertical: 'top' }]}
            placeholder="What's this task about?"
            placeholderTextColor={c.placeholder}
            value={description}
            onChangeText={setDesc}
            multiline
          />

          <Text style={s.label}>Priority</Text>
          <View style={s.chipRow}>
            {ALL_PRIORITIES.map((p) => {
              const col = priorityColor(p, c);
              const active = p === priority;
              return (
                <TouchableOpacity
                  key={p}
                  style={[s.chip, { backgroundColor: active ? col.bg : c.surface, borderColor: active ? col.fg : c.border }]}
                  onPress={() => setPriority(p)}
                >
                  <Text style={[s.chipText, { color: active ? col.fg : c.textMuted }]}>{p}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <Text style={s.label}>Status</Text>
          <View style={s.chipRow}>
            {ALL_STATUSES.map((st) => {
              const col = statusColor(st, c);
              const active = st === status;
              return (
                <TouchableOpacity
                  key={st}
                  style={[s.chip, { backgroundColor: active ? col.bg : c.surface, borderColor: active ? col.fg : c.border }]}
                  onPress={() => setStatus(st)}
                >
                  <Text style={[s.chipText, { color: active ? col.fg : c.textMuted }]}>{st}</Text>
                </TouchableOpacity>
              );
            })}
          </View>

          <TouchableOpacity
            style={[s.saveBtn, { backgroundColor: !title.trim() ? c.border : c.accent }]}
            onPress={handleSave}
            disabled={!title.trim()}
          >
            <Text style={s.saveBtnText}>{existing ? 'Save Changes' : 'Create Task'}</Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) => StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 60 },
  label: { fontSize: 12, color: c.textMuted, fontWeight: '600', marginBottom: 8, marginTop: 20, textTransform: 'uppercase', letterSpacing: 0.5 },
  input: {
    backgroundColor: c.inputBg, borderRadius: 14, padding: 14,
    color: c.textPrimary, fontSize: 15, borderWidth: 1, borderColor: c.border,
  },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  chip: { paddingHorizontal: 16, paddingVertical: 9, borderRadius: 20, borderWidth: 1.5 },
  chipText: { fontSize: 13, fontWeight: '600' },
  saveBtn: { borderRadius: 16, padding: 16, alignItems: 'center', marginTop: 36 },
  saveBtnText: { color: '#fff', fontSize: 16, fontWeight: '700' },
});