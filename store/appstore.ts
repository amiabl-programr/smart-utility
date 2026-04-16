import AsyncStorage from "@react-native-async-storage/async-storage";
import { create } from "zustand";

export type Priority = 'High' | 'Medium' | 'Low';
export type TaskStatus = 'In Process' | 'Reviewing' | 'On Hold' | 'Complete';

const uid = () => Math.random().toString(36).slice(2, 9);

export interface ChecklistItem {
    id: string;
    text: string;
    completed: boolean;
}

export interface Task {
    id: string;
    title: string;
    description: string;
    priority: Priority;
    status: TaskStatus;
    dueDate: string;
    checklist: ChecklistItem[];
    createdAt: string;
}

export interface TodoItem {
    id: string;
    text: string;
    completed: boolean;
    dueToday: boolean;
}

export interface Note{
    id: string;
    title: string;
    content: string;
    createdAt: string;
    updatedAt: string;
}

 
export interface ConversionRecord {
  id: string;
  label: string; 
}

// storage helpers

const STORAGE_KEYS = {
    THEME: 'app_theme',
    TASKS: 'app_tasks',
    TODOS: 'app_todos',
    NOTES: 'app_notes',
    CONVERSION_HISTORY: 'app_conversion_history',
}

async function saveDataToStorage(key: string, value: unknown){
    try {
        await AsyncStorage.setItem(key, JSON.stringify(value));
    }
    catch (error: unknown) {
        throw error;
    }
}

async function loadStateFromStorage(key: string, defaultValue: unknown){
    try {
        const value = await AsyncStorage.getItem(key);
        return value ? JSON.parse(value) : defaultValue;
    }
    catch (error: unknown) {
        throw error;
    }
}

// seed data
const SEED_TASKS: Task[] = [{
    id: uid(),
    title: 'Create website wireframe design for SaaS product',
    description: 'Design the wireframe for the SaaS product website',
    priority: 'High',
    status: 'In Process',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: [{
        id: uid(),
        text: 'Create wireframe design for SaaS product',
        completed: false,
    }, {
        id: uid(),
        text: 'Create wireframe design for SaaS product',
        completed: false,
    }, {
        id: uid(),
        text: 'Create wireframe design for SaaS product',
        completed: false,
    }],
    createdAt: new Date().toISOString(),
},
{
    id: uid(),
    title: 'Editor Guideline development',
    description: 'Develop the editor guideline for the SaaS product',
    priority: 'High',
    status: 'In Process',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    checklist: [{
        id: uid(),
        text: 'Draft outline',
        completed: false,
    }, {
        id: uid(),
        text: 'Review with team',
        completed: false,
    }],
    createdAt: new Date().toISOString(),
}]


const SEED_NOTES: Note[] = [{
    id: uid(),
    title: 'Meeting Notes - Project Kickoff',
    content: 'Discussed project goals, timelines, and deliverables. Team members assigned to different tasks. Next meeting scheduled for next week.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}, {
    id: uid(),
    title: 'Brainstorming: New Feature Ideas',
    content: 'Generated ideas for new features including AI integration, gamification, and social sharing. Prioritized based on impact and feasibility.',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
}]

interface AppState {
    _hasHydrated: boolean;
    hydrate: () => Promise<void>;   

    isDarkTheme: boolean;
    toggleTheme: () => void;

    tasks: Task[];
    addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void;
    deleteTask: (id: string) => void;
    updateTask: (id: string, updates: Partial<Omit<Task, 'id' | 'createdAt'>>) => void;
    toggleChecklistItem: (taskId: string, checklistId: string) => void;
    addChecklistItem: (taskId: string, text: string) => void;
  deleteChecklistItem: (taskId: string, itemId: string) => void;
    
    todos: TodoItem[];
    addTodo: (text: string, dueToday: boolean) => void;
    deleteTodo: (id: string) => void;
    toggleTodo: (id: string) => void;
    
