import { Lightbulb, CheckCircle, HelpCircle } from 'lucide-react';
import useSentenceStore from '../store/useSentenceStore';

export default function ExplanationPanel() {
  const currentSentence = useSentenceStore((state) => state.currentSentence);
  const placedWords = useSentenceStore((state) => state.placedWords);
  const isComplete = useSentenceStore((state) => state.isComplete());

  if (!currentSentence) {
    return (
      <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-md p-6">
        <div className="flex items-start gap-3">
          <Lightbulb className="text-blue-600 flex-shrink-0 mt-1" size={24} />
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-2">
              Welcome to Sentence Playground!
            </h3>
            <p className="text-gray-700 mb-2">
              Learn grammar by building sentences piece by piece.
            </p>
            <p className="text-gray-600 text-sm">
              Choose a sentence below to get started. Drag words from the Word Bank
              into the construction zone and watch the diagram appear!
            </p>
          </div>
        </div>
      </div>
    );
  }

  const placedCount = Object.keys(placedWords).length;
  const hasSubject = !!placedWords.subject;
  const hasVerb = !!placedWords.verb;

  // Determine the state and message
  let icon = <HelpCircle className="text-blue-600 flex-shrink-0 mt-1" size={24} />;
  let title = "Let's build a sentence!";
  let message = "Drag words from the Word Bank into the zones above.";

  if (isComplete) {
    icon = <CheckCircle className="text-green-600 flex-shrink-0 mt-1" size={24} />;
    title = "Complete sentence! 🎉";
    message =
      "Excellent work! You've built a grammatically correct sentence. Click any part of the diagram to learn more about it, or try a new sentence.";
  } else if (placedCount > 0) {
    icon = <Lightbulb className="text-yellow-600 flex-shrink-0 mt-1" size={24} />;

    if (!hasSubject && !hasVerb) {
      title = "Good start!";
      message =
        "Try placing a subject (who or what the sentence is about) and a verb (the action).";
    } else if (hasSubject && !hasVerb) {
      title = "Nice! You have a subject.";
      message =
        "Now add a verb - what does the subject do? Verbs are action words like 'runs', 'jumps', or 'thinks'.";
    } else if (!hasSubject && hasVerb) {
      title = "You have a verb!";
      message =
        "Great! Now add a subject - who or what is doing this action?";
    } else if (hasSubject && hasVerb) {
      title = "Almost there!";
      message = currentSentence.tier >= 3
        ? "You have the basics! For compound sentences, connect two complete thoughts with a conjunction like 'and' or 'because'."
        : "You have the core! Try adding modifiers (like 'the', 'quick', or 'beautifully') to make your sentence more descriptive.";
    }
  }

  return (
    <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg shadow-md p-6">
      <div className="flex items-start gap-3">
        {icon}
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-800 mb-2">{title}</h3>
          <p className="text-gray-700 text-sm mb-3">{message}</p>

          {currentSentence && (
            <div className="mt-3 pt-3 border-t border-gray-300">
              <p className="text-xs text-gray-600 mb-1">
                <strong>Learning:</strong> {currentSentence.teaches.join(', ')}
              </p>
              <p className="text-xs text-gray-600">
                <strong>Difficulty:</strong> Tier {currentSentence.tier} of 3
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
