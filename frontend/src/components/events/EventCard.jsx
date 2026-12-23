import React from 'react';
import { Link } from 'react-router-dom';
import StatusBadge from '../common/StatusBadge';
import { Calendar, Clock, Users, ArrowRight, Building } from 'lucide-react';
import { formatDate, formatDateRange } from '../../utils/dateUtils';

export const EventCard = ({ event, linkTo, actionText = 'View Details' }) => {
  if (!event) return null;

  const capacityPercent = Math.min(
    100,
    Math.round(((event.approvedCount || 0) / (event.volunteerCapacity || 1)) * 100)
  );

  const isDeadlinePassed = new Date(event.applicationDeadline) < new Date();
  const capacityBarColor =
    capacityPercent >= 100
      ? '#7C3AED'
      : capacityPercent >= 85
        ? 'var(--color-accent)'
        : 'var(--color-primary)';

  return (
    <div
      className="card card-interactive"
      style={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        borderRadius: 'var(--radius-md)'
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '10px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          <span style={{
            fontSize: '11px',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.05em',
            color: 'var(--color-primary)',
            background: 'var(--color-primary-light)',
            padding: '4px 9px',
            borderRadius: 'var(--radius-sm)'
          }}>
            {event.eventLevel} Level
          </span>

          {event.eventType && (
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              color: '#7C3AED',
              background: '#F5F3FF',
              padding: '4px 9px',
              borderRadius: 'var(--radius-sm)'
            }}>
              {event.eventType}
            </span>
          )}

          {event.eventMode && (
            <span style={{
              fontSize: '11px',
              fontWeight: 600,
              color: event.eventMode.toLowerCase() === 'online' ? '#047857' : 'var(--color-accent-hover)',
              background: event.eventMode.toLowerCase() === 'online' ? '#ECFDF5' : 'var(--color-accent-light)',
              padding: '4px 9px',
              borderRadius: 'var(--radius-sm)',
              textTransform: 'capitalize'
            }}>
              {event.eventMode}
            </span>
          )}
        </div>
        <StatusBadge status={event.status} />
      </div>

      <h3 style={{
        fontFamily: 'var(--font-heading)',
        fontSize: '17px',
        fontWeight: 600,
        color: 'var(--color-text)',
        marginBottom: '8px',
        lineHeight: 1.35
      }}>
        {event.title}
      </h3>

      <p style={{
        fontSize: '13.5px',
        color: 'var(--color-text-muted)',
        lineHeight: 1.55,
        marginBottom: '16px',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        flex: 1
      }}>
        {event.description}
      </p>

      {/* Meta Info */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '18px', fontSize: '13px', color: 'var(--color-text)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Calendar size={15} color="#123E6A" style={{ flexShrink: 0 }} />
          <span>
            <strong>Date:</strong> {formatDateRange(event.eventDate, event.eventEndDate)}
            <span style={{
              marginLeft: '6px',
              fontSize: '11px',
              background: 'var(--color-bg)',
              padding: '2px 7px',
              borderRadius: 'var(--radius-sm)',
              fontWeight: 600,
              color: 'var(--color-text-muted)'
            }}>
              {event.eventDay || 1} {(event.eventDay || 1) === 1 ? 'Day' : 'Days'}
            </span>
          </span>
        </div>

        {event.organizer && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '12.5px', color: 'var(--color-text-muted)' }}>
            <Building size={14} color="#64748B" style={{ flexShrink: 0 }} />
            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              <strong>Organizer:</strong> {event.organizer}{event.subOrganizer ? ` (${event.subOrganizer})` : ''}
            </span>
          </div>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Clock size={15} color={isDeadlinePassed ? '#EF4444' : '#F47920'} style={{ flexShrink: 0 }} />
          <span>
            <strong>Deadline:</strong> {formatDate(event.applicationDeadline)}
            {isDeadlinePassed && <span style={{ color: '#DC2626', fontWeight: 600, marginLeft: '6px' }}>(Passed)</span>}
          </span>
        </div>

        {/* Capacity Bar */}
        <div style={{ marginTop: '4px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', marginBottom: '5px' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--color-text-muted)' }}>
              <Users size={14} color="#64748B" /> Capacity:
            </span>
            <span style={{ fontWeight: 600, color: 'var(--color-text)' }}>
              {event.approvedCount || 0} / {event.volunteerCapacity} Slots
            </span>
          </div>
          <div style={{ width: '100%', height: '6px', background: '#E2E8F0', borderRadius: 'var(--radius-full)', overflow: 'hidden' }}>
            <div
              style={{
                width: `${capacityPercent}%`,
                height: '100%',
                background: capacityBarColor,
                transition: 'width var(--transition-slow)'
              }}
            />
          </div>
        </div>
      </div>

      <Link
        to={linkTo}
        className="btn btn-outline btn-sm"
        style={{ width: '100%', display: 'flex', justifyContent: 'center', gap: '6px', marginTop: 'auto' }}
      >
        <span>{actionText}</span>
        <ArrowRight size={14} />
      </Link>
    </div>
  );
};

export default EventCard;
