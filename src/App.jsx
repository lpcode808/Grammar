import { DndContext, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useState } from 'react';
import WordBank from './components/WordBank';
import ConstructionZone from './components/ConstructionZone';
import DiagramRenderer from './components/DiagramRenderer';
import ExplanationPanel from './components/ExplanationPanel';
import SentenceGallery from './components/SentenceGallery';
import useSentenceStore from './store/useSentenceStore';
import { BookOpen } from 'lucide-react';

function App() {
  const placeWord = useSentenceStore((state) => state.placeWord);
  const currentSentence = useSentenceStore((state) => state.currentSentence);
  const [activeId, setActiveId] = useState(null);

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  const handleDragStart = (event) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = (event) => {
    const { active, over } = event;

    if (over) {
      const wordId = active.id;
      const zone = over.id;
      placeWord(wordId, zone);
    }

    setActiveId(null);
  };

  const handleDragCancel = () => {
    setActiveId(null);
  };

  return (
    <DndContext
      sensors={sensors}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200">
          <div className="container mx-auto px-4 py-6">
            <div className="flex items-center gap-3">
              <BookOpen className="text-blue-600" size={32} />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">
                  Sentence Playground
                </h1>
                <p className="text-sm text-gray-600">
                  Learn grammar by building and diagramming sentences
                </p>
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <main className="container mx-auto px-4 py-8">
          {!currentSentence ? (
            // Landing state - show sentence gallery and explanation
            <div className="max-w-4xl mx-auto space-y-6">
              <ExplanationPanel />
              <SentenceGallery />
            </div>
          ) : (
            // Active state - show all components
            <div className="space-y-6">
              <SentenceGallery />
              <ExplanationPanel />

              <div className="grid lg:grid-cols-2 gap-6">
                <div className="space-y-6">
                  <WordBank />
                  <ConstructionZone />
                </div>
                <div>
                  <DiagramRenderer />
                </div>
              </div>
            </div>
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12">
          <div className="container mx-auto px-4 py-6 text-center text-sm text-gray-600">
            <p>
              Built for middle school students and above. Diagram sentences to
              understand grammar visually.
            </p>
          </div>
        </footer>
      </div>

      {/* Drag Overlay */}
      <DragOverlay>
        {activeId ? (
          <div className="word-chip opacity-80 cursor-grabbing">
            {/* Find the word being dragged */}
            {activeId}
          </div>
        ) : null}
      </DragOverlay>
    </DndContext>
  );
}

export default App;
