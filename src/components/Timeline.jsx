import React from "react";

export default function Timeline({ events }) {
  return (
    <div className="timeline">
      {events.map((event) => (
        <div className="timeline-item" key={event.title}>
          <div className="timeline-dot" />
          <div className="timeline-content">
            <div className="timeline-title">{event.title}</div>
            <div className="timeline-meta">{event.meta}</div>
            <div className="timeline-desc">{event.description}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

