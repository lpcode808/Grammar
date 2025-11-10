# Sentence Playground

An interactive grammar learning tool that helps students understand sentence structure through visual Reed-Kellogg diagrams.

## Features

- **Drag-and-Drop Interface**: Intuitive word placement to build sentences
- **Live Diagramming**: Real-time Reed-Kellogg diagrams that update as you build
- **10 Curated Sentences**: Three tiers of complexity (Simple, Modified, Compound)
- **Contextual Help**: Explanations that guide you through the learning process
- **Visual Grammar**: Color-coded word types and interactive tooltips

## Getting Started

### Prerequisites

- Node.js 20 or higher
- npm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## How to Use

1. **Choose a Sentence**: Select from 10 curated sentences organized by difficulty
2. **Build Your Sentence**: Drag words from the Word Bank into the construction zones
3. **Watch the Diagram**: See the Reed-Kellogg diagram appear in real-time
4. **Learn Grammar**: Hover over words and zones to understand their grammatical role

## Sentence Tiers

### Tier 1: Simple Sentences
- Basic subject-verb structures
- 2-3 words
- Perfect for beginners

### Tier 2: Modified Sentences
- Adds adjectives, adverbs, and articles
- 5-8 words
- Learn about modifiers

### Tier 3: Compound Sentences
- Multiple clauses connected with conjunctions
- 8-12 words
- Understand complex sentence structure

## Technology Stack

- **React 18** - UI framework
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **@dnd-kit** - Drag and drop functionality
- **Zustand** - State management
- **Lucide React** - Icons

## Deployment

This project is configured to deploy automatically to GitHub Pages when changes are pushed to the main branch.

## License

MIT

## Contributing

Contributions are welcome! Feel free to open issues or submit pull requests.
