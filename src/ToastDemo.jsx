/**
 * ToastDemo.jsx — Demonstration component for the Toast notification system
 *
 * Renders buttons to trigger all 4 toast types (success, error, warning, info).
 * Also allows changing the position and testing duration=0 (manual dismiss only).
 *
 * Usage: Drop <ToastDemo /> anywhere in your app to test the Toast component.
 */

import React, { useState } from "react";
import Toast from "./Toast";
import "./Toast.css";

/**
 * Each active toast is stored as an object in state:
 * { id, message, type, duration, position }
 * A unique id lets us render and remove individual toasts independently.
 */
const ToastDemo = () => {
  const [toasts, setToasts]     = useState([]);
  const [position, setPosition] = useState("top-right");

  /**
   * Adds a new toast to the list.
   * Uses Date.now() as a simple unique id.
   */
  const showToast = (type, duration = 3000) => {
    const messages = {
      success: "Changes saved successfully!",
      error:   "Something went wrong. Please try again.",
      warning: "Your session will expire soon.",
      info:    "A new update is available.",
    };

    const newToast = {
      id:       Date.now(),
      message:  messages[type],
      type,
      duration,
      position,
    };

    setToasts((prev) => [...prev, newToast]);
  };

  /**
   * Removes a toast by its id.
   * Called via the Toast component's onClose prop.
   */
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="toast-demo">
      <h1>Toast Notification Demo</h1>

      {/* Position selector */}
      <div className="toast-demo-position">
        <label htmlFor="position-select">Position</label>
        <select
          id="position-select"
          value={position}
          onChange={(e) => setPosition(e.target.value)}
        >
          <option value="top-right">Top Right</option>
          <option value="top-left">Top Left</option>
          <option value="bottom-right">Bottom Right</option>
          <option value="bottom-left">Bottom Left</option>
        </select>
      </div>

      {/* Trigger buttons — one per toast type */}
      <div className="toast-demo-grid">
        <button className="btn-success" onClick={() => showToast("success")}>
          ✓ Success
        </button>
        <button className="btn-error" onClick={() => showToast("error")}>
          ✕ Error
        </button>
        <button className="btn-warning" onClick={() => showToast("warning")}>
          ⚠ Warning
        </button>
        <button className="btn-info" onClick={() => showToast("info")}>
          ℹ Info
        </button>
      </div>

      {/* Persistent toast (duration=0) — stays until manually closed */}
      <div className="toast-demo-grid">
        <button
          className="btn-info"
          onClick={() => showToast("info", 0)}
          style={{ opacity: 0.75 }}
        >
          Persistent (no auto-dismiss)
        </button>
      </div>

      {/* Render active toasts — grouped by position */}
      {["top-right", "top-left", "bottom-right", "bottom-left"].map((pos) => {
        const positionToasts = toasts.filter((t) => t.position === pos);
        if (positionToasts.length === 0) return null;

        return (
          <div key={pos} className={`toast-container ${pos}`}>
            {positionToasts.map((toast) => (
              <Toast
                key={toast.id}
                message={toast.message}
                type={toast.type}
                duration={toast.duration}
                position={toast.position}
                onClose={() => removeToast(toast.id)}
              />
            ))}
          </div>
        );
      })}
    </div>
  );
};

export default ToastDemo;
