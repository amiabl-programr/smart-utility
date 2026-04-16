import { Ionicons } from '@expo/vector-icons';
import { useLocalSearchParams, useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
    Alert,
    FlatList,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from 'react-native';
import { Swipeable } from 'react-native-gesture-handler';
import { SafeAreaView } from 'react-native-safe-area-context';
import Badge from '../../components/Badge';
import ScreenHeader from '../../components/ScreenHeader';
import { useTheme } from '../../hooks/usetheme';
import { Task, TaskStatus, useAppStore } from '../../store/appstore';
import { ALL_STATUSES, priorityColor, progressOf, statusColor } from '../../utils/taskUtils';

export default function TasksScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const { filter } = useLocalSearchParams<{ filter?: string }>();
  const { tasks, deleteTask } = useAppStore();

  const [activeFilter, setActiveFilter] = useState<TaskStatus | 'All'>(
    (filter as TaskStatus) ?? 'All'
  );

  const filtered = activeFilter === 'All'
    ? tasks
    : tasks.filter((t) => t.status === activeFilter);

  const s = styles(c);

  const confirmDelete = (id: string) => {
    Alert.alert('Delete Task', 'This cannot be undone.', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Delete', style: 'destructive', onPress: () => deleteTask(id) },
    ]);
  };

  const renderRight = (id: string) => (
    <TouchableOpacity
      style={[s.deleteAction]}
      onPress={() => confirmDelete(id)}
    >
      <Ionicons name="trash-outline" size={22} color="#fff" />
    </TouchableOpacity>
  );

  const renderItem = ({ item }: { item: Task }) => {
    const pc = priorityColor(item.priority, c);
    const sc = statusColor(item.status, c);
    const prog = progressOf(item.checklist);

    return (
      <Swipeable renderRightActions={() => renderRight(item.id)}>
        <TouchableOpacity
          style={[s.card, { backgroundColor: c.cardBg, borderColor: c.border }]}
          onPress={() => router.push({ pathname: '/task/[id]', params: { id: item.id } })}
          activeOpacity={0.8}
        >
          <View style={s.cardHeader}>
            <Badge label={item.priority} bg={pc.bg} fg={pc.fg} size="sm" />
            <Badge label={item.status} bg={sc.bg} fg={sc.fg} size="sm" />
          </View>
          <Text style={[s.cardTitle, { color: c.textPrimary }]} numberOfLines={2}>
            {item.title}
          </Text>
          {item.checklist.length > 0 && (
            <View style={{ marginTop: 10 }}>
              <View style={s.progRow}>
                <Text style={[s.progLabel, { color: c.textMuted }]}>Progress</Text>
                <Text style={[s.progLabel, { color: c.textMuted }]}>{prog}%</Text>
              </View>
              <View style={[s.track, { backgroundColor: c.border }]}>
                <View style={[s.fill, { width: `${prog}%`, backgroundColor: c.accent }]} />
              </View>
            </View>
          )}
          <View style={s.cardFooter}>
            <Ionicons name="time-outline" size={13} color={c.textMuted} />
            <Text style={[s.footerText, { color: c.textMuted }]}>
              {Math.ceil((new Date(item.dueDate).getTime() - Date.now()) / 86400000)} days
            </Text>
            <Ionicons name="checkmark-circle-outline" size={13} color={c.textMuted} style={{ marginLeft: 10 }} />
            <Text style={[s.footerText, { color: c.textMuted }]}>
              {item.checklist.filter((c) => c.completed).length}/{item.checklist.length}
            </Text>
          </View>
        </TouchableOpacity>
      </Swipeable>
    );
  };

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader title="Tasks" />

      {/* Filter tabs */}
      <FlatList
        horizontal
        data={(['All', ...ALL_STATUSES] as (TaskStatus | 'All')[])}
        keyExtractor={(i) => i}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={s.tabs}
        renderItem={({ item: tab }) => {
          const active = tab === activeFilter;
          return (
            <TouchableOpacity
              style={[s.tab, active && { backgroundColor: c.accent }]}
              onPress={() => setActiveFilter(tab)}
            >
              <Text style={[s.tabText, { color: active ? '#fff' : c.textMuted }]}>{tab}</Text>
            </TouchableOpacity>
          );
        }}
      />

      <FlatList
        data={filtered}
        keyExtractor={(t) => t.id}
        renderItem={renderItem}
        contentContainerStyle={s.list}
        ListEmptyComponent={
          <Text style={[s.empty, { color: c.textMuted }]}>No tasks here yet</Text>
        }
      />

      <TouchableOpacity
        style={[s.fab, { backgroundColor: c.accent }]}
        onPress={() => router.push('/task/edit')}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={26} color="#fff" />
      </TouchableOpacity>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) => StyleSheet.create({
  safe: { flex: 1 },
  tabs: { paddingHorizontal: 16, paddingVertical: 12, gap: 8 },
  tab: {
    paddingHorizontal: 16, paddingVertical: 8,
    borderRadius: 20, backgroundColor: c.surface,
    borderWidth: 1, borderColor: c.border,
  },
  tabText: { fontSize: 13, fontWeight: '600' },
  list: { paddingHorizontal: 16, paddingTop: 4, paddingBottom: 100, gap: 12 },
  card: { borderRadius: 18, padding: 16, borderWidth: 1 },
  cardHeader: { flexDirection: 'row', gap: 8, marginBottom: 10 },
  cardTitle: { fontSize: 15, fontWeight: '700', lineHeight: 22 },
  progRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  progLabel: { fontSize: 11 },
  track: { height: 5, borderRadius: 4 },
  fill: { height: 5, borderRadius: 4 },
  cardFooter: { flexDirection: 'row', alignItems: 'center', marginTop: 12, gap: 4 },
  footerText: { fontSize: 12 },
  deleteAction: {
    backgroundColor: c.red, justifyContent: 'center',
    alignItems: 'center', width: 70, borderRadius: 18, marginLeft: 8,
  },
  empty: { textAlign: 'center', marginTop: 60, fontSize: 14 },
  fab: {
    position: 'absolute', bottom: 36, right: 24,
    width: 56, height: 56, borderRadius: 28,
    justifyContent: 'center', alignItems: 'center',
    shadowColor: '#6C8EF5', shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35, shadowRadius: 10, elevation: 6,
  },
});