// Reed-Kellogg diagram generation rules
export const generateDiagramElements = (placedWords) => {
  const elements = [];
  const baselineY = 100;
  const wordSpacing = 120;

  // Main baseline positions
  const positions = {
    subject: { x: 100, y: baselineY },
    verb: { x: 250, y: baselineY },
    object: { x: 400, y: baselineY },
  };

  // Draw main baseline
  elements.push({
    type: 'line',
    x1: 50,
    y1: baselineY,
    x2: 500,
    y2: baselineY,
    stroke: '#374151',
    strokeWidth: 2,
    id: 'baseline',
  });

  // Draw vertical separator between subject and verb
  if (placedWords.subject && placedWords.verb) {
    elements.push({
      type: 'line',
      x1: 175,
      y1: baselineY - 30,
      x2: 175,
      y2: baselineY + 5,
      stroke: '#374151',
      strokeWidth: 2,
      id: 'subject-verb-separator',
    });
  }

  // Draw vertical separator between verb and object
  if (placedWords.verb && placedWords.object) {
    elements.push({
      type: 'line',
      x1: 325,
      y1: baselineY - 20,
      x2: 325,
      y2: baselineY,
      stroke: '#374151',
      strokeWidth: 2,
      id: 'verb-object-separator',
    });
  }

  // Place subject
  if (placedWords.subject) {
    elements.push({
      type: 'text',
      x: positions.subject.x,
      y: positions.subject.y - 10,
      text: placedWords.subject.text,
      className: 'subject',
      id: 'subject-text',
      wordId: placedWords.subject.id,
    });

    // Subject modifiers (articles, adjectives)
    if (placedWords['subject-modifier']) {
      const modifier = placedWords['subject-modifier'];
      elements.push({
        type: 'line',
        x1: positions.subject.x - 20,
        y1: baselineY,
        x2: positions.subject.x - 35,
        y2: baselineY + 25,
        stroke: '#6B7280',
        strokeWidth: 1.5,
        id: 'subject-modifier-line',
      });
      elements.push({
        type: 'text',
        x: positions.subject.x - 40,
        y: baselineY + 40,
        text: modifier.text,
        className: 'modifier',
        id: 'subject-modifier-text',
        wordId: modifier.id,
        fontSize: 'small',
      });
    }
  }

  // Place verb
  if (placedWords.verb) {
    elements.push({
      type: 'text',
      x: positions.verb.x,
      y: positions.verb.y - 10,
      text: placedWords.verb.text,
      className: 'verb',
      id: 'verb-text',
      wordId: placedWords.verb.id,
    });

    // Verb modifiers (adverbs)
    if (placedWords['verb-modifier']) {
      const modifier = placedWords['verb-modifier'];
      elements.push({
        type: 'line',
        x1: positions.verb.x - 10,
        y1: baselineY,
        x2: positions.verb.x - 25,
        y2: baselineY + 25,
        stroke: '#6B7280',
        strokeWidth: 1.5,
        id: 'verb-modifier-line',
      });
      elements.push({
        type: 'text',
        x: positions.verb.x - 30,
        y: baselineY + 40,
        text: modifier.text,
        className: 'modifier',
        id: 'verb-modifier-text',
        wordId: modifier.id,
        fontSize: 'small',
      });
    }
  }

  // Place object
  if (placedWords.object) {
    elements.push({
      type: 'text',
      x: positions.object.x,
      y: positions.object.y - 10,
      text: placedWords.object.text,
      className: 'object',
      id: 'object-text',
      wordId: placedWords.object.id,
    });

    // Object modifiers
    if (placedWords['object-modifier']) {
      const modifier = placedWords['object-modifier'];
      elements.push({
        type: 'line',
        x1: positions.object.x - 20,
        y1: baselineY,
        x2: positions.object.x - 35,
        y2: baselineY + 25,
        stroke: '#6B7280',
        strokeWidth: 1.5,
        id: 'object-modifier-line',
      });
      elements.push({
        type: 'text',
        x: positions.object.x - 40,
        y: baselineY + 40,
        text: modifier.text,
        className: 'modifier',
        id: 'object-modifier-text',
        wordId: modifier.id,
        fontSize: 'small',
      });
    }
  }

  // Handle compound sentences
  if (placedWords.conjunction) {
    const conjunctionX = 550;
    const secondClauseOffset = 200;

    // Dotted line for compound structure
    elements.push({
      type: 'line',
      x1: 500,
      y1: baselineY,
      x2: 800,
      y2: baselineY,
      stroke: '#374151',
      strokeWidth: 2,
      strokeDasharray: '5,5',
      id: 'compound-baseline',
    });

    // Conjunction
    elements.push({
      type: 'text',
      x: conjunctionX,
      y: baselineY - 25,
      text: placedWords.conjunction.text,
      className: 'conjunction',
      id: 'conjunction-text',
      wordId: placedWords.conjunction.id,
      fontSize: 'small',
    });

    // Second clause - subject
    if (placedWords.subject2) {
      elements.push({
        type: 'text',
        x: positions.subject.x + secondClauseOffset,
        y: positions.subject.y - 10,
        text: placedWords.subject2.text,
        className: 'subject',
        id: 'subject2-text',
        wordId: placedWords.subject2.id,
      });
    }

    // Second clause - verb
    if (placedWords.verb2) {
      elements.push({
        type: 'line',
        x1: 375,
        y1: baselineY - 30,
        x2: 375,
        y2: baselineY + 5,
        stroke: '#374151',
        strokeWidth: 2,
        id: 'subject2-verb2-separator',
      });

      elements.push({
        type: 'text',
        x: positions.verb.x + secondClauseOffset,
        y: positions.verb.y - 10,
        text: placedWords.verb2.text,
        className: 'verb',
        id: 'verb2-text',
        wordId: placedWords.verb2.id,
      });
    }

    // Second clause - object
    if (placedWords.object2) {
      elements.push({
        type: 'line',
        x1: 525,
        y1: baselineY - 20,
        x2: 525,
        y2: baselineY,
        stroke: '#374151',
        strokeWidth: 2,
        id: 'verb2-object2-separator',
      });

      elements.push({
        type: 'text',
        x: positions.object.x + secondClauseOffset,
        y: positions.object.y - 10,
        text: placedWords.object2.text,
        className: 'object',
        id: 'object2-text',
        wordId: placedWords.object2.id,
      });
    }
  }

  return elements;
};

// Get explanation for a specific word placement
export const getWordExplanation = (word, zone) => {
  const explanations = {
    subject: {
      noun: `"${word.text}" is the subject - it tells us who or what the sentence is about.`,
    },
    verb: {
      verb: `"${word.text}" is the verb - it tells us what action is happening.`,
    },
    object: {
      noun: `"${word.text}" is the object - it receives the action of the verb.`,
    },
    'subject-modifier': {
      article: `"${word.text}" is an article that describes the subject.`,
      adjective: `"${word.text}" is an adjective that describes the subject.`,
    },
    'verb-modifier': {
      adverb: `"${word.text}" is an adverb that describes how the action happens.`,
    },
    'object-modifier': {
      article: `"${word.text}" is an article that describes the object.`,
      adjective: `"${word.text}" is an adjective that describes the object.`,
    },
    conjunction: {
      conjunction: `"${word.text}" is a conjunction that connects two parts of the sentence.`,
    },
  };

  return explanations[zone]?.[word.type] || `"${word.text}" is a ${word.type}.`;
};
