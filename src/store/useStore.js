import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { INITIAL_TRANSACTIONS } from '../datas/sampletransactions';


export const useStore = create(
  persist(
    (set) => ({
      transactions: INITIAL_TRANSACTIONS,
      currentRole: 'Admin',
      theme: 'light',
      isSidebarOpen: false,
      
      setRole: (role) => set({ currentRole: role }),
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),
      toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
      setSidebarOpen: (isOpen) => set({ isSidebarOpen: isOpen }),
      
      addTransaction: (transaction) => set((state) => ({
        transactions: [transaction, ...state.transactions]
      })),
      
      deleteTransaction: (id) => set((state) => ({
        transactions: state.transactions.filter(t => t.id !== id)
      })),
      
      updateTransaction: (updated) => set((state) => ({
        transactions: state.transactions.map(t => t.id === updated.id ? updated : t)
      })),
    }),
    {
      name: 'zorvyn-2025-v3',
    }
  )
);
