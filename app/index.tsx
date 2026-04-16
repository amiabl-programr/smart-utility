import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal, Pressable, ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/usetheme';
import type { TaskStatus } from '../store/appstore';
import { useAppStore } from '../store/appstore';
import { ALL_STATUSES, progressOf, statusCardColor } from '../utils/taskUtils';

const STATUS_ICONS: Record<TaskStatus, string> = {
  'In Process': 'document-text-outline',
  'Reviewing':  'people-outline',
  'On Hold':    'apps-outline',
  'Complete':   'checkmark-circle-outline',
};

export default function HomeScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const [quickAddVisible, setQuickAddVisible] = useState(false);
  const { tasks, notes, isDarkTheme, toggleTheme } = useAppStore();

  const getHour = () => new Date().getHours();
  const greeting = getHour() < 12 ? 'Good Morning' : getHour() < 17 ? 'Good Afternoon' : 'Good Evening';

  // Featured task card (first In Process task)
  const featured = tasks.find((t) => t.status === 'In Process');
  const featuredProgress = featured ? progressOf(featured.checklist) : 0;

  // Status overview counts
  const statusGroups = ALL_STATUSES.map((status) => ({
    status,
    items: tasks.filter((t) => t.status === status),
  }));

  const quickActions = [
    { icon: 'add-circle-outline', label: 'New Task', route: '/tasks/edit' },
    { icon: 'create-outline',     label: 'New Note', route: '/notes/edit' },
    { icon: 'calculator-outline', label: 'Open Converter', route: '/converter' },
  ];

  const navCards = [
    { icon: 'calculator-variant-outline', iconLib: 'MC', label: 'Converter', sub: 'km, miles, celsius...', route: '/converter' },
    { icon: 'document-text-outline',      iconLib: 'IO', label: 'Notes',     sub: `${notes.length} saved notes`,         route: '/notes' },
    { icon: 'checkmark-done-outline',     iconLib: 'IO', label: 'Tasks',     sub: `${tasks.filter(t => t.status !== 'Complete').length} active tasks`, route: '/tasks' },
  ];

  const s = styles(c);

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={s.header}>
          <View style={s.avatar}>
            <Text style={{ color: c.accent, fontWeight: '800', fontSize: 16 }}>
              Hi
            </Text>
          </View>
          <View style={{ flex: 1, marginLeft: 12 }}>
            <Text style={[s.name, { color: c.textPrimary }]}>Hi</Text>
            <Text style={[s.sub, { color: c.textMuted }]}>Welcome back</Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={[s.iconBtn, { backgroundColor: c.surface }]}>
            <Ionicons name={isDarkTheme ? 'sunny-outline' : 'moon-outline'} size={20} color={c.textSecondary} />
          </TouchableOpacity>
        </View>

        {/* Featured Task Card */}
        {featured && (
          <>
            <View style={s.sectionRow}>
              <Text style={[s.sectionTitle, { color: c.textPrimary }]}>Task Category</Text>
              <TouchableOpacity onPress={() => router.push('/task')}>
                <Text style={[s.viewMore, { color: c.textMuted }]}>View More</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[s.featuredCard, { backgroundColor: c.pinkBg }]}
              onPress={() => router.push({ pathname: '/task/[id]', params: { id: featured.id } })}
              activeOpacity={0.85}
            >
              <View style={s.featuredHeader}>
                <View style={[s.priorityBadge, { backgroundColor: c.pinkFg + '30' }]}>
                  <Text style={[s.priorityText, { color: c.pinkFg }]}>{featured.priority}</Text>
                </View>
                <Ionicons name="bookmark-outline" size={20} color={c.pinkFg} />
              </View>
              <Text style={[s.featuredTitle, { color: c.pinkFg }]} numberOfLines={2}>
                {featured.title}
              </Text>
              <View style={s.progressRow}>
                <Text style={[s.progressLabel, { color: c.pinkFg }]}>Progress</Text>
                <Text style={[s.progressPct, { color: c.pinkFg }]}>{featuredProgress}%</Text>
              </View>
              <View style={[s.progressTrack, { backgroundColor: c.pinkFg + '30' }]}>
                <View style={[s.progressFill, { width: `${featuredProgress}%`, backgroundColor: c.pinkFg }]} />
              </View>
              <View style={s.featuredFooter}>
                <View style={s.avatarRow}>
                  {[0, 1, 2].map((i) => (
                    <View key={i} style={[s.miniAvatar, { backgroundColor: c.accent, marginLeft: i ? -8 : 0 }]}>
                      <Text style={{ color: '#fff', fontSize: 8, fontWeight: '700' }}>U{i + 1}</Text>
                    </View>
                  ))}
                </View>
                <View style={s.metaRow}>
                  <Ionicons name="chatbubble-outline" size={13} color={c.pinkFg} />
                  <Text style={[s.metaText, { color: c.pinkFg }]}>
                    {featured.checklist.length}
                  </Text>
                  <Ionicons name="time-outline" size={13} color={c.pinkFg} style={{ marginLeft: 8 }} />
                  <Text style={[s.metaText, { color: c.pinkFg }]}>
                    {Math.ceil((new Date(featured.dueDate).getTime() - Date.now()) / 86400000)} days
                  </Text>
                </View>
              </View>
            </TouchableOpacity>
          </>
        )}

        {/* Task Overview Grid */}
        <View style={s.sectionRow}>
          <Text style={[s.sectionTitle, { color: c.textPrimary }]}>Task Overview</Text>
          <TouchableOpacity onPress={() => router.push('/task')}>
            <Text style={[s.viewMore, { color: c.textMuted }]}>View More</Text>
          </TouchableOpacity>
        </View>

        <View style={s.grid}>
          {statusGroups.map(({ status, items }) => {
            const col = statusCardColor(status, c);
            const latest = items[0];
            return (
              <TouchableOpacity
                key={status}
                style={[s.gridCard, { backgroundColor: col.bg }]}
                onPress={() => router.push({ pathname: '/task', params: { filter: status } })}
                activeOpacity={0.8}
              >
                <View style={[s.gridIcon, { backgroundColor: col.fg + '20' }]}>
                  <Ionicons name={STATUS_ICONS[status] as any} size={20} color={col.fg} />
                </View>
                <Text style={[s.gridLabel, { color: col.fg }]}>{status}</Text>
                <View style={s.gridAvatarRow}>
                  {[0, 1].map((i) => (
                    <View key={i} style={[s.miniAvatar, { backgroundColor: col.fg, marginLeft: i ? -6 : 0 }]}>
                      <Text style={{ color: '#fff', fontSize: 7, fontWeight: '700' }}>U{i + 1}</Text>
                    </View>
                  ))}
                </View>
                <Text style={[s.gridSub, { color: col.fg }]}>
                  {items.length} task{items.length !== 1 ? 's' : ''}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* Nav Cards */}
        <View style={s.sectionRow}>
          <Text style={[s.sectionTitle, { color: c.textPrimary }]}>Quick Access</Text>
        </View>
        <View style={{ gap: 10 }}>
          {navCards.map((card) => (
            <TouchableOpacity
              key={card.label}
              style={[s.navCard, { backgroundColor: c.cardBg, borderColor: c.border }]}
              onPress={() => router.push(card.route as any)}
              activeOpacity={0.75}
            >
              <View style={[s.navIcon, { backgroundColor: c.surfaceElevated }]}>
                {card.iconLib === 'MC'
                  ? <MaterialCommunityIcons name={card.icon as any} size={20} color={c.accent} />
                  : <Ionicons name={card.icon as any} size={20} color={c.accent} />}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={[s.navLabel, { color: c.textPrimary }]}>{card.label}</Text>
                <Text style={[s.navSub, { color: c.textMuted }]}>{card.sub}</Text>
              </View>
              <Ionicons name="chevron-forward" size={16} color={c.textMuted} />
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity
        style={[s.fab, { backgroundColor: c.accent }]}
        onPress={() => setQuickAddVisible(true)}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={28} color="#fff" />
      </TouchableOpacity>

      {/* Quick Add Modal */}
      <Modal transparent visible={quickAddVisible} animationType="fade" onRequestClose={() => setQuickAddVisible(false)}>
        <Pressable style={s.overlay} onPress={() => setQuickAddVisible(false)}>
          <View style={[s.sheet, { backgroundColor: c.background }]}>
            <Text style={[s.greeting, { color: c.textPrimary }]}>{greeting},</Text>
            <Text style={[s.name, { color: c.accent, fontSize: 22, marginBottom: 16 }]}>Hiiii</Text>
            <Text style={[s.sectionTitle, { color: c.textPrimary, marginBottom: 8 }]}>Quick Action</Text>
            {quickActions.map((a) => (
              <TouchableOpacity
                key={a.label}
                style={[s.quickItem, { borderBottomColor: c.border }]}
                onPress={() => { setQuickAddVisible(false); router.push(a.route as any); }}
              >
                <Ionicons name={a.icon as any} size={22} color={c.accent} />
                <Text style={[s.quickLabel, { color: c.textPrimary }]}>{a.label}</Text>
              </TouchableOpacity>
            ))}
            <TouchableOpacity onPress={() => setQuickAddVisible(false)} style={{ alignItems: 'center', marginTop: 20 }}>
              <Text style={{ color: c.red, fontSize: 15, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) => StyleSheet.create({
  safe: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120 },
  header: { flexDirection: 'row', alignItems: 'center', marginBottom: 28 },
  avatar: {
    width: 46, height: 46, borderRadius: 23,
    backgroundColor: c.surfaceElevated,
    justifyContent: 'center', alignItems: 'center',
    borderWidth: 2, borderColor: c.accent,
  },
  name: { fontSize: 16, fontWeight: '700', color: c.textPrimary },
  sub: { fontSize: 12, color: c.textMuted, marginTop: 1 },
  iconBtn: { padding: 9, borderRadius: 12 },
  sectionRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 },
  sectionTitle: { fontSize: 16, fontWeight: '700' },
  viewMore: { fontSize: 13 },
  // Featured card
  featuredCard: { borderRadius: 20, padding: 18, marginBottom: 24 },
  featuredHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 },
  priorityBadge: { borderRadius: 20, paddingHorizontal: 12, paddingVertical: 4 },
  priorityText: { fontSize: 12, fontWeight: '700' },
  featuredTitle: { fontSize: 16, fontWeight: '700', marginBottom: 14 },
  progressRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 6 },
  progressLabel: { fontSize: 12 },
  progressPct: { fontSize: 12, fontWeight: '700' },
  progressTrack: { height: 6, borderRadius: 4, marginBottom: 14 },
  progressFill: { height: 6, borderRadius: 4 },
  featuredFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  avatarRow: { flexDirection: 'row', alignItems: 'center' },
  miniAvatar: { width: 24, height: 24, borderRadius: 12, justifyContent: 'center', alignItems: 'center', borderWidth: 1.5, borderColor: '#fff' },
  metaRow: { flexDirection: 'row', alignItems: 'center' },
  metaText: { fontSize: 12, marginLeft: 3 },
  // Grid
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12, marginBottom: 28 },
  gridCard: { width: '47%', borderRadius: 18, padding: 16 },
  gridIcon: { width: 38, height: 38, borderRadius: 12, justifyContent: 'center', alignItems: 'center', marginBottom: 10 },
  gridLabel: { fontSize: 15, fontWeight: '700', marginBottom: 6 },
  gridAvatarRow: { flexDirection: 'row', marginBottom: 6 },
  gridSub: { fontSize: 12 },
  // Nav cards
  navCard: { flexDirection: 'row', alignItems: 'center', borderRadius: 16, padding: 16, gap: 14, borderWidth: 1 },
  navIcon: { width: 40, height: 40, borderRadius: 10, justifyContent: 'center', alignItems: 'center' },
  navLabel: { fontSize: 15, fontWeight: '700' },
  navSub: { fontSize: 12, marginTop: 2 },
  // FAB
  fab: { position: 'absolute', bottom: 36, right: 24, width: 58, height: 58, borderRadius: 29, justifyContent: 'center', alignItems: 'center', shadowColor: '#6C8EF5', shadowOffset: { width: 0, height: 6 }, shadowOpacity: 0.35, shadowRadius: 12, elevation: 8 },
  // Modal
  overlay: { flex: 1, backgroundColor: 'rgba(0,0,0,0.6)', justifyContent: 'flex-end' },
  sheet: { borderTopLeftRadius: 28, borderTopRightRadius: 28, padding: 24, paddingBottom: 36 },
  greeting: { fontSize: 22, fontWeight: '600' },
  quickItem: { flexDirection: 'row', alignItems: 'center', gap: 14, paddingVertical: 14, borderBottomWidth: 1 },
  quickLabel: { fontSize: 15, fontWeight: '500' },
});