import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import {
  MoreVertical,
  ChevronDown,
  Edit,
  RotateCcw,
  Lock,
  Bell,
  Archive,
  Trash2
} from 'lucide-react';

export const EventActionsDropdown = ({
  editTo,
  canReopen = false,
  canClose = false,
  isArchived = false,
  isNotifying = false,
  onReopen,
  onClose,
  onNotify,
  onArchive,
  onDelete
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [menuPos, setMenuPos] = useState({ top: 0, left: 0, openUpward: false });
  const triggerRef = useRef(null);
  const menuRef = useRef(null);

  const updatePosition = () => {
    if (!triggerRef.current) return;
    const rect = triggerRef.current.getBoundingClientRect();
    const menuWidth = 196;
    const estimatedHeight = 200;
    const spaceBelow = window.innerHeight - rect.bottom;
    const openUpward = spaceBelow < estimatedHeight && rect.top > estimatedHeight;

    setMenuPos({
      top: openUpward ? rect.top - 6 : rect.bottom + 6,
      left: Math.max(12, rect.right - menuWidth),
      openUpward
    });
  };

  const handleToggle = () => {
    if (!isOpen) {
      updatePosition();
      setIsOpen(true);
    } else {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (!isOpen) return;

    const handleClickOutside = (e) => {
      if (
        triggerRef.current?.contains(e.target) ||
        menuRef.current?.contains(e.target)
      ) {
        return;
      }
      setIsOpen(false);
    };

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setIsOpen(false);
    };

    const handleScroll = () => {
      setIsOpen(false);
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    window.addEventListener('scroll', handleScroll, true);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('scroll', handleScroll, true);
    };
  }, [isOpen]);

  const itemStyle = {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    width: '100%',
    padding: '9px 12px',
    fontSize: '13px',
    fontWeight: 500,
    color: '#334155',
    background: 'transparent',
    border: 'none',
    textAlign: 'left',
    textDecoration: 'none',
    cursor: 'pointer',
    borderRadius: '6px'
  };

  const runAction = (fn) => {
    setIsOpen(false);
    if (fn) fn();
  };

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        className="btn btn-outline btn-sm"
        style={{
          fontSize: '12px',
          padding: '5px 10px',
          display: 'inline-flex',
          alignItems: 'center',
          gap: '4px'
        }}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        title="Event actions"
      >
        <MoreVertical size={14} />
        <span>Actions</span>
        <ChevronDown size={13} />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            role="menu"
            style={{
              position: 'fixed',
              top: `${menuPos.top}px`,
              left: `${menuPos.left}px`,
              transform: menuPos.openUpward ? 'translateY(-100%)' : 'none',
              width: '196px',
              background: '#ffffff',
              border: '1px solid #e2e8f0',
              borderRadius: '10px',
              boxShadow: '0 10px 25px rgba(15, 23, 42, 0.14)',
              padding: '6px',
              zIndex: 9999,
              display: 'flex',
              flexDirection: 'column',
              gap: '2px'
            }}
          >
            <Link
              to={editTo}
              role="menuitem"
              style={itemStyle}
              onClick={() => setIsOpen(false)}
              onMouseEnter={(e) => { e.currentTarget.style.background = '#f8fafc'; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
            >
              <Edit size={14} color="#2563eb" />
              <span>Edit Event</span>
            </Link>

            {canReopen && onReopen && (
              <button
                type="button"
                role="menuitem"
                style={{ ...itemStyle, color: '#059669' }}
                onClick={() => runAction(onReopen)}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#ecfdf5'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <RotateCcw size={14} color="#059669" />
                <span>Reopen Event</span>
              </button>
            )}

            {canClose && onClose && (
              <button
                type="button"
                role="menuitem"
                style={{ ...itemStyle, color: '#d97706' }}
                onClick={() => runAction(onClose)}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#fffbeb'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <Lock size={14} color="#d97706" />
                <span>Close Applications</span>
              </button>
            )}

            {onNotify && (
              <button
                type="button"
                role="menuitem"
                disabled={isNotifying}
                style={{
                  ...itemStyle,
                  color: '#7c3aed',
                  opacity: isNotifying ? 0.6 : 1,
                  cursor: isNotifying ? 'not-allowed' : 'pointer'
                }}
                onClick={() => runAction(onNotify)}
                onMouseEnter={(e) => { if (!isNotifying) e.currentTarget.style.background = '#f5f3ff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <Bell size={14} color="#7c3aed" />
                <span>{isNotifying ? 'Sending Mail...' : 'Send Mail'}</span>
              </button>
            )}

            {!isArchived && onArchive && (
              <button
                type="button"
                role="menuitem"
                style={{ ...itemStyle, color: '#b45309' }}
                onClick={() => runAction(onArchive)}
                onMouseEnter={(e) => { e.currentTarget.style.background = '#fffbeb'; }}
                onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
              >
                <Archive size={14} color="#b45309" />
                <span>Archive Event</span>
              </button>
            )}

            {onDelete && (
              <>
                <div style={{ height: '1px', background: '#e2e8f0', margin: '4px 0' }} />
                <button
                  type="button"
                  role="menuitem"
                  style={{ ...itemStyle, color: '#dc2626' }}
                  onClick={() => runAction(onDelete)}
                  onMouseEnter={(e) => { e.currentTarget.style.background = '#fef2f2'; }}
                  onMouseLeave={(e) => { e.currentTarget.style.background = 'transparent'; }}
                >
                  <Trash2 size={14} color="#dc2626" />
                  <span>Delete Event</span>
                </button>
              </>
            )}
          </div>,
          document.body
        )}
    </>
  );
};

export default EventActionsDropdown;
