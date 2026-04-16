import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert, KeyboardAvoidingView, Platform,
    ScrollView,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Badge from '../../components/Badge';
import ScreenHeader from '../../components/ScreenHeader';
import { useTheme } from '../../hooks/usetheme';
import { useAppStore } from '../../store/appstore';
import { priorityColor, statusColor } from '../../utils/taskUtils';

export default function TaskDetailScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id: string }>();
  const { tasks, toggleChecklistItem, addChecklistItem, deleteChecklistItem, deleteTask } = useAppStore();

  const task = tasks.find((t) => t.id === id);
  const [newItem, setNewItem] = useState('');
  const [addingItem, setAddingItem] = useState(false);

  if (!task) {
    return (
      <SafeAreaView style={{ flex: 1, backgroundColor: c.background, alignItems: 'center', justifyContent: 'center' }}>
        <Text style={{ color: c.textMuted }}>Task not found</Text>
      </SafeAreaView>
    );
  }

  const pc = priorityColor(task.priority, c);
  const sc = statusColor(task.status, c);

  const handleDelete = () => {
    Alert.alert('Delete Task', 'Are you sure?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => { deleteTask(task.id); router.back(); } },
    ]);
  };

  const handleAddItem = () => {
    if (!newItem.trim()) return;
    addChecklistItem(task.id, newItem.trim());
    setNewItem('');
    setAddingItem(false);
  };

  const s = styles(c);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader
        title="Task Detail"
        right={
          <View style={{ flexDirection: 'row', gap: 14 }}>
            <TouchableOpacity onPress={() => router.push({ pathname: '/task/edit', params: { id: task.id } })}>
              <Ionicons name="create-outline" size={22} color={c.textPrimary} />
            </TouchableOpacity>
            <TouchableOpacity onPress={handleDelete}>
              <Ionicons name="trash-outline" size={22} color={c.red} />
            </TouchableOpacity>
          </View>
        }
      />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={s.scroll}>

          {/* Title */}
          <Text style={s.label}>Task Title</Text>
          <Text style={s.title}>{task.title}</Text>

          {/* Badges */}
          <View style={s.badgeRow}>
            <Badge label={task.priority} bg={pc.bg} fg={pc.fg} />
            <Badge label={task.status}   bg={sc.bg} fg={sc.fg} />
          </View>

          {/* Team */}
          <Text style={s.label}>Team Members</Text>
          <View style={s.avatarRow}>
            {[0, 1, 2].map((i) => (
              <View key={i} style={[s.avatar, { backgroundColor: c.accent, marginLeft: i ? -10 : 0 }]}>
                <Text style={{ color: '#fff', fontSize: 10, fontWeight: '700' }}>U{i + 1}</Text>
              </View>
            ))}
            <Text style={[s.plusLabel, { color: c.textMuted }]}>+1</Text>
          </View>

          {/* Description */}
          {!!task.description && (
            <>
              <Text style={s.label}>Project Description</Text>
              <Text style={[s.description, { color: c.textSecondary }]}>{task.description}</Text>
            </>
          )}

          {/* Due date */}
          <Text style={s.label}>Due Date</Text>
          <View style={[s.duePill, { backgroundColor: c.surface, borderColor: c.border }]}>
            <Ionicons name="calendar-outline" size={15} color={c.accent} />
            <Text style={[s.dueText, { color: c.textPrimary }]}>
              {new Date(task.dueDate).toDateString()}
            </Text>
          </View>

          {/* File & Links placeholder */}
          <Text style={s.label}>File &amp; Links</Text>
          <View style={s.fileRow}>
            {['PDF', 'DOC'].map((type) => (
              <View key={type} style={[s.fileChip, { backgroundColor: type === 'PDF' ? '#FFE0E0' : '#E0EAFF' }]}>
                <Ionicons
                  name={type === 'PDF' ? 'document-outline' : 'document-text-outline'}
                  size={22}
                  color={type === 'PDF' ? c.red : c.accent}
                />
                <Text style={{ fontSize: 11, fontWeight: '700', color: type === 'PDF' ? c.red : c.accent }}>
                  {type}
                </Text>
              </View>
            ))}
            <TouchableOpacity style={[s.fileAdd, { borderColor: c.border }]}>
              <Ionicons name="add" size={22} color={c.textMuted} />
            </TouchableOpacity>
          </View>

          {/* Checklist */}
          <View style={s.checklistHeader}>
            <Text style={s.label}>Task</Text>
            <TouchableOpacity onPress={() => setAddingItem(true)}>
              <Text style={[s.addTaskLabel, { color: c.accent }]}>Add new task</Text>
            </TouchableOpacity>
          </View>

          {task.checklist.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={[
                s.checkItem,
                { backgroundColor: item.completed ? c.surfaceElevated : c.surface, borderColor: c.border },
              ]}
              onPress={() => toggleChecklistItem(task.id, item.id)}
              onLongPress={() => {
                Alert.alert('Delete item?', item.text, [
                  { text: 'Cancel', style: 'cancel' },
                  { text: 'Delete', style: 'destructive', onPress: () => deleteChecklistItem(task.id, item.id) },
                ]);
              }}
              activeOpacity={0.75}
            >
              <View style={[s.checkbox, item.completed && { backgroundColor: c.accent, borderColor: c.accent }]}>
                {item.completed && <Ionicons name="checkmark" size={13} color="#fff" />}
              </View>
              <Text style={[
                s.checkText,
                { color: item.completed ? c.textMuted : c.textPrimary },
                item.completed && { textDecorationLine: 'line-through' },
              ]}>
                {item.text}
              </Text>
            </TouchableOpacity>
          ))}

          {addingItem && (
            <View style={[s.checkItem, { backgroundColor: c.surface, borderColor: c.accent }]}>
              <TextInput
                style={[s.checkText, { flex: 1, color: c.textPrimary }]}
                placeholder="New checklist item..."
                placeholderTextColor={c.placeholder}
                value={newItem}
                onChangeText={setNewItem}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAddItem}
                onBlur={() => { if (!newItem.trim()) setAddingItem(false); }}
              />
              <TouchableOpacity onPress={handleAddItem}>
                <Ionicons name="checkmark-circle" size={22} color={c.accent} />
              </TouchableOpacity>
            </View>
          )}
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) => StyleSheet.create({
  safe: { flex: 1 },
  scroll: { padding: 20, paddingBottom: 60 },
  label: { fontSize: 12, color: c.textMuted, fontWeight: '600', marginTop: 20, marginBottom: 6, textTransform: 'uppercase', letterSpacing: 0.5 },
  title: { fontSize: 22, fontWeight: '800', color: c.textPrimary, lineHeight: 30 },
  badgeRow: { flexDirection: 'row', gap: 8, marginTop: 12 },
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
  avatar: { width: 32, height: 32, borderRadius: 16, justifyContent: 'center', alignItems: 'center', borderWidth: 2, borderColor: '#fff' },
  plusLabel: { marginLeft: 6, fontSize: 13, fontWeight: '600' },
  description: { fontSize: 14, lineHeight: 22 },
  duePill: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 12, borderRadius: 12, borderWidth: 1, alignSelf: 'flex-start' },
  dueText: { fontSize: 14, fontWeight: '600' },
  fileRow: { flexDirection: 'row', gap: 10 },
  fileChip: { width: 60, height: 60, borderRadius: 14, justifyContent: 'center', alignItems: 'center', gap: 2 },
  fileAdd: { width: 60, height: 60, borderRadius: 14, borderWidth: 1.5, borderStyle: 'dashed', justifyContent: 'center', alignItems: 'center' },
  checklistHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  addTaskLabel: { fontSize: 13, fontWeight: '600' },
  checkItem: { flexDirection: 'row', alignItems: 'center', gap: 14, padding: 16, borderRadius: 14, borderWidth: 1, marginBottom: 10 },
  checkbox: { width: 22, height: 22, borderRadius: 11, borderWidth: 2, borderColor: c.border, justifyContent: 'center', alignItems: 'center' },
  checkText: { fontSize: 14, fontWeight: '500', flex: 1 },
});