import { useDroppable } from '@dnd-kit/core';
import { X } from 'lucide-react';
import useSentenceStore from '../store/useSentenceStore';
import { getWordExplanation } from '../utils/diagramRules';
import { useState } from 'react';

function DropZone({ zone, label, hint, word, onRemove, isInvalid }) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { isOver, setNodeRef } = useDroppable({
    id: zone,
    data: { zone },
  });

  const isEmpty = !word;
  const className = `drop-zone ${isOver ? 'over' : ''} ${!isEmpty ? 'filled' : ''} ${
    isInvalid ? 'invalid' : ''
  } relative`;

  return (
    <div className="flex-1 min-w-[150px]">
      <div className="text-sm font-medium text-gray-600 mb-2">{label}</div>
      <div
        ref={setNodeRef}
        className={className}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
      >
        {isEmpty ? (
          <div className="text-gray-400 text-sm text-center">{hint}</div>
        ) : (
          <div className="relative">
            <div className={`word-chip ${word.type} inline-block cursor-pointer`}>
              {word.text}
            </div>
            <button
              onClick={onRemove}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
              aria-label="Remove word"
            >
              <X size={12} />
            </button>
            {showTooltip && (
              <div className="absolute z-10 bg-gray-800 text-white text-xs rounded p-2 mt-2 w-64 shadow-lg">
                {getWordExplanation(word, zone)}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

function ModifierZone({ parentZone, word, onRemove }) {
  const zone = `${parentZone}-modifier`;
  const { isOver, setNodeRef } = useDroppable({
    id: zone,
    data: { zone },
  });

  const isEmpty = !word;
  const className = `drop-zone ${isOver ? 'over' : ''} ${
    !isEmpty ? 'filled' : ''
  } mt-2 min-h-16`;

  return (
    <div ref={setNodeRef} className={className}>
      {isEmpty ? (
        <div className="text-gray-400 text-xs text-center">+ modifier</div>
      ) : (
        <div className="relative inline-block">
          <div className={`word-chip ${word.type} text-sm`}>{word.text}</div>
          <button
            onClick={onRemove}
            className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full p-0.5 hover:bg-red-600"
          >
            <X size={10} />
          </button>
        </div>
      )}
    </div>
  );
}

export default function ConstructionZone() {
  const currentSentence = useSentenceStore((state) => state.currentSentence);
  const placedWords = useSentenceStore((state) => state.placedWords);
  const removeWord = useSentenceStore((state) => state.removeWord);
  const invalidDrop = useSentenceStore((state) => state.invalidDrop);
  const reset = useSentenceStore((state) => state.reset);

  if (!currentSentence) {
    return null;
  }

  const isCompound = currentSentence.tier === 3;
  const showModifiers = currentSentence.tier >= 2;

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-700">Build Your Sentence</h2>
        <button
          onClick={reset}
          className="px-4 py-2 bg-gray-200 hover:bg-gray-300 rounded-lg text-sm font-medium transition-colors"
        >
          Reset
        </button>
      </div>

      {/* Main clause */}
      <div className="mb-6">
        <div className="flex gap-4 mb-2">
          <DropZone
            zone="subject"
            label="Subject"
            hint="Who/What?"
            word={placedWords.subject}
            onRemove={() => removeWord('subject')}
            isInvalid={invalidDrop === 'subject'}
          />
          <DropZone
            zone="verb"
            label="Verb"
            hint="Does what?"
            word={placedWords.verb}
            onRemove={() => removeWord('verb')}
            isInvalid={invalidDrop === 'verb'}
          />
          <DropZone
            zone="object"
            label="Object / More"
            hint="What/Where/How?"
            word={placedWords.object}
            onRemove={() => removeWord('object')}
            isInvalid={invalidDrop === 'object'}
          />
        </div>

        {/* Modifier zones */}
        {showModifiers && (
          <div className="flex gap-4">
            <div className="flex-1">
              {placedWords.subject && (
                <ModifierZone
                  parentZone="subject"
                  word={placedWords['subject-modifier']}
                  onRemove={() => removeWord('subject-modifier')}
                />
              )}
            </div>
            <div className="flex-1">
              {placedWords.verb && (
                <ModifierZone
                  parentZone="verb"
                  word={placedWords['verb-modifier']}
                  onRemove={() => removeWord('verb-modifier')}
                />
              )}
            </div>
            <div className="flex-1">
              {placedWords.object && (
                <ModifierZone
                  parentZone="object"
                  word={placedWords['object-modifier']}
                  onRemove={() => removeWord('object-modifier')}
                />
              )}
            </div>
          </div>
        )}
      </div>

      {/* Compound sentence zones */}
      {isCompound && (
        <>
          <div className="mb-4 flex justify-center">
            <DropZone
              zone="conjunction"
              label="Conjunction"
              hint="and / because / etc."
              word={placedWords.conjunction}
              onRemove={() => removeWord('conjunction')}
              isInvalid={invalidDrop === 'conjunction'}
            />
          </div>

          <div className="flex gap-4">
            <DropZone
              zone="subject2"
              label="Subject 2"
              hint="Who/What?"
              word={placedWords.subject2}
              onRemove={() => removeWord('subject2')}
              isInvalid={invalidDrop === 'subject2'}
            />
            <DropZone
              zone="verb2"
              label="Verb 2"
              hint="Does what?"
              word={placedWords.verb2}
              onRemove={() => removeWord('verb2')}
              isInvalid={invalidDrop === 'verb2'}
            />
            <DropZone
              zone="object2"
              label="Object 2"
              hint="What/Where/How?"
              word={placedWords.object2}
              onRemove={() => removeWord('object2')}
              isInvalid={invalidDrop === 'object2'}
            />
          </div>
        </>
      )}
    </div>
  );
}
