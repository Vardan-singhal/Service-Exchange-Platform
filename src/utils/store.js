import { create } from 'zustand';

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,
  loading: true,
  error: null,

  setUser: (user) => set({ user, isAuthenticated: !!user }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),
  logout: () => set({ user: null, isAuthenticated: false, error: null }),
  clearError: () => set({ error: null }),
}));

export const useProfileStore = create((set) => ({
  profile: null,
  location: null,
  skills: [],
  loading: false,
  
  setProfile: (profile) => set({ profile }),
  setLocation: (location) => set({ location }),
  setSkills: (skills) => set({ skills }),
  updateProfile: (updates) => set((state) => ({
    profile: { ...state.profile, ...updates }
  })),
}));

export const useFeedStore = create((set) => ({
  listings: [],
  filteredListings: [],
  filter: {
    category: '',
    distance: 10,
    rating: 0,
    type: 'all', // all, requests, offers
    availability: 'all',
  },
  loading: false,
  
  setListings: (listings) => set({ listings }),
  setFilteredListings: (filtered) => set({ filteredListings: filtered }),
  updateFilter: (newFilter) => set((state) => ({
    filter: { ...state.filter, ...newFilter }
  })),
  setLoading: (loading) => set({ loading }),
}));

export const useChatStore = create((set) => ({
  conversations: [],
  activeConversation: null,
  messages: [],
  typingUsers: [],
  loading: false,
  
  setConversations: (conversations) => set({ conversations }),
  setActiveConversation: (conversation) => set({ activeConversation: conversation }),
  setMessages: (messages) => set({ messages }),
  addMessage: (message) => set((state) => ({
    messages: [...state.messages, message]
  })),
  setTypingUsers: (users) => set({ typingUsers: users }),
  setLoading: (loading) => set({ loading }),
}));

export const useNotificationStore = create((set) => ({
  notifications: [],
  unreadCount: 0,
  
  addNotification: (notification) => set((state) => ({
    notifications: [{ id: Date.now(), ...notification }, ...state.notifications].slice(0, 50)
  })),
  removeNotification: (id) => set((state) => ({
    notifications: state.notifications.filter(n => n.id !== id)
  })),
  setUnreadCount: (count) => set({ unreadCount: count }),
}));

export const useCreditsStore = create((set) => ({
  balance: 0,
  transactions: [],
  
  setBalance: (balance) => set({ balance }),
  setTransactions: (transactions) => set({ transactions }),
  addTransaction: (transaction) => set((state) => ({
    transactions: [transaction, ...state.transactions]
  })),
}));
