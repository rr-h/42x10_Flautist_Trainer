# 🎵 Flute Trainer - Interactive Flute Learning App

A production-ready web application that helps learners practice flute pieces by displaying sheet music with interactive fingering charts for concert flute (C foot).

## ✨ Features

- **MusicXML File Upload**: Drag-and-drop or browse to upload MusicXML files
- **Rendered Music Score**: Visual representation of the sheet music using VexFlow
- **Interactive Fingering Charts**: Concert flute (C foot) fingering diagrams for each note
- **Note-by-Note Practice**: Step through the piece one note at a time with Previous/Next navigation
- **Visual Feedback**: Current note is highlighted in both the score and fingering chart
- **Complete Fingering Overview**: View all fingerings used in the piece at a glance

## 🚀 Getting Started

### Prerequisites

- Node.js (version 18 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone https://github.com/rr-h/42x10_Flautist_Trainer.git
cd 42x10_Flautist_Trainer
```

2. Install dependencies:
```bash
npm install
```

### Development

Run the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173`

### Build for Production

Build the app for production:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

### Linting

Run the linter:
```bash
npm run lint
```

## 📖 Usage

1. **Upload a MusicXML File**: Click or drag-and-drop a `.xml` or `.musicxml` file
2. **View the Score**: The rendered music notation will appear
3. **Practice Notes**: Use the Previous/Next buttons to step through each note
4. **Learn Fingerings**: See the exact finger positions for each note
5. **Review All Fingerings**: Scroll down to see all fingerings used in the piece

### Sample File

A sample MusicXML file is included at `public/samples/simple-scale.xml` for testing.

## 🎼 Supported Note Range

The app includes fingering charts for concert flute (C foot) covering:
- **Low Register**: C4 to B4
- **Middle Register**: C5 to B5  
- **High Register**: C6 to G6

## 🛠️ Tech Stack

- **React 19** - UI framework
- **TypeScript** - Type-safe development
- **Vite** - Fast build tool and dev server
- **VexFlow** - Music notation rendering
- **MusicXML** - Standard music notation format

## 📁 Project Structure

```
src/
├── components/          # React components
│   ├── FileUpload.tsx   # File upload component
│   ├── MusicScore.tsx   # Score renderer
│   └── FingeringChart.tsx # Fingering display
├── data/                # Data files
│   └── fluteFingeringData.ts # Flute fingering charts
├── utils/               # Utility functions
│   └── musicXMLParser.ts # MusicXML parser
├── App.tsx              # Main app component
└── main.tsx             # App entry point
```

## 🎯 Future Enhancements

- Support for more instruments
- Metronome integration
- Progress tracking
- Multiple file management
- Print-friendly fingering charts
- Audio playback
- Practice statistics

## 📝 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 👥 Authors

- Built with ❤️ for music learners
