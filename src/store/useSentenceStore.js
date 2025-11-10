import { create } from 'zustand';
import sentencesData from '../data/sentences.json';

const useSentenceStore = create((set, get) => ({
  // Current sentence data
  currentSentence: null,
  availableWords: [],
  placedWords: {},

  // UI state
  showExplanation: true,
  draggedWord: null,
  invalidDrop: null,

  // Actions
  selectSentence: (sentenceId) => {
    const sentence = sentencesData.sentences.find(s => s.id === sentenceId);
    if (sentence) {
      set({
        currentSentence: sentence,
        availableWords: [...sentence.words],
        placedWords: {},
        invalidDrop: null,
      });
    }
  },

  placeWord: (wordId, zone) => {
    const { availableWords, placedWords, currentSentence } = get();
    const word = availableWords.find(w => w.id === wordId) ||
                 Object.values(placedWords).find(w => w?.id === wordId);

    if (!word) return false;

    // Validation: Check if word can be placed in this zone
    const isValid = get().validatePlacement(word, zone);

    if (!isValid) {
      set({ invalidDrop: zone });
      setTimeout(() => set({ invalidDrop: null }), 300);
      return false;
    }

    // Remove word from previous zone if it was placed
    const newPlacedWords = { ...placedWords };
    Object.keys(newPlacedWords).forEach(key => {
      if (newPlacedWords[key]?.id === wordId) {
        delete newPlacedWords[key];
      }
    });

    // Place word in new zone
    newPlacedWords[zone] = word;

    // Remove from available words if it was there
    const newAvailableWords = availableWords.filter(w => w.id !== wordId);

    set({
      placedWords: newPlacedWords,
      availableWords: newAvailableWords,
      invalidDrop: null,
    });

    return true;
  },

  removeWord: (zone) => {
    const { placedWords, availableWords } = get();
    const word = placedWords[zone];

    if (!word) return;

    const newPlacedWords = { ...placedWords };
    delete newPlacedWords[zone];

    set({
      placedWords: newPlacedWords,
      availableWords: [...availableWords, word],
    });
  },

  validatePlacement: (word, zone) => {
    // Basic validation rules
    const validations = {
      subject: ['noun'],
      verb: ['verb'],
      object: ['noun'],
      'subject-modifier': ['article', 'adjective'],
      'verb-modifier': ['adverb'],
      'object-modifier': ['article', 'adjective'],
      conjunction: ['conjunction'],
      subject2: ['noun'],
      verb2: ['verb'],
      object2: ['noun'],
    };

    const allowedTypes = validations[zone];
    if (!allowedTypes) return true; // Unknown zones allow any word

    return allowedTypes.includes(word.type);
  },

  isComplete: () => {
    const { currentSentence, placedWords } = get();
    if (!currentSentence) return false;

    // Check if all core roles are filled
    const hasSubject = !!placedWords.subject;
    const hasVerb = !!placedWords.verb;

    // For compound sentences, check second clause too
    if (currentSentence.tier === 3) {
      const hasConjunction = !!placedWords.conjunction;
      const hasSubject2 = !!placedWords.subject2;
      const hasVerb2 = !!placedWords.verb2;
      return hasSubject && hasVerb && hasConjunction && hasSubject2 && hasVerb2;
    }

    return hasSubject && hasVerb;
  },

  reset: () => {
    const { currentSentence } = get();
    if (currentSentence) {
      set({
        availableWords: [...currentSentence.words],
        placedWords: {},
        invalidDrop: null,
      });
    }
  },

  setDraggedWord: (word) => set({ draggedWord: word }),
}));

export default useSentenceStore;
