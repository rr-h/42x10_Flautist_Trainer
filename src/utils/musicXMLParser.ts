/**
 * MusicXML Parser
 * Extracts notes in order from MusicXML files
 */

export interface ParsedNote {
  step: string; // C, D, E, F, G, A, B
  alter?: number; // -1 for flat, 1 for sharp
  octave: number;
  duration: number;
  type?: string; // whole, half, quarter, eighth, etc.
  displayName: string; // formatted name like "C#" or "Bb"
}

/**
 * Parse MusicXML content and extract notes
 */
export function parseMusicXML(xmlContent: string): ParsedNote[] {
  const parser = new DOMParser();
  const xmlDoc = parser.parseFromString(xmlContent, 'text/xml');
  
  // Check for parsing errors
  const parserError = xmlDoc.querySelector('parsererror');
  if (parserError) {
    throw new Error('Failed to parse MusicXML: Invalid XML format');
  }
  
  const notes: ParsedNote[] = [];
  const noteElements = xmlDoc.querySelectorAll('note');
  
  noteElements.forEach((noteElement) => {
    // Skip rest notes
    if (noteElement.querySelector('rest')) {
      return;
    }
    
    const pitchElement = noteElement.querySelector('pitch');
    if (!pitchElement) {
      return;
    }
    
    const stepElement = pitchElement.querySelector('step');
    const octaveElement = pitchElement.querySelector('octave');
    const alterElement = pitchElement.querySelector('alter');
    const durationElement = noteElement.querySelector('duration');
    const typeElement = noteElement.querySelector('type');
    
    if (!stepElement || !octaveElement) {
      return;
    }
    
    const step = stepElement.textContent || '';
    const octave = parseInt(octaveElement.textContent || '0', 10);
    const alter = alterElement ? parseInt(alterElement.textContent || '0', 10) : undefined;
    const duration = durationElement ? parseInt(durationElement.textContent || '0', 10) : 0;
    const type = typeElement?.textContent || undefined;
    
    // Create display name
    let displayName = step;
    if (alter === 1) {
      displayName += '#';
    } else if (alter === -1) {
      displayName += 'b';
    }
    
    notes.push({
      step,
      alter,
      octave,
      duration,
      type,
      displayName
    });
  });
  
  return notes;
}

/**
 * Validate if a file is a valid MusicXML file
 */
export function isValidMusicXML(content: string): boolean {
  try {
    const parser = new DOMParser();
    const xmlDoc = parser.parseFromString(content, 'text/xml');
    
    // Check for parsing errors
    const parserError = xmlDoc.querySelector('parsererror');
    if (parserError) {
      return false;
    }
    
    // Check for score-partwise or score-timewise root elements
    const isScorePartwise = xmlDoc.querySelector('score-partwise') !== null;
    const isScoreTimewise = xmlDoc.querySelector('score-timewise') !== null;
    
    return isScorePartwise || isScoreTimewise;
  } catch {
    return false;
  }
}

/**
 * Read file as text
 */
export function readFileAsText(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result;
      if (typeof result === 'string') {
        resolve(result);
      } else {
        reject(new Error('Failed to read file as text'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
}
