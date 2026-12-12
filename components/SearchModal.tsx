'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { siteSearchData, SearchItem } from '@/data/search';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SearchModal({ isOpen, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchItem[]>(siteSearchData);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
      setResults(siteSearchData);
      setQuery('');
    } else {
      document.body.style.overflow = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setQuery(val);
    const q = val.toLowerCase().trim();
    if (!q) {
      setResults(siteSearchData);
      return;
    }
    const filtered = siteSearchData.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.category.toLowerCase().includes(q)
    );
    setResults(filtered);
  };

  if (!isOpen) return null;

  return (
    <div
      className="modal-backdrop active"
      role="dialog"
      aria-modal="true"
      aria-labelledby="searchModalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <h3 className="modal-title" id="searchModalTitle">
            Search Engineering Portfolio
          </h3>
          <button
            type="button"
            className="modal-close-btn"
            aria-label="Close search modal"
            onClick={onClose}
          >
            <svg style={{ width: 22, height: 22 }} fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="modal-body">
          <input
            ref={inputRef}
            type="text"
            className="form-input"
            placeholder="Search projects, services, articles, tech stack..."
            style={{ marginBottom: 20 }}
            value={query}
            onChange={handleSearch}
          />
          <div style={{ maxHeight: 340, overflowY: 'auto' }}>
            {results.length === 0 ? (
              <div style={{ padding: 24, textAlign: 'center', color: 'var(--text-dim)' }}>
                No matching results found
              </div>
            ) : (
              results.map((item, idx) => (
                <Link
                  key={idx}
                  href={item.url}
                  onClick={onClose}
                  className="search-result-item"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '14px 18px',
                    borderRadius: 8,
                    marginBottom: 6,
                    backgroundColor: 'rgba(255,255,255,0.03)',
                    border: '1px solid var(--border-subtle)',
                    color: 'var(--text-white)',
                    transition: 'all 0.2s',
                    textDecoration: 'none'
                  }}
                >
                  <div>
                    <span style={{ fontWeight: 700, fontSize: '0.95rem' }}>{item.title}</span>
                  </div>
                  <span
                    style={{
                      fontSize: '0.75rem',
                      textTransform: 'uppercase',
                      fontWeight: 800,
                      color: 'var(--color-primary-text, #1f2937)',
                      background: '#ffffff',
                      padding: '4px 10px',
                      borderRadius: 9999
                    }}
                  >
                    {item.category}
                  </span>
                </Link>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
