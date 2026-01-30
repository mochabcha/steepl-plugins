"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode, useEffect, useRef } from 'react';
import { BibleChapter } from '../domain/bible';


interface BibleDrawerContextType {
  openPassage: (reference: string, displayText?: string) => void;
  isOpen: boolean;
}

const BibleDrawerContext = createContext<BibleDrawerContextType | undefined>(undefined);

export function useBibleDrawer() {
  const context = useContext(BibleDrawerContext);
  if (!context) {
    throw new Error('useBibleDrawer must be used within BibleDrawerProvider');
  }
  return context;
}

interface BibleDrawerProviderProps {
  children: ReactNode;
}

export function BibleDrawerProvider({ children }: BibleDrawerProviderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [displayText, setDisplayText] = useState<string>('');
  const [chapter, setChapter] = useState<BibleChapter | null>(null);
  const [highlightedVerses, setHighlightedVerses] = useState<{start: number; end: number} | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [hasScrolled, setHasScrolled] = useState(false);
  const drawerBodyRef = useRef<HTMLDivElement>(null);
  
  // Cache for chapters to avoid redundant API calls
  const chapterCache = useRef<Map<string, BibleChapter>>(new Map());

  const fetchChapter = useCallback(async (chapterRef: string, verseStart?: number, verseEnd?: number) => {
    setIsLoading(true);
    setHasScrolled(false);
    
    // Check cache first
    const cached = chapterCache.current.get(chapterRef);
    if (cached) {
      setChapter(cached);
      setIsLoading(false);
      
      // Set highlighted verses
      if (verseStart) {
        setHighlightedVerses({
          start: verseStart,
          end: verseEnd || verseStart
        });
      } else {
        setHighlightedVerses(null);
      }
      return;
    }
    
    try {
      // Delegate to API which uses service layer
      const response = await fetch(`/api/bible/chapter?ref=${encodeURIComponent(chapterRef)}`);
      if (!response.ok) {
        const errorData = await response.json();
        console.error('Failed to fetch chapter:', errorData);
        throw new Error(errorData.error || 'Failed to fetch chapter');
      }
      const data = await response.json();
      
      // Cache the chapter
      chapterCache.current.set(chapterRef, data.chapter);
      setChapter(data.chapter);
      
      // Set highlighted verses
      if (verseStart) {
        setHighlightedVerses({
          start: verseStart,
          end: verseEnd || verseStart
        });
      } else {
        setHighlightedVerses(null);
      }
    } catch (error) {
      console.error('Error fetching Bible chapter:', error);
      setChapter(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const openPassage = useCallback(async (reference: string, displayTextOverride?: string) => {
    // Always open the drawer, even if reference is invalid
    setDisplayText(displayTextOverride || reference);
    setIsOpen(true);
    setIsLoading(true);
    
    try {
      // Use API to parse and fetch - delegates to service layer
      const response = await fetch(`/api/bible/passage?ref=${encodeURIComponent(reference)}`);
      if (!response.ok) {
        console.error('Invalid scripture reference:', reference);
        setChapter(null);
        setIsLoading(false);
        return;
      }
      
      const data = await response.json();
      const { chapter, displayRef, highlightedVerses } = data;
      
      // Update display text if not overridden
      if (!displayTextOverride) {
        setDisplayText(displayRef);
      }
      
      // Cache and set chapter
      chapterCache.current.set(chapter.bookCode + '.' + chapter.chapterNumber, chapter);
      setChapter(chapter);
      setHighlightedVerses(highlightedVerses || null);
    } catch (error) {
      console.error('Error opening passage:', error);
      setChapter(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const handleClose = useCallback(() => {
    setIsOpen(false);
    setHasScrolled(false);
  }, []);

  // Scroll to highlighted verse when chapter loads
  useEffect(() => {
    if (chapter && highlightedVerses && !hasScrolled && drawerBodyRef.current) {
      // Small delay to ensure DOM is rendered
      setTimeout(() => {
        const verseElement = drawerBodyRef.current?.querySelector(`[data-verse="${highlightedVerses.start}"]`);
        if (verseElement) {
          verseElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setHasScrolled(true);
        }
      }, 100);
    }
  }, [chapter, highlightedVerses, hasScrolled]);

  // Handle scroll to fade in other verses
  const handleScroll = useCallback(() => {
    if (highlightedVerses && drawerBodyRef.current) {
      const scrollTop = drawerBodyRef.current.scrollTop;
      if (scrollTop > 50) {
        setHighlightedVerses(null); // Fade in all verses
      }
    }
  }, [highlightedVerses]);

  // Drawer styles
  const backdropStyle: React.CSSProperties = {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(0,0,0,0.5)',
    zIndex: 1400,
    opacity: isOpen ? 1 : 0,
    visibility: isOpen ? 'visible' : 'hidden',
    transition: 'opacity 0.2s ease',
  };

  const drawerStyle: React.CSSProperties = {
    position: 'fixed',
    top: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    maxWidth: '28rem',
    backgroundColor: '#fff',
    zIndex: 1401,
    transform: isOpen ? 'translateX(0)' : 'translateX(100%)',
    transition: 'transform 0.3s ease',
    display: 'flex',
    flexDirection: 'column',
  };

  return (
    <BibleDrawerContext.Provider value={{ openPassage, isOpen }}>
      {children}
      
      {/* Backdrop */}
      <div style={backdropStyle} onClick={handleClose} />
      
      {/* Drawer */}
      <div style={drawerStyle}>
        <div style={{ padding: '1rem', borderBottom: '1px solid #e2e8f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{displayText || 'Loading...'}</h2>
          <button onClick={handleClose} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '1.5rem' }}>&times;</button>
        </div>

        <div ref={drawerBodyRef} onScroll={handleScroll} style={{ flex: 1, overflow: 'auto', padding: '1rem' }}>
          {isLoading ? (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <div style={{ marginBottom: '1rem' }}>Loading...</div>
              <p style={{ color: '#64748b' }}>Loading passage...</p>
            </div>
          ) : chapter ? (
            <div style={{ fontFamily: 'Georgia, serif' }}>
              {chapter.verses.map((verse) => {
                const isHighlighted = highlightedVerses && 
                  verse.number >= highlightedVerses.start && 
                  verse.number <= highlightedVerses.end;
                
                return (
                  <div
                    key={verse.number}
                    data-verse={verse.number}
                    style={{
                      marginBottom: '0.75rem',
                      color: isHighlighted ? '#1a202c' : '#64748b',
                      transition: 'color 0.3s ease',
                      lineHeight: '1.8',
                    }}
                  >
                    <span style={{ fontWeight: 'bold', color: '#6366f1', marginRight: '0.5rem' }}>
                      {verse.number}
                    </span>
                    <span>{verse.text}</span>
                  </div>
                );
              })}
              <p style={{ fontSize: '0.875rem', color: '#64748b', marginTop: '1.5rem' }}>
                New Living Translation (NLT)
              </p>
            </div>
          ) : (
            <div style={{ padding: '2rem', textAlign: 'center' }}>
              <p style={{ color: '#64748b', marginBottom: '0.5rem' }}>Unable to load passage</p>
              <p style={{ fontSize: '0.875rem', color: '#64748b' }}>
                The reference &ldquo;{displayText}&rdquo; could not be found or is invalid.
              </p>
            </div>
          )}
        </div>
      </div>
    </BibleDrawerContext.Provider>
  );
}
