import React from 'react';
import type { NavSection } from './Header';

interface PagerTarget {
  section: NavSection;
  label: string;
}

interface PagePagerProps {
  prev?: PagerTarget;
  next?: PagerTarget;
  onNavigate: (section: NavSection) => void;
}

export const PagePager: React.FC<PagePagerProps> = ({ prev, next, onNavigate }) => {
  return (
    <nav className="page-pager" aria-label="Page navigation">
      <div className="page-pager-inner">
        {prev ? (
          <button
            type="button"
            className="pager-btn pager-btn-prev"
            onClick={() => onNavigate(prev.section)}
          >
            <span className="pager-kicker">PREVIOUS</span>
            <span className="pager-label">
              <span className="pager-arrow" aria-hidden="true">←</span>
              {prev.label}
            </span>
          </button>
        ) : (
          <span />
        )}

        {next ? (
          <button
            type="button"
            className="pager-btn pager-btn-next"
            onClick={() => onNavigate(next.section)}
          >
            <span className="pager-kicker">NEXT</span>
            <span className="pager-label">
              {next.label}
              <span className="pager-arrow" aria-hidden="true">→</span>
            </span>
          </button>
        ) : (
          <span />
        )}
      </div>
    </nav>
  );
};
