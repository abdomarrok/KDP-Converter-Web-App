import { create } from 'zustand';

interface StoryState {
    story: any | null;
    loading: boolean;
    error: string | null;
    setStory: (story: any) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

export const useStoryStore = create<StoryState>((set) => ({
    story: null,
    loading: false,
    error: null,
    setStory: (story) => set({ story }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));
