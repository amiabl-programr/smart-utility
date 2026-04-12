import { create } from "zustand";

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
    createdAt: Date;
    updatedAt: Date;
}

 
export interface ConversionRecord {
  id: string;
  label: string; 
}

interface AppState {

    isDarkTheme: boolean;
    toggleTheme: () => void;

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

const uid = () => Math.random().toString(36).slice(2, 9);

export const useAppStore = create<AppState>((set) => ({
    isDarkTheme: true,
    toggleTheme: () => set((state) => ({ isDarkTheme: !state.isDarkTheme })),

    todos :[],
    addTodo: (text, dueToday) => set((state) => ({ todos: [...state.todos, {id: uid(), text, completed: false, dueToday}] })),
    deleteTodo: (id) => set((state) => ({ todos: state.todos.filter((todo) => todo.id !== id) })),
    toggleTodo: (id) => set((state) => ({ todos: state.todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo) })),
    
    notes: [],
    addNote: (title, content) => set((state) => ({ notes: [{id: uid(), title, content, createdAt: new Date(), updatedAt: new Date()}, ...state.notes] })),
    deleteNote: (id) => set((state) => ({ notes: state.notes.filter((note) => note.id !== id) })),
    updateNote: (id, title, content) => set((state) => ({ notes: state.notes.map((note) => note.id === id ? {...note, title, content, updatedAt: new Date()} : note) })),

    conversionHistory: [],
    addConversionRecord: (label) => set((state) => ({conversionHistory: [{id: uid(), label}, ...state.conversionHistory]}))
    
}))