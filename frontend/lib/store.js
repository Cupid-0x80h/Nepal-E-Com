import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useStore = create(
  persist(
    (set) => ({
      user: null,
      cart: [],
      wishlist: [],
      darkMode: false,
      language: 'en',
      setUser: (user) => set({ user }),
      setCart: (cart) => set({ cart }),
      setWishlist: (wishlist) => set({ wishlist }),
      toggleDarkMode: () => set((state) => {
        if (typeof document !== 'undefined') {
          document.documentElement.classList.toggle('dark');
        }
        return { darkMode: !state.darkMode };
      }),
      setLanguage: (language) => set({ language }),
      clearUser: () => set({ user: null, cart: [], wishlist: [] }),
    }),
    {
      name: 'nepal-ecom-storage',
    }
  )
);

export default useStore;

