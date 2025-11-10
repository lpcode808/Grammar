import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import useSentenceStore from '../store/useSentenceStore';
import sentencesData from '../data/sentences.json';

function SentenceCard({ sentence, isActive, onSelect }) {
  const tierColors = {
    1: 'bg-green-100 text-green-800 border-green-300',
    2: 'bg-yellow-100 text-yellow-800 border-yellow-300',
    3: 'bg-red-100 text-red-800 border-red-300',
  };

  const tierLabels = {
    1: 'Simple',
    2: 'Modified',
    3: 'Compound',
  };

  return (
    <button
      onClick={onSelect}
      className={`w-full text-left p-4 rounded-lg border-2 transition-all ${
        isActive
          ? 'border-blue-500 bg-blue-50 shadow-md'
          : 'border-gray-200 bg-white hover:border-blue-300 hover:shadow'
      }`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1">
          <div className="font-medium text-gray-900 mb-2">{sentence.text}</div>
          <div className="flex flex-wrap gap-2 text-xs">
            <span
              className={`px-2 py-1 rounded-full border ${tierColors[sentence.tier]}`}
            >
              {tierLabels[sentence.tier]}
            </span>
            <span className="px-2 py-1 rounded-full border bg-gray-100 text-gray-700 border-gray-300">
              {sentence.words.length} words
            </span>
          </div>
        </div>
        {isActive && (
          <div className="text-blue-600 font-bold text-sm">Active</div>
        )}
      </div>
    </button>
  );
}

export default function SentenceGallery() {
  const [isExpanded, setIsExpanded] = useState(false);
  const currentSentence = useSentenceStore((state) => state.currentSentence);
  const selectSentence = useSentenceStore((state) => state.selectSentence);

  const sentences = sentencesData.sentences;
  const groupedSentences = {
    1: sentences.filter((s) => s.tier === 1),
    2: sentences.filter((s) => s.tier === 2),
    3: sentences.filter((s) => s.tier === 3),
  };

  const handleSelect = (sentenceId) => {
    selectSentence(sentenceId);
    setIsExpanded(false);
  };

  if (!isExpanded && !currentSentence) {
    // Initial state - show all sentences
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          Choose a Sentence to Diagram
        </h2>

        {[1, 2, 3].map((tier) => (
          <div key={tier} className="mb-6">
            <h3 className="text-lg font-semibold text-gray-700 mb-3">
              Tier {tier}:{' '}
              {tier === 1 ? 'Simple' : tier === 2 ? 'Modified' : 'Compound'}
            </h3>
            <div className="grid gap-3">
              {groupedSentences[tier].map((sentence) => (
                <SentenceCard
                  key={sentence.id}
                  sentence={sentence}
                  isActive={false}
                  onSelect={() => handleSelect(sentence.id)}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (!isExpanded && currentSentence) {
    // Collapsed state - show current sentence
    return (
      <div className="bg-white rounded-lg shadow-md p-4">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm text-gray-600 mb-1">Current Sentence:</div>
            <div className="font-medium text-gray-900">{currentSentence.text}</div>
          </div>
          <button
            onClick={() => setIsExpanded(true)}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
          >
            Change
            <ChevronDown size={16} />
          </button>
        </div>
      </div>
    );
  }

  // Expanded state - show all sentences
  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-800">Choose a Sentence</h2>
        <button
          onClick={() => setIsExpanded(false)}
          className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
        >
          <ChevronUp size={20} />
        </button>
      </div>

      {[1, 2, 3].map((tier) => (
        <div key={tier} className="mb-6 last:mb-0">
          <h3 className="text-lg font-semibold text-gray-700 mb-3">
            Tier {tier}:{' '}
            {tier === 1 ? 'Simple' : tier === 2 ? 'Modified' : 'Compound'}
          </h3>
          <div className="grid gap-3">
            {groupedSentences[tier].map((sentence) => (
              <SentenceCard
                key={sentence.id}
                sentence={sentence}
                isActive={currentSentence?.id === sentence.id}
                onSelect={() => handleSelect(sentence.id)}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
