import { create } from 'zustand';
import { format } from 'date-fns';
import { Task } from '../types';
import { getItem, setItem, STORAGE_KEYS } from '../utils/storage';

const today = format(new Date(), 'yyyy-MM-dd');

function handleStoreError(set: any, action: string, err: unknown) {
  const message = err instanceof Error ? err.message : 'Terjadi Kesalahan';
  console.error(`[taskStore] ${action} error:`, err);
  set({ error: `Gagal ${action}: ${message}` });
}

const INITIAL_TASKS: Task[] = [
  {
    id: '1',
    title: 'Finalize Sprint Review',
    priority: 'high',
    date: today,
    time: '10:30 AM',
    completed: false,
    subtasks: [],
    collaborators: [],
    tags: ['HIGH PRIORITY'],
  },
  {
    id: '2',
    title: 'Update Design System',
    priority: 'steady',
    category: 'Design',
    date: today,
    time: '2:00 PM',
    completed: false,
    subtasks: [],
    collaborators: [],
  },
  {
    id: '3',
    title: 'Finalize Q4 Brand Strategy & Visual Identity',
    priority: 'high',
    description: 'This Task Involves A Comprehensive Review Of The Kinetic Architecture Principles. We Need To Ensure That The New Tonal Gray Transitions Align With The "Editorial Utility" Philosophy',
    date: today,
    time: '4:00 PM',
    completed: false,
    tags: ['HIGH PRIORITY', 'DEEP WORK'],
    subtasks: [
      { id: 's1', title: 'Audit Existing Color Palette Tokens', completed: true },
      { id: 's2', title: 'Draft "No-Line" Rule Documentation', completed: false, hasAttachment: true },
      { id: 's3', title: 'Test Typography Scale In Mobile Viewports', completed: false },
    ],
    collaborators: [
      { id: 'c1', name: 'User 1' },
      { id: 'c2', name: 'User 2' },
      { id: 'c3', name: 'User 3' },
    ],
  },
];

interface TaskState {
  tasks: Task[];
  isLoading: boolean;
  isHydrated: boolean;
  error: string | null;

  hydrate: () => Promise<void>;
  persist: () => Promise<void>;

  addTask: (task: Omit<Task, 'id' | 'completed' | 'subtasks' | 'collaborators'>) => Promise<void>;
  updateTask: (id: string, updates: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;

  toggleTask: (id: string) => Promise<void>;
  toggleSubtask: (taskId: string, subtaskId: string) => Promise<void>;

  getTodayTasks: () => Task[];
  getUpcomingTasks: () => Task[];
  getCompletedTasks: () => Task[];
  getTaskById: (id: string) => Task | undefined;

  clearError: () => void;
}

export const useTaskStore = create<TaskState>((set, get) => ({
  tasks: [],
  isLoading: false,
  isHydrated: false,
  error: null,

  hydrate: async () => {
    set({ isLoading: true, error: null });
    try {
      const saved = await getItem<Task[]>(STORAGE_KEYS.TASKS);
      set({
        tasks: saved && saved.length > 0 ? saved : INITIAL_TASKS,
        isLoading: false,
        isHydrated: true,
      });
      if (!saved || saved.length === 0) {
        await setItem(STORAGE_KEYS.TASKS, INITIAL_TASKS);
      }
    } catch (error) {
      set({
        tasks: INITIAL_TASKS,
        isLoading: false,
        isHydrated: true,
      });
      handleStoreError(set, 'Memuat Data Tugas', error);
    }
  },

  persist: async () => {
    try {
      await setItem(STORAGE_KEYS.TASKS, get().tasks);
    } catch (error) {
      handleStoreError(set, 'Menyimpan Data Tugas', error);
    }
  },

  addTask: async (taskData) => {
    try {
      const newTask: Task = {
        ...taskData,
        id: `task_${Date.now()}`,
        completed: false,
        subtasks: [],
        collaborators: [],
      };
      set((state) => ({ tasks: [newTask, ...state.tasks] }));
      await get().persist();
    } catch (err) {
      handleStoreError(set, 'Menambah Tugas', err);
    }
  },

  updateTask: async (id, updates) => {
    try {
      set((state) => ({
        tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      }));
      await get().persist();
    } catch (err) {
      handleStoreError(set, 'Memperbarui Tugas', err);
    }
  },

  deleteTask: async (id) => {
    try {
      set((state) => ({
        tasks: state.tasks.filter((t) => t.id !== id),
      }));
      await get().persist();
    } catch (err) {
      handleStoreError(set, 'Menghapus Tugas', err);
    }
  },

  toggleTask: async (id) => {
    try {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === id ? { ...t, completed: !t.completed } : t
        ),
      }));
      await get().persist();
    } catch (err) {
      handleStoreError(set, 'Mengubah Status Tugas', err);
    }
  },

  toggleSubtask: async (taskId, subtaskId) => {
    try {
      set((state) => ({
        tasks: state.tasks.map((t) =>
          t.id === taskId
            ? {
                ...t,
                subtasks: t.subtasks.map((s) =>
                  s.id === subtaskId ? { ...s, completed: !s.completed } : s
                ),
              }
            : t
        ),
      }));
      await get().persist();
    } catch (err) {
      handleStoreError(set, 'Mengubah Status Sub-Tugas', err);
    }
  },

  getTodayTasks: () => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return get().tasks.filter((t) => t.date === todayStr && !t.completed);
  },

  getUpcomingTasks: () => {
    const todayStr = format(new Date(), 'yyyy-MM-dd');
    return get().tasks.filter((t) => t.date > todayStr && !t.completed);
  },

  getCompletedTasks: () =>
    get().tasks.filter((t) => t.completed),

  getTaskById: (id) =>
    get().tasks.find((t) => t.id === id),

  clearError: () => set({ error: null }),
}));