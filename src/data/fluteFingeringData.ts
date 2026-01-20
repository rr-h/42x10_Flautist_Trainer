/**
 * Flute fingering data for concert flute (C foot)
 * 
 * Each fingering maps to a note and shows which keys should be pressed
 * Format: [thumb, index, middle, ring, pinky (left hand), index, middle, ring, pinky (right hand)]
 * 1 = pressed, 0 = open
 */

export interface NoteFingering {
  note: string;
  octave: number;
  fingering: number[];
  description?: string;
}

// Concert flute fingerings (C foot)
export const fluteFingeringChart: NoteFingering[] = [
  // Low register (octave 4)
  { note: 'C', octave: 4, fingering: [0, 1, 1, 1, 1, 1, 1, 1, 1], description: 'Low C' },
  { note: 'C#', octave: 4, fingering: [0, 1, 1, 1, 1, 1, 1, 1, 0], description: 'Low C#' },
  { note: 'D', octave: 4, fingering: [0, 1, 1, 1, 1, 1, 1, 0, 0], description: 'Low D' },
  { note: 'D#', octave: 4, fingering: [0, 1, 1, 1, 1, 1, 0, 0, 0], description: 'Low D#' },
  { note: 'E', octave: 4, fingering: [0, 1, 1, 1, 1, 0, 0, 0, 0], description: 'Low E' },
  { note: 'F', octave: 4, fingering: [0, 1, 1, 1, 0, 0, 0, 0, 0], description: 'F' },
  { note: 'F#', octave: 4, fingering: [0, 1, 1, 0, 0, 0, 0, 0, 0], description: 'F#' },
  { note: 'G', octave: 4, fingering: [0, 1, 0, 0, 0, 0, 0, 0, 0], description: 'G' },
  { note: 'G#', octave: 4, fingering: [0, 0, 1, 0, 0, 0, 0, 0, 0], description: 'G#' },
  { note: 'A', octave: 4, fingering: [0, 0, 0, 0, 0, 0, 0, 0, 0], description: 'A' },
  { note: 'A#', octave: 4, fingering: [0, 0, 0, 0, 0, 0, 0, 1, 0], description: 'A#' },
  { note: 'B', octave: 4, fingering: [1, 0, 0, 0, 0, 0, 0, 0, 0], description: 'B' },
  
  // Middle register (octave 5)
  { note: 'C', octave: 5, fingering: [1, 1, 1, 1, 1, 1, 1, 0, 0], description: 'Middle C' },
  { note: 'C#', octave: 5, fingering: [1, 1, 1, 1, 1, 1, 0, 0, 0], description: 'C#' },
  { note: 'D', octave: 5, fingering: [1, 1, 1, 1, 1, 0, 0, 0, 0], description: 'D' },
  { note: 'D#', octave: 5, fingering: [1, 1, 1, 1, 0, 0, 0, 0, 0], description: 'D#' },
  { note: 'E', octave: 5, fingering: [1, 1, 1, 0, 0, 0, 0, 0, 0], description: 'E' },
  { note: 'F', octave: 5, fingering: [1, 1, 0, 0, 0, 0, 0, 0, 0], description: 'F' },
  { note: 'F#', octave: 5, fingering: [1, 0, 1, 0, 0, 0, 0, 0, 0], description: 'F#' },
  { note: 'G', octave: 5, fingering: [1, 0, 0, 0, 0, 0, 0, 0, 0], description: 'G' },
  { note: 'G#', octave: 5, fingering: [0, 1, 0, 0, 0, 0, 0, 0, 0], description: 'G#' },
  { note: 'A', octave: 5, fingering: [0, 0, 0, 0, 0, 0, 0, 0, 0], description: 'A' },
  { note: 'A#', octave: 5, fingering: [0, 0, 0, 0, 0, 0, 0, 1, 0], description: 'A#' },
  { note: 'B', octave: 5, fingering: [1, 0, 0, 0, 0, 0, 0, 0, 0], description: 'B' },
  
  // High register (octave 6)
  { note: 'C', octave: 6, fingering: [1, 1, 1, 1, 1, 0, 0, 0, 0], description: 'High C' },
  { note: 'C#', octave: 6, fingering: [1, 1, 1, 1, 0, 0, 0, 0, 0], description: 'High C#' },
  { note: 'D', octave: 6, fingering: [1, 1, 1, 0, 0, 0, 0, 0, 0], description: 'High D' },
  { note: 'D#', octave: 6, fingering: [1, 1, 0, 1, 0, 0, 0, 0, 0], description: 'High D#' },
  { note: 'E', octave: 6, fingering: [1, 1, 0, 0, 0, 0, 0, 0, 0], description: 'High E' },
  { note: 'F', octave: 6, fingering: [1, 0, 1, 0, 0, 0, 0, 0, 0], description: 'High F' },
  { note: 'F#', octave: 6, fingering: [1, 0, 0, 1, 0, 0, 0, 0, 0], description: 'High F#' },
  { note: 'G', octave: 6, fingering: [1, 0, 0, 0, 0, 0, 0, 0, 0], description: 'High G' },
];

/**
 * Get fingering for a specific note and octave
 */
export function getFingering(note: string, octave: number): NoteFingering | undefined {
  // Normalize note name (remove accidentals formatting differences)
  const normalizedNote = note.replace('♯', '#').replace('♭', 'b');
  
  return fluteFingeringChart.find(
    f => f.note === normalizedNote && f.octave === octave
  );
}

/**
 * Get all fingerings for display
 */
export function getAllFingerings(): NoteFingering[] {
  return fluteFingeringChart;
}
