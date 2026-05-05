import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface PhotoDraft {
  id: string;
  previewUrl: string;     // local blob URL for preview
  file?: File;            // the raw file for upload
  storagePath?: string;   // assigned after upload
  cdnUrl?: string;        // assigned after upload
}

export interface GiftDraft {
  id?: string;             // UUID from DB, assigned after first save
  recipientName: string;
  senderName: string;
  photos: PhotoDraft[];
  message: string;
  closingLine: string;
  slug?: string;
  status: 'draft' | 'paid' | 'published';
}

interface GiftStore {
  draft: GiftDraft;
  currentStep: number;
  isSaving: boolean;

  // Actions
  setRecipientName: (name: string) => void;
  setSenderName: (name: string) => void;
  setMessage: (message: string) => void;
  setClosingLine: (line: string) => void;
  addPhoto: (photo: PhotoDraft) => void;
  removePhoto: (id: string) => void;
  reorderPhotos: (photos: PhotoDraft[]) => void;
  setGiftId: (id: string) => void;
  setSlug: (slug: string) => void;
  setStatus: (status: GiftDraft['status']) => void;
  setStep: (step: number) => void;
  setSaving: (saving: boolean) => void;
  resetDraft: () => void;
}

const DEFAULT_DRAFT: GiftDraft = {
  recipientName: '',
  senderName: '',
  photos: [],
  message: '',
  closingLine: '',
  status: 'draft',
};

export const useGiftStore = create<GiftStore>()(
  persist(
    (set) => ({
      draft: { ...DEFAULT_DRAFT },
      currentStep: 1,
      isSaving: false,

      setRecipientName: (name) =>
        set((s) => ({ draft: { ...s.draft, recipientName: name } })),

      setSenderName: (name) =>
        set((s) => ({ draft: { ...s.draft, senderName: name } })),

      setMessage: (message) =>
        set((s) => ({ draft: { ...s.draft, message } })),

      setClosingLine: (line) =>
        set((s) => ({ draft: { ...s.draft, closingLine: line } })),

      addPhoto: (photo) =>
        set((s) => {
          if (s.draft.photos.length >= 6) return s;
          return { draft: { ...s.draft, photos: [...s.draft.photos, photo] } };
        }),

      removePhoto: (id) =>
        set((s) => ({
          draft: {
            ...s.draft,
            photos: s.draft.photos.filter((p) => p.id !== id),
          },
        })),

      reorderPhotos: (photos) =>
        set((s) => ({ draft: { ...s.draft, photos } })),

      setGiftId: (id) =>
        set((s) => ({ draft: { ...s.draft, id } })),

      setSlug: (slug) =>
        set((s) => ({ draft: { ...s.draft, slug } })),

      setStatus: (status) =>
        set((s) => ({ draft: { ...s.draft, status } })),

      setStep: (step) => set({ currentStep: step }),

      setSaving: (saving) => set({ isSaving: saving }),

      resetDraft: () => set({ draft: { ...DEFAULT_DRAFT }, currentStep: 1 }),
    }),
    {
      name: 'lahza-gift-draft',
      partialize: (state) => ({
        draft: {
          ...state.draft,
          // Don't persist File objects (can't be serialized)
          photos: state.draft.photos.map(({ file: _file, ...rest }) => rest),
        },
        currentStep: state.currentStep,
      }),
    }
  )
);
