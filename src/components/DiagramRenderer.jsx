import { useState } from 'react';
import useSentenceStore from '../store/useSentenceStore';
import { generateDiagramElements, getWordExplanation } from '../utils/diagramRules';

export default function DiagramRenderer() {
  const placedWords = useSentenceStore((state) => state.placedWords);
  const currentSentence = useSentenceStore((state) => state.currentSentence);
  const [hoveredWord, setHoveredWord] = useState(null);

  if (!currentSentence) {
    return null;
  }

  const hasAnyWords = Object.keys(placedWords).length > 0;

  if (!hasAnyWords) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-bold text-gray-700 mb-4">Sentence Diagram</h2>
        <div className="flex items-center justify-center h-48 text-gray-400">
          Place words above to see the diagram
        </div>
      </div>
    );
  }

  const elements = generateDiagramElements(placedWords);

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-xl font-bold text-gray-700 mb-4">Reed-Kellogg Diagram</h2>
      <div className="relative">
        <svg
          width="100%"
          height="200"
          viewBox="0 0 850 200"
          className="border border-gray-200 rounded"
          style={{ minHeight: '200px' }}
        >
          {elements.map((element, index) => {
            if (element.type === 'line') {
              return (
                <line
                  key={element.id || index}
                  x1={element.x1}
                  y1={element.y1}
                  x2={element.x2}
                  y2={element.y2}
                  stroke={element.stroke}
                  strokeWidth={element.strokeWidth}
                  strokeDasharray={element.strokeDasharray}
                />
              );
            }

            if (element.type === 'text') {
              const fontSize = element.fontSize === 'small' ? '12px' : '16px';
              const isHovered = hoveredWord === element.wordId;

              return (
                <g key={element.id || index}>
                  <text
                    x={element.x}
                    y={element.y}
                    textAnchor="middle"
                    className={`${element.className} cursor-pointer transition-colors`}
                    style={{
                      fontSize,
                      fontWeight: element.className === 'verb' ? 'bold' : 'normal',
                      fill: isHovered ? '#2563eb' : '#1f2937',
                    }}
                    onMouseEnter={() => setHoveredWord(element.wordId)}
                    onMouseLeave={() => setHoveredWord(null)}
                  >
                    {element.text}
                  </text>
                  {isHovered && (
                    <rect
                      x={element.x - element.text.length * 4}
                      y={element.y - 18}
                      width={element.text.length * 8}
                      height={20}
                      fill="rgba(59, 130, 246, 0.1)"
                      rx="4"
                    />
                  )}
                </g>
              );
            }

            return null;
          })}
        </svg>

        {hoveredWord && (
          <div className="mt-4 p-3 bg-blue-50 border border-blue-200 rounded-lg text-sm">
            <p className="text-blue-900">
              {getWordExplanation(
                Object.values(placedWords).find((w) => w?.id === hoveredWord),
                Object.keys(placedWords).find(
                  (key) => placedWords[key]?.id === hoveredWord
                )
              )}
            </p>
          </div>
        )}
      </div>

      <div className="mt-4 text-xs text-gray-500 text-center">
        💡 Hover over words in the diagram to learn more
      </div>
    </div>
  );
}
