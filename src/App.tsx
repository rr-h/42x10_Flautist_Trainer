import { useState } from 'react'
import './App.css'
import FileUpload from './components/FileUpload'
import MusicScore from './components/MusicScore'
import FingeringChart from './components/FingeringChart'
import { parseMusicXML, readFileAsText, isValidMusicXML } from './utils/musicXMLParser'
import type { ParsedNote } from './utils/musicXMLParser'
import { getFingering } from './data/fluteFingeringData'
import type { NoteFingering } from './data/fluteFingeringData'

function App() {
  const [notes, setNotes] = useState<ParsedNote[]>([]);
  const [currentNoteIndex, setCurrentNoteIndex] = useState<number>(0);
  const [error, setError] = useState<string>('');
  const [fileName, setFileName] = useState<string>('');
  const [fingerings, setFingerings] = useState<(NoteFingering | undefined)[]>([]);

  const handleFileSelect = async (file: File) => {
    setError('');
    setFileName(file.name);
    
    try {
      const content = await readFileAsText(file);
      
      if (!isValidMusicXML(content)) {
        setError('Invalid MusicXML file. Please upload a valid .xml or .musicxml file.');
        return;
      }
      
      const parsedNotes = parseMusicXML(content);
      
      if (parsedNotes.length === 0) {
        setError('No notes found in the MusicXML file.');
        return;
      }
      
      setNotes(parsedNotes);
      setCurrentNoteIndex(0);
      
      // Get fingerings for all notes
      const noteFingerings = parsedNotes.map(note => 
        getFingering(note.displayName, note.octave)
      );
      setFingerings(noteFingerings);
      
    } catch (err) {
      setError(`Error parsing file: ${err instanceof Error ? err.message : 'Unknown error'}`);
    }
  };

  const handlePrevious = () => {
    if (currentNoteIndex > 0) {
      setCurrentNoteIndex(currentNoteIndex - 1);
    }
  };

  const handleNext = () => {
    if (currentNoteIndex < notes.length - 1) {
      setCurrentNoteIndex(currentNoteIndex + 1);
    }
  };

  const handleReset = () => {
    setNotes([]);
    setCurrentNoteIndex(0);
    setError('');
    setFileName('');
    setFingerings([]);
  };

  const currentFingering = fingerings[currentNoteIndex];

  return (
    <div className="app">
      <header className="app-header">
        <h1>🎵 Flute Trainer</h1>
        <p>Learn to play the flute with interactive fingering charts</p>
      </header>

      <main className="app-main">
        {notes.length === 0 ? (
          <FileUpload onFileSelect={handleFileSelect} />
        ) : (
          <>
            <div className="file-info">
              <span className="file-name">📄 {fileName}</span>
              <button onClick={handleReset} className="btn-reset">Upload New File</button>
            </div>

            <MusicScore notes={notes} currentNoteIndex={currentNoteIndex} />

            <div className="practice-section">
              <h2>Practice Notes ({currentNoteIndex + 1} of {notes.length})</h2>
              
              <div className="navigation-controls">
                <button 
                  onClick={handlePrevious} 
                  disabled={currentNoteIndex === 0}
                  className="btn-nav"
                >
                  ← Previous
                </button>
                <span className="note-indicator">
                  Note: <strong>{notes[currentNoteIndex].displayName}{notes[currentNoteIndex].octave}</strong>
                </span>
                <button 
                  onClick={handleNext} 
                  disabled={currentNoteIndex === notes.length - 1}
                  className="btn-nav"
                >
                  Next →
                </button>
              </div>

              {currentFingering ? (
                <FingeringChart fingering={currentFingering} isActive={true} />
              ) : (
                <div className="no-fingering">
                  <p>⚠️ No fingering chart available for {notes[currentNoteIndex].displayName}{notes[currentNoteIndex].octave}</p>
                  <p className="hint">This note may be outside the standard flute range.</p>
                </div>
              )}
            </div>

            <div className="all-fingerings-section">
              <h2>All Fingerings in This Piece</h2>
              <div className="fingerings-grid">
                {fingerings.map((fingering, index) => 
                  fingering ? (
                    <FingeringChart 
                      key={index} 
                      fingering={fingering} 
                      isActive={index === currentNoteIndex}
                    />
                  ) : null
                )}
              </div>
            </div>
          </>
        )}

        {error && (
          <div className="error-message">
            <strong>Error:</strong> {error}
          </div>
        )}
      </main>

      <footer className="app-footer">
        <p>Built with React, TypeScript, and VexFlow</p>
      </footer>
    </div>
  );
}

export default App
