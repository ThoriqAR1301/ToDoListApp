import { create } from 'zustand';
import { UserProfile } from '../types';
import { getItem, setItem, removeItem, STORAGE_KEYS } from '../utils/storage';

const INITIAL_PROFILE: UserProfile = {
  id: 'user_1',
  name: 'Alex Rivera',
  email: 'alex.rivera@smartnote.ai',
  bio: 'Digital Curator & Minimalist Architect',
  location: 'Jakarta, ID',
  theme: 'Light',
  memberSince: '2023',
  isPremium: true,
};

interface UserState {
  profile: UserProfile;
  isLoading: boolean;
  isHydrated: boolean;
  error: string | null;

  hydrate: () => Promise<void>;
  persist: () => Promise<void>;

  updateProfile: (updates: Partial<UserProfile>) => Promise<void>;
  updateTheme: (theme: 'Light' | 'Dark') => Promise<void>;
  logout: () => Promise<void>;
  clearError: () => void;
}

export const useUserStore = create<UserState>((set, get) => ({
  profile: INITIAL_PROFILE,
  isLoading: false,
  isHydrated: false,
  error: null,

  hydrate: async () => {
    set({ isLoading: true, error: null });
    try {
      const saved = await getItem<UserProfile>(STORAGE_KEYS.USER_PROFILE);
      set({
        profile: saved ?? INITIAL_PROFILE,
        isLoading: false,
        isHydrated: true,
      });
      if (!saved) {
        await setItem(STORAGE_KEYS.USER_PROFILE, INITIAL_PROFILE);
      }
    } catch (error) {
      set({
        profile: INITIAL_PROFILE,
        isLoading: false,
        isHydrated: true,
        error: 'Gagal Memuat Profil Pengguna',
      });
    }
  },

  persist: async () => {
    try {
      await setItem(STORAGE_KEYS.USER_PROFILE, get().profile);
    } catch (error) {
      set({ error: 'Gagal Menyimpan Profil Pengguna' });
    }
  },

  updateProfile: async (updates) => {
    set((state) => ({
      profile: { ...state.profile, ...updates },
    }));
    await get().persist();
  },

  updateTheme: async (theme) => {
    set((state) => ({
      profile: { ...state.profile, theme },
    }));
    await get().persist();
  },

  logout: async () => {
    await removeItem(STORAGE_KEYS.USER_PROFILE);
    await removeItem(STORAGE_KEYS.TASKS);
    set({ profile: INITIAL_PROFILE });
  },

  clearError: () => set({ error: null }),
}));