    notes: Note[];
    addNote: (title: string, content: string) => void;
    deleteNote: (id: string) => void;
    updateNote: (id: string, title: string, content: string) => void;

    conversionHistory: ConversionRecord[];
    addConversionRecord: (label: string) => void;
    
}


export const useAppStore = create<AppState>((set, get) => ({
    _hasHydrated: false,

    hydrate: async () => {
        const [theme, tasks, notes, conversionHistory] = await Promise.all([
            loadStateFromStorage(STORAGE_KEYS.THEME, true),
            loadStateFromStorage(STORAGE_KEYS.TASKS, []),
            loadStateFromStorage(STORAGE_KEYS.NOTES, []),
            loadStateFromStorage(STORAGE_KEYS.CONVERSION_HISTORY, []),
        ]);
        set({
            _hasHydrated: true,
            isDarkTheme: theme ?? true,
            tasks: tasks ?? SEED_TASKS,
            notes: notes ?? SEED_NOTES,
            conversionHistory: conversionHistory ?? [],
        });
    },

    
    isDarkTheme: true,
    toggleTheme: () => {
        const newTheme = !get().isDarkTheme;
        saveDataToStorage(STORAGE_KEYS.THEME, newTheme);
        set({ isDarkTheme: newTheme });
    },

    tasks: SEED_TASKS,

    addTask: (t) => {
        const newTask = [{...t, id: uid(), createdAt: new Date().toISOString()}, ...get().tasks];
        saveDataToStorage(STORAGE_KEYS.TASKS, newTask);
        set({ tasks: newTask });
    },
    deleteTask: (id) => {
        const newTasks = get().tasks.filter((task) => task.id !== id);
        saveDataToStorage(STORAGE_KEYS.TASKS, newTasks);
        set({ tasks: newTasks });
    },
    updateTask: (id, updates) => {
        const newTasks = get().tasks.map((task) => task.id === id ? { ...task, ...updates } : task);
        saveDataToStorage(STORAGE_KEYS.TASKS, newTasks);
        set({ tasks: newTasks });
    },
    toggleChecklistItem: (taskId, checklistId) => {
        const newTasks = get().tasks.map((task) => task.id === taskId ? { ...task, checklist: task.checklist.map((item) => item.id === checklistId ? { ...item, completed: !item.completed } : item) } : task);
        saveDataToStorage(STORAGE_KEYS.TASKS, newTasks);
        set({ tasks: newTasks });
    },
    addChecklistItem: (taskId, text) => {
        const newTasks = get().tasks.map((task) => task.id === taskId ? { ...task, checklist: [...task.checklist, { id: uid(), text, completed: false }] } : task);
        saveDataToStorage(STORAGE_KEYS.TASKS, newTasks);
        set({ tasks: newTasks });
    },
    deleteChecklistItem: (taskId, itemId) => {
        const newTasks = get().tasks.map((task) => task.id === taskId ? { ...task, checklist: task.checklist.filter((item) => item.id !== itemId) } : task);
        saveDataToStorage(STORAGE_KEYS.TASKS, newTasks);
        set({ tasks: newTasks });
    },

    todos :[],
    addTodo: (text, dueToday) => set((state) => ({ todos: [...state.todos, {id: uid(), text, completed: false, dueToday}] })),
    deleteTodo: (id) => set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
    toggleTodo: (id) => set((state) => ({ todos: state.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo) })),
    
    notes: SEED_NOTES,
    addNote: (title, content) => set((state) => ({ notes: [{id: uid(), title, content, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString()}, ...state.notes] })),
    deleteNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),
    updateNote: (id, title, content) => set((state) => ({ notes: state.notes.map((note) => note.id === id ? {...note, title, content, updatedAt: new Date().toISOString()} : note) })),

    conversionHistory: [],
    addConversionRecord: (label) => set((state) => ({conversionHistory: [{id: uid(), label}, ...state.conversionHistory]}))
    
}))