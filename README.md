# Picture Frame App

A React web application for combining portrait photos with picture frames.

## Technologies

- **React 18** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Mantine UI** - Component library
- **Tailwind CSS** - Utility-first CSS
- **React Router** - Routing
- **Zustand** - State management
- **react-i18next** - Internationalization (Vietnamese & English)

## Features

- Upload portrait image
- Upload frame image
- Automatically combine portrait with frame
- Preview combined result
- Download final image
- Bilingual support (Vietnamese/English)
- Drag and drop support

## Installation

```bash
# Install dependencies
yarn install
```

## Development

```bash
# Start dev server
yarn dev
```

The app will be available at `http://localhost:5173`

## Build

```bash
# Build for production
yarn build
```

## Usage

1. Click or drag to upload a portrait image
2. Click or drag to upload a frame image
3. The combined result will appear automatically
4. Click "Download Result" to save the final image
5. Click "Reset" to clear all images and start over

## Project Structure

```
src/
├── components/
│   ├── ImageUpload.tsx    # Image upload component
│   └── CanvasPreview.tsx  # Canvas for combining images
├── pages/
│   └── Home.tsx           # Main page
├── i18n.ts                # Internationalization config
├── store.ts               # Zustand state management
├── App.tsx                # Main app component
└── main.tsx               # Entry point
```

## License

MIT

import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
globalIgnores(['dist']),
{
files: ['**/*.{ts,tsx}'],
extends: [
// Other configs...
// Enable lint rules for React
reactX.configs['recommended-typescript'],
// Enable lint rules for React DOM
reactDom.configs.recommended,
],
languageOptions: {
parserOptions: {
project: ['./tsconfig.node.json', './tsconfig.app.json'],
tsconfigRootDir: import.meta.dirname,
},
// other options...
},
},
])

```

```
