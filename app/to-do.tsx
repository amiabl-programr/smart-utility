import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import {
    FlatList,
    KeyboardAvoidingView,
    Modal,
    Platform,
    Pressable,
    StyleSheet,
    Switch,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ScreenHeader from '../components/ScreenHeader';
import { useTheme } from '../hooks/usetheme';
import { TodoItem, useAppStore } from '../store/appstore';

export default function TodoScreen() {
  const theme = useTheme();
  const c = theme.theme.colors;
  const { todos, addTodo, toggleTodo, deleteTodo } = useAppStore();
  const [modalVisible, setModalVisible] = useState(false);
  const [newText, setNewText] = useState('');
  const [dueToday, setDueToday] = useState(true);

  const todayTodos = todos.filter((t) => t.dueToday);
  const upcomingTodos = todos.filter((t) => !t.dueToday);

  const handleAdd = () => {
    if (!newText.trim()) return;
    addTodo(newText.trim(), dueToday);
    setNewText('');
    setDueToday(true);
    setModalVisible(false);
  };

  const s = styles(c);

  const renderItem = ({ item }: { item: TodoItem }) => (
    <TouchableOpacity
      style={s.todoItem}
      onPress={() => toggleTodo(item.id)}
      onLongPress={() => deleteTodo(item.id)}
      activeOpacity={0.75}
    >
      <View style={[s.circle, item.completed && { borderColor: c.green }]}>
        {item.completed && <Ionicons name="checkmark" size={14} color={c.green} />}
      </View>
      <Text style={[s.todoText, item.completed && s.todoDone]}>{item.text}</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={[s.safe, { backgroundColor: c.background }]}>
      <ScreenHeader title="To-Do" />
      <FlatList
        data={[]}
        keyExtractor={() => ''}
        renderItem={null}
        ListHeaderComponent={
          <View style={{ paddingHorizontal: 20, paddingTop: 20 }}>
            {todayTodos.length > 0 && (
              <>
                <Text style={s.section}>Today</Text>
                {todayTodos.map((item) => (
                  <View key={item.id}>{renderItem({ item })}</View>
                ))}
              </>
            )}
            {upcomingTodos.length > 0 && (
              <>
                <Text style={[s.section, { marginTop: 20 }]}>Upcoming</Text>
                {upcomingTodos.map((item) => (
                  <View key={item.id}>{renderItem({ item })}</View>
                ))}
              </>
            )}
            <Text style={[s.hint, { marginTop: 24 }]}>Long press a task to delete it</Text>
          </View>
        }
        contentContainerStyle={{ paddingBottom: 100 }}
      />

      {/* FAB */}
      <TouchableOpacity
        style={[s.fab, { backgroundColor: c.accent }]}
        onPress={() => setModalVisible(true)}
        activeOpacity={0.85}
      >
        <Ionicons name="add" size={26} color="#fff" />
      </TouchableOpacity>

      {/* Add Task Modal */}
      <Modal
        transparent
        visible={modalVisible}
        animationType="slide"
        onRequestClose={() => setModalVisible(false)}
      >
        <KeyboardAvoidingView
          style={{ flex: 1 }}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <Pressable style={s.overlay} onPress={() => setModalVisible(false)}>
            <Pressable
              style={[s.sheet, { backgroundColor: c.surface }]}
              onPress={(e) => e.stopPropagation()}
            >
              <Text style={s.sheetTitle}>New Task</Text>
              <TextInput
                style={s.input}
                placeholder="What do you need to do?"
                placeholderTextColor={c.placeholder}
                value={newText}
                onChangeText={setNewText}
                autoFocus
                returnKeyType="done"
                onSubmitEditing={handleAdd}
              />
              <View style={s.switchRow}>
                <Text style={s.switchLabel}>Due Today</Text>
                <Switch
                  value={dueToday}
                  onValueChange={setDueToday}
                  trackColor={{ true: c.accent, false: c.border }}
                  thumbColor="#fff"
                />
              </View>
              <TouchableOpacity style={[s.addBtn, { backgroundColor: c.accent }]} onPress={handleAdd}>
                <Text style={s.addBtnText}>Add Task</Text>
              </TouchableOpacity>
            </Pressable>
          </Pressable>
        </KeyboardAvoidingView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = (c: ReturnType<typeof useTheme>['theme']['colors']) =>
  StyleSheet.create({
    safe: { flex: 1 },
    section: { fontSize: 14, fontWeight: '700', color: c.accent, marginBottom: 10 },
    todoItem: {
      flexDirection: 'row',
      alignItems: 'center',
      backgroundColor: c.cardBg,
      borderRadius: 14,
      padding: 16,
      marginBottom: 10,
      gap: 14,
      borderWidth: 1,
      borderColor: c.border,
    },
    circle: {
      width: 24,
      height: 24,
      borderRadius: 12,
      borderWidth: 2,
      borderColor: c.textMuted,
      justifyContent: 'center',
      alignItems: 'center',
    },
    todoText: { fontSize: 15, color: c.textPrimary, fontWeight: '500', flex: 1 },
    todoDone: { color: c.textMuted, textDecorationLine: 'line-through' },
    hint: { fontSize: 12, color: c.textMuted, textAlign: 'center' },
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
    overlay: {
      flex: 1,
      backgroundColor: 'rgba(0,0,0,0.5)',
      justifyContent: 'flex-end',
    },
    sheet: {
      borderTopLeftRadius: 24,
      borderTopRightRadius: 24,
      padding: 24,
      paddingBottom: 40,
    },
    sheetTitle: { fontSize: 18, fontWeight: '700', color: c.textPrimary, marginBottom: 16 },
    input: {
      backgroundColor: c.inputBg,
      borderRadius: 12,
      padding: 14,
      color: c.textPrimary,
      fontSize: 15,
      borderWidth: 1,
      borderColor: c.border,
      marginBottom: 16,
    },
    switchRow: {
      flexDirection: 'row',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: 20,
    },
    switchLabel: { fontSize: 15, color: c.textPrimary, fontWeight: '500' },
    addBtn: {
      borderRadius: 14,
      padding: 16,
      alignItems: 'center',
    },
    addBtnText: { color: '#fff', fontSize: 15, fontWeight: '700' },
  });