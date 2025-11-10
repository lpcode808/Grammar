import { useDraggable } from '@dnd-kit/core';
import { CSS } from '@dnd-kit/utilities';
import useSentenceStore from '../store/useSentenceStore';

function DraggableWord({ word }) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: word.id,
    data: word,
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...listeners}
      {...attributes}
      className={`word-chip ${word.type} inline-block m-1`}
    >
      {word.text}
    </div>
  );
}

export default function WordBank() {
  const availableWords = useSentenceStore((state) => state.availableWords);
  const currentSentence = useSentenceStore((state) => state.currentSentence);

  if (!currentSentence) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4">Word Bank</h2>
        <p className="text-gray-500">Select a sentence to begin</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Word Bank</h2>
      <div className="flex flex-wrap gap-2">
        {availableWords.length > 0 ? (
          availableWords.map((word) => (
            <DraggableWord key={word.id} word={word} />
          ))
        ) : (
          <p className="text-gray-500 italic">
            All words placed! Great job! 🎉
          </p>
        )}
      </div>
    </div>
  );
}
