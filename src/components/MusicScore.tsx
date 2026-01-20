import React, { useEffect, useRef } from 'react';
import { Renderer, Stave, StaveNote, Formatter, Accidental } from 'vexflow';
import type { ParsedNote } from '../utils/musicXMLParser';
import './MusicScore.css';

interface MusicScoreProps {
  notes: ParsedNote[];
  currentNoteIndex?: number;
}

const MusicScore: React.FC<MusicScoreProps> = ({ notes, currentNoteIndex = -1 }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useEffect(() => {
    if (!containerRef.current || notes.length === 0) {
      return;
    }
    
    // Clear previous rendering
    containerRef.current.innerHTML = '';
    
    try {
      const width = containerRef.current.clientWidth;
      const height = 200;
      
      // Create renderer
      const renderer = new Renderer(containerRef.current, Renderer.Backends.SVG);
      renderer.resize(width, height);
      const context = renderer.getContext();
      
      // Create stave
      const stave = new Stave(10, 40, width - 20);
      stave.addClef('treble');
      stave.setContext(context).draw();
      
      // Convert parsed notes to VexFlow notes
      const vexNotes: StaveNote[] = [];
      
      notes.forEach((note, index) => {
        // Determine duration - default to quarter note
        let duration = 'q';
        if (note.type) {
          const durationMap: Record<string, string> = {
            'whole': 'w',
            'half': 'h',
            'quarter': 'q',
            'eighth': '8',
            '16th': '16'
          };
          duration = durationMap[note.type] || 'q';
        }
        
        // Create key string (e.g., "c/4", "d/5")
        const key = `${note.step.toLowerCase()}/${note.octave}`;
        
        const staveNote = new StaveNote({
          keys: [key],
          duration: duration
        });
        
        // Add accidental if present
        if (note.alter === 1) {
          staveNote.addModifier(new Accidental('#'));
        } else if (note.alter === -1) {
          staveNote.addModifier(new Accidental('b'));
        }
        
        // Highlight current note
        if (index === currentNoteIndex) {
          staveNote.setStyle({
            fillStyle: '#4CAF50',
            strokeStyle: '#4CAF50'
          });
        }
        
        vexNotes.push(staveNote);
      });
      
      // Format and draw notes
      if (vexNotes.length > 0) {
        Formatter.FormatAndDraw(context, stave, vexNotes);
      }
    } catch (error) {
      console.error('Error rendering music score:', error);
    }
  }, [notes, currentNoteIndex]);
  
  return (
    <div className="music-score-container">
      <h2>Music Score</h2>
      <div ref={containerRef} className="music-score" />
    </div>
  );
};

export default MusicScore;
