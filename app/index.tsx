import { Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import React, { useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '../hooks/usetheme';
import { useAppStore } from '../store/appstore';

export default function HomeScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const router = useRouter();
  const [quickAddVisible, setQuickAddVisible] = useState(false);
  const { todos, notes, isDarkTheme, toggleTheme } = useAppStore();

  // const todayRemaining = todos.filter((t) => t.dueToday && !t.completed).length;
  const savedNotes = notes.length;

  const s = styles(c);

  const cards = [
    {
      icon: 'calculator-variant-outline' as const,
      iconLib: 'MaterialCommunity',
      label: 'Converter',
      sub: 'km, miles, celsius...',
      route: '/converter',
    },
    {
      icon: 'document-text-outline' as const,
      iconLib: 'Ionicons',
      label: 'Notes',
      sub: `${savedNotes} saved note${savedNotes !== 1 ? 's' : ''}`,
      route: '/notes',
    },
    {
      icon: 'checkmark-done-outline' as const,
      iconLib: 'Ionicons',
      label: 'ToDo',
      // sub: `${todayRemaining} item${todayRemaining !== 1 ? 's' : ''} remaining`,
      route: '/to-do',
    },
  ];

  const quickActions = [
    { icon: 'create-outline', label: 'New Note', route: '/notes/edit' },
    { icon: 'add-circle-outline', label: 'New Task', route: '/to-do?new=true' },
    { icon: 'calculator-outline', label: 'Open Converter', route: '/converter' },
  ];

  const getHour = () => new Date().getHours();
  const greeting =
    getHour() < 12 ? 'Good Morning' : getHour() < 17 ? 'Good Afternoon' : 'Good Evening';

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScrollView contentContainerStyle={s.scroll} showsVerticalScrollIndicator={false}>
        <View style={s.header}>
          <View>
            <Text style={s.greeting}>{greeting}</Text>
          </View>
          <TouchableOpacity onPress={toggleTheme} style={s.themeBtn}>
            <Ionicons
              name={isDarkTheme ? 'sunny-outline' : 'moon-outline'}
              size={22}
              color={c.textSecondary}
            />
          </TouchableOpacity>
        </View>

        {/* Feature Cards */}
        <View style={s.cards}>
          {cards.map((card) => (
            <TouchableOpacity
              key={card.label}
              style={s.card}
              onPress={() => router.push(card.route as any)}
              activeOpacity={0.75}
            >
              <View style={s.cardIcon}>
                {card.iconLib === 'MaterialCommunity' ? (
                  <MaterialCommunityIcons
                    name={card.icon as any}
                    size={22}
                    color={c.accent}
                  />
                ) : (
                  <Ionicons name={card.icon as any} size={22} color={c.accent} />
                )}
              </View>
              <View style={{ flex: 1 }}>
                <Text style={s.cardLabel}>{card.label}</Text>
                <Text style={s.cardSub}>{card.sub}</Text>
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

      <Modal
        transparent
        visible={quickAddVisible}
        animationType="fade"
        onRequestClose={() => setQuickAddVisible(false)}
      >
        <Pressable style={s.overlay} onPress={() => setQuickAddVisible(false)}>
          <View style={[s.quickSheet, { backgroundColor: c.background }]}>
            <Text style={[s.sectionTitle, { marginTop: 8 }]}>Quick Action</Text>
            {quickActions.map((action) => (
              <TouchableOpacity
                key={action.label}
                style={s.quickAction}
                onPress={() => {
                  setQuickAddVisible(false);
                  router.push(action.route as any);
                }}
                activeOpacity={0.7}
              >
                <Ionicons name={action.icon as any} size={22} color={c.accent} />
                <Text style={s.quickActionLabel}>{action.label}</Text>
              </TouchableOpacity>
            ))}

            <TouchableOpacity
              onPress={() => setQuickAddVisible(false)}
              style={{ alignItems: 'center', marginTop: 20, paddingBottom: 4 }}
            >
              <Text style={{ color: c.red, fontSize: 15, fontWeight: '600' }}>Cancel</Text>
            </TouchableOpacity>
          </View>
        </Pressable>
      </Modal>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) =>
  StyleSheet.create({
    safe: { flex: 1 },
    scroll: { paddingHorizontal: 20, paddingTop: 12, paddingBottom: 120 },
    header: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: 32,
    },
    themeBtn: {
      padding: 8,
      borderRadius: 12,
      backgroundColor: c.surface,
    },
    greeting: { fontSize: 22, color: c.textPrimary, fontWeight: '600' },
    name: { fontSize: 22, color: c.accent, fontWeight: '700' },
    cards: { gap: 12 },
    card: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.cardBg,
      borderRadius: 16,
      padding: 16,
      gap: 14,
      borderWidth: 1,
      borderColor: c.border,
    },
    cardIcon: {
      width: 40,
      height: 40,
      borderRadius: 10,
      backgroundColor: c.surfaceElevated,
      justifyContent: 'center',
      alignItems: 'center',
    },
    cardLabel: { fontSize: 15, fontWeight: '700', color: c.textPrimary },
    cardSub: { fontSize: 12, color: c.textMuted, marginTop: 2 },
    fab: {
      position: 'absolute',
      bottom: 36,
      right: 24,
      width: 58,
      height: 58,
      borderRadius: 29,
      justifyContent: 'center',
      alignItems: 'center',
      shadowColor: c.accent,
      shadowOffset: { width: 0, height: 6 },
      shadowOpacity: 0.35,
      shadowRadius: 12,
      elevation: 8,
    },
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.6)',
      justifyContent: 'flex-end',
    },
    quickSheet: {
      borderTopLeftRadius: 28,
      borderTopRightRadius: 28,
      padding: 24,
      paddingBottom: 36,
    },
    sectionTitle: {
      fontSize: 16,
      fontWeight: '700',
      color: c.textPrimary,
      marginBottom: 8,
    },
    quickAction: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: 14,
      paddingVertical: 14,
      borderBottomWidth: 1,
      borderBottomColor: c.border,
    },
    quickActionLabel: { fontSize: 15, color: c.textPrimary, fontWeight: '500' },
  });