/**
 * Toast.jsx — Reusable animated notification toast component
 *
 * @component Toast
 * @prop {string}   message   - The text to display inside the toast. Required.
 * @prop {string}   type      - Visual style of the toast. One of: 'success' | 'error' | 'warning' | 'info'. Required.
 * @prop {number}   duration  - Time in ms before the toast auto-dismisses. Pass 0 to disable auto-dismiss. Default: 3000.
 * @prop {function} onClose   - Optional callback called when the toast closes (auto or manual).
 * @prop {string}   position  - Screen corner to render from. One of: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'. Default: 'top-right'.
 */

import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./Toast.css";

// --- Icon map: one Unicode symbol per toast type ---
const ICONS = {
  success: "✓",
  error:   "✕",
  warning: "⚠",
  info:    "ℹ",
};

// --- Maps each position to its slide-in animation CSS class ---
const SLIDE_IN_CLASS = {
  "top-right":    "slide-in-right",
  "top-left":     "slide-in-left",
  "bottom-right": "slide-in-bottom-right",
  "bottom-left":  "slide-in-bottom-left",
};

/**
 * Toast
 * Renders a single animated notification toast.
 * Handles its own auto-dismiss timer and fade-out transition.
 */
const Toast = ({ message, type, duration, onClose, position }) => {
  // Controls whether fade-out animation class is applied before unmount
  const [isLeaving, setIsLeaving] = useState(false);

  /**
   * Triggers the fade-out animation, then calls onClose after it completes.
   * Used for both auto-dismiss and manual close.
   */
  const handleClose = () => {
    setIsLeaving(true);
    // Wait for the CSS fade-out animation (0.35s) to finish before notifying parent
    setTimeout(() => {
      if (onClose) onClose();
    }, 350);
  };

  // Auto-dismiss: start a timer when the component mounts.
  // When the duration expires, trigger the fade-out and notify the parent.
  useEffect(() => {
    // If duration is 0, the toast stays until manually closed — skip the timer
    if (duration === 0) return;

    const timer = setTimeout(() => {
      handleClose();
    }, duration);

    // Cleanup: cancel timer if component unmounts early (e.g. manual close)
    return () => clearTimeout(timer);
  }, [duration]);

  // Build class list: base + type + animation state
  const slideClass = SLIDE_IN_CLASS[position] || "slide-in-right";
  const className  = [
    "toast",
    type,
    isLeaving ? "fade-out" : slideClass,
  ].join(" ");

  return (
    <div className={className} role="alert" aria-live="assertive">
      {/* Type icon */}
      <span className="toast-icon" aria-hidden="true">
        {ICONS[type]}
      </span>

      {/* Message text */}
      <span className="toast-message">{message}</span>

      {/* Manual close button */}
      <button
        className="toast-close"
        onClick={handleClose}
        aria-label="Close notification"
      >
        ×
      </button>
    </div>
  );
};

Toast.propTypes = {
  message:  PropTypes.string.isRequired,
  type:     PropTypes.oneOf(["success", "error", "warning", "info"]).isRequired,
  duration: PropTypes.number,
  onClose:  PropTypes.func,
  position: PropTypes.oneOf(["top-right", "top-left", "bottom-right", "bottom-left"]),
};

Toast.defaultProps = {
  duration: 3000,
  onClose:  undefined,
  position: "top-right",
};

export default Toast;
