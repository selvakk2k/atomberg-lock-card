import { css } from 'lit';

export const cardStyles = css`
  :host {
    display: block;
    --atomberg-accent: var(--primary-color, #f5a623);
    --card-accent: var(--atomberg-accent);
    --card-accent-rgb: 245, 166, 35;
    --card-on-accent: #121212;

    /* Surfaces - color-mix ensures deep contrast and purple tint inheritance in HA themes */
    --card-bg: var(--appliance-bg, var(--ha-card-background, var(--card-background-color, var(--lovelace-background, #1e1e24))));
    --card-surface: var(--appliance-surface, color-mix(in srgb, var(--primary-text-color, #fff) 10%, var(--ha-card-background, var(--card-background-color, #1e1e24))));
    --card-surface-hover: var(--appliance-surface-hover, color-mix(in srgb, var(--primary-text-color, #fff) 18%, var(--card-surface)));
    --card-border: var(--appliance-border, color-mix(in srgb, var(--primary-text-color, #fff) 24%, transparent));

    /* Text */
    --card-text: var(--appliance-text, var(--primary-text-color, #ffffff));
    --card-text-muted: var(--appliance-text-2, var(--secondary-text-color, #9e9e9e));
    --card-success: #4caf50;
    --card-locked: var(--card-accent);
    --card-unlocked: #4caf50;
  }

  /* ──────────────────────────────────────────────────────────
     Material You Token Layer (Activated via Config)
     ────────────────────────────────────────────────────────── */
  :host([theme="material_you"]) {
    --card-accent: var(--md-sys-color-primary, var(--atomberg-accent, #f5a623));
    --card-bg: var(--md-sys-color-surface-variant, var(--md-sys-color-surface, var(--ha-card-background, var(--card-background-color, #1e1e24))));
    --card-surface: var(--md-sys-color-surface, color-mix(in srgb, var(--primary-text-color, #fff) 10%, var(--ha-card-background, var(--card-background-color, #1e1e24))));
    --card-surface-hover: color-mix(in srgb, var(--md-sys-color-on-surface, var(--card-text)) 18%, var(--card-surface));
    --card-border: var(--md-sys-color-outline-variant, var(--md-sys-color-outline, color-mix(in srgb, var(--primary-text-color, #fff) 24%, transparent)));
    --card-text: var(--md-sys-color-on-surface, var(--primary-text-color, #ffffff));
    --card-text-muted: var(--md-sys-color-on-surface-variant, color-mix(in srgb, var(--primary-text-color, #fff) 75%, transparent));
    --card-on-accent: var(--md-sys-color-on-primary, #ffffff);
  }

  ha-card {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: var(--ha-card-border-radius, 16px);
    padding: 16px;
    box-shadow: var(--ha-card-box-shadow, 0 4px 20px rgba(0, 0, 0, 0.15));
    box-sizing: border-box;
    color: var(--card-text);
    overflow: hidden;
    position: relative;
    font-family: var(--paper-font-body1_-_font-family, inherit);
  }

  /* Google Home Layout Overrides (M3 Pill Shapes & Soft Radii) */
  ha-card.google-home {
    border-radius: 28px;
  }
  ha-card.google-home .pill-chip {
    border-radius: 9999px;
    padding: 8px 14px;
  }
  ha-card.google-home .btn-generate {
    border-radius: 28px;
    box-shadow: 0 4px 18px color-mix(in srgb, var(--card-accent) 45%, transparent);
  }
  ha-card.google-home .history-tab {
    border-radius: 9999px;
  }
  ha-card.google-home .history-item-card,
  ha-card.google-home .unlock-event-card {
    border-radius: 20px;
  }
  ha-card.google-home .filter-chip {
    border-radius: 9999px;
  }

  /* Classic Layout Overrides (Structured Crisp Segments & Square Radii) */
  ha-card.classic {
    border-radius: 16px;
  }
  ha-card.classic .pill-chip {
    border-radius: 8px;
    padding: 8px 10px;
  }
  ha-card.classic .btn-generate {
    border-radius: 12px;
  }
  ha-card.classic .history-tab {
    border-radius: 8px;
  }
  ha-card.classic .history-item-card,
  ha-card.classic .unlock-event-card {
    border-radius: 12px;
  }
  ha-card.classic .filter-chip {
    border-radius: 8px;
  }

  /* Header */
  .card-header {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    margin-bottom: 16px;
    gap: 12px;
  }

  .header-left {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
    flex: 1;
  }

  .device-title {
    font-size: 1.15rem;
    font-weight: 700;
    line-height: 1.25;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--card-text);
  }

  .device-subtitle-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    font-size: 0.8rem;
    color: var(--card-text-muted);
  }

  .status-state {
    font-weight: 700;
    letter-spacing: 0.5px;
  }
  .status-state.locked {
    color: var(--card-locked);
  }
  .status-state.unlocked {
    color: var(--card-unlocked);
  }
  .status-state.unavailable {
    color: var(--card-text-muted);
  }
  .status-state.jammed {
    color: var(--error-color, #ef5350);
  }

  .sep {
    opacity: 0.4;
  }

  .telemetry-item {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    font-weight: 500;
  }

  .telemetry-item.history-pill {
    cursor: pointer;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    padding: 2px 8px;
    border-radius: 9999px;
    font-weight: 600;
    color: var(--card-text);
    transition: all 0.2s ease;
  }
  .telemetry-item.history-pill:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .header-right {
    display: flex;
    align-items: center;
    flex-shrink: 0;
  }

  .battery-badge {
    display: flex;
    align-items: center;
    gap: 4px;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 4px 8px;
    border-radius: 12px;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
  }

  .battery-low {
    color: #f44336;
    border-color: #f44336;
  }

  .history-nav-btn {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 4px 10px;
    border-radius: 12px;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    cursor: pointer;
    color: var(--card-text);
    transition: all 0.2s ease;
  }

  .history-nav-btn:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .history-nav-btn ha-icon {
    --mdc-icon-size: 16px;
  }

  /* ── Classic Full View Hero Block (Squarish) ── */
  .lock-block {
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    border-radius: 16px;
    padding: 16px 18px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    margin: 4px 0 16px;
    cursor: pointer;
    user-select: none;
    transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .lock-block:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .lock-block-left {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
  }

  .lock-block-icon-btn {
    width: 44px;
    height: 44px;
    border-radius: 12px;
    border: 1px solid var(--card-border);
    background: var(--card-bg);
    color: var(--card-text);
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  .lock-block.locked .lock-block-icon-btn {
    background: color-mix(in srgb, var(--card-accent) 22%, var(--card-surface));
    color: var(--card-accent);
    border-color: var(--card-accent);
    box-shadow: 0 0 14px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }

  .lock-block.unlocked .lock-block-icon-btn {
    background: color-mix(in srgb, #4caf50 22%, var(--card-surface));
    color: #4caf50;
    border-color: #4caf50;
    box-shadow: 0 0 14px rgba(76, 175, 80, 0.35);
  }

  .lock-block-icon-btn ha-icon {
    --mdc-icon-size: 24px;
  }

  .lock-block-text {
    display: flex;
    flex-direction: column;
    gap: 2px;
    min-width: 0;
  }

  .lock-block-state {
    font-size: 1.25rem;
    font-weight: 800;
    letter-spacing: -0.3px;
    line-height: 1.2;
  }

  .lock-block.locked .lock-block-state {
    color: var(--card-accent);
  }

  .lock-block.unlocked .lock-block-state {
    color: #4caf50;
  }

  .lock-block.unavailable .lock-block-state,
  .lock-block.unavailable .lock-block-icon-btn {
    color: var(--card-text-muted);
    border-color: var(--card-border);
    box-shadow: none;
  }

  .lock-block.unavailable {
    opacity: 0.72;
    cursor: not-allowed;
  }

  .lock-block.jammed .lock-block-state,
  .lock-block.jammed .lock-block-icon-btn {
    color: var(--error-color, #ef5350);
    border-color: var(--error-color, #ef5350);
    box-shadow: 0 0 14px color-mix(in srgb, var(--error-color, #ef5350) 35%, transparent);
  }

  .lock-block-sub {
    font-size: 0.8rem;
    font-weight: 500;
    color: var(--card-text-muted);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .lock-block-toggle-btn {
    padding: 8px 14px;
    border-radius: 10px;
    border: 1px solid var(--card-border);
    background: var(--card-bg);
    color: var(--card-text);
    font-size: 0.82rem;
    font-weight: 700;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 6px;
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  .lock-block-toggle-btn:hover:not(:disabled) {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .lock-block-toggle-btn:disabled {
    opacity: 0.45;
    cursor: not-allowed;
  }

  .lock-block-toggle-btn ha-icon {
    --mdc-icon-size: 16px;
  }

  /* Hero Section (Google Home Round Dial) */
  .hero-container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 16px 0 20px;
    position: relative;
  }

  .lock-dial {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    user-select: none;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
    position: relative;
    border: 3px solid var(--card-border);
    background: var(--card-surface);
  }

  .lock-dial:hover {
    transform: scale(1.03);
    background: var(--card-surface-hover);
  }

  .lock-dial:active {
    transform: scale(0.97);
  }

  .lock-dial.locked {
    border-color: var(--card-locked);
    box-shadow: 0 0 24px color-mix(in srgb, var(--card-locked) 30%, transparent),
                inset 0 0 16px color-mix(in srgb, var(--card-locked) 15%, transparent);
  }

  .lock-dial.unlocked {
    border-color: var(--card-unlocked);
    box-shadow: 0 0 24px color-mix(in srgb, var(--card-unlocked) 35%, transparent),
                inset 0 0 16px color-mix(in srgb, var(--card-unlocked) 20%, transparent);
  }

  .lock-dial.unavailable {
    border-color: var(--card-border);
    box-shadow: none;
    opacity: 0.6;
    cursor: not-allowed;
  }

  .lock-dial.unavailable:hover,
  .lock-dial.unavailable:active {
    transform: none;
  }

  .lock-dial.jammed {
    border-color: var(--error-color, #ef5350);
    box-shadow: 0 0 24px color-mix(in srgb, var(--error-color, #ef5350) 35%, transparent),
                inset 0 0 16px color-mix(in srgb, var(--error-color, #ef5350) 18%, transparent);
  }

  .lock-dial ha-icon {
    --mdc-icon-size: 48px;
    transition: transform 0.3s ease;
  }

  .dial-status-label {
    margin-top: 12px;
    font-size: 1.25rem;
    font-weight: 700;
    letter-spacing: 0.5px;
    text-transform: uppercase;
  }

  .dial-subtext {
    font-size: 0.85rem;
    color: var(--card-text-muted);
    margin-top: 2px;
  }

  /* Section Dividers */
  .section-divider {
    height: 1px;
    background: var(--card-border);
    margin: 16px 0;
  }

  .section-title {
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.8px;
    color: var(--card-text-muted);
    margin-bottom: 12px;
    display: flex;
    align-items: center;
    gap: 6px;
  }

  /* Duration Segmented Pills */
  .pill-group {
    display: flex;
    gap: 6px;
    overflow-x: auto;
    padding-bottom: 4px;
    margin-bottom: 14px;
    scrollbar-width: none;
  }

  .pill-group::-webkit-scrollbar {
    display: none;
  }

  .pill-chip {
    flex: 1;
    min-width: 60px;
    padding: 8px 10px;
    border-radius: 12px;
    border: 1px solid var(--card-border);
    background: var(--card-surface);
    color: var(--card-text);
    font-size: 0.8rem;
    font-weight: 600;
    text-align: center;
    cursor: pointer;
    transition: all 0.2s ease;
    white-space: nowrap;
  }

  .pill-chip:hover {
    background: var(--card-surface-hover);
  }

  .pill-chip.selected {
    background: var(--card-accent);
    color: #121212;
    font-weight: 700;
    border-color: var(--card-accent);
    box-shadow: 0 2px 10px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }

  /* High-Contrast Generate Button */
  .btn-generate {
    width: 100%;
    padding: 12px 16px;
    border-radius: 14px;
    border: none;
    background: var(--card-accent);
    color: #121212;
    font-size: 0.95rem;
    font-weight: 700;
    letter-spacing: 0.3px;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    cursor: pointer;
    transition: all 0.2s ease;
    box-shadow: 0 4px 14px color-mix(in srgb, var(--card-accent) 35%, transparent);
  }

  .btn-generate ha-icon {
    --mdc-icon-size: 20px;
    color: #121212;
  }

  .btn-generate:hover {
    filter: brightness(1.08);
    transform: translateY(-1px);
  }

  .btn-generate:active {
    transform: translateY(1px);
  }

  .btn-generate:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }

  /* History Page Styles */
  .history-page-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 14px;
    padding-bottom: 10px;
    border-bottom: 1px solid var(--card-border);
  }

  .back-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
    font-size: 0.85rem;
    font-weight: 600;
    color: var(--card-text);
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    border-radius: 10px;
    padding: 6px 12px;
    transition: all 0.2s ease;
  }

  .back-btn:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .back-btn ha-icon {
    --mdc-icon-size: 18px;
  }

  .history-title {
    font-size: 1rem;
    font-weight: 700;
  }

  .history-count-badge {
    font-size: 0.75rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 10px;
    background: var(--card-surface);
    color: var(--card-text-muted);
    border: 1px solid var(--card-border);
  }

  /* History Main Tabs (Unlock Activity vs Generated PINs) */
  .history-main-tabs {
    display: flex;
    gap: 8px;
    margin-bottom: 14px;
    background: color-mix(in srgb, var(--card-surface) 60%, var(--card-bg));
    padding: 4px;
    border-radius: 12px;
    border: 1px solid var(--card-border);
  }

  ha-card.google-home .history-main-tabs {
    border-radius: 9999px;
  }

  .history-tab {
    flex: 1;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    padding: 8px 12px;
    font-size: 0.82rem;
    font-weight: 600;
    cursor: pointer;
    color: var(--card-text-muted);
    transition: all 0.2s ease;
    border-radius: 8px;
    user-select: none;
  }

  .history-tab:hover {
    color: var(--card-text);
    background: var(--card-surface-hover);
  }

  .history-tab.selected {
    background: var(--card-accent);
    color: #121212;
    font-weight: 700;
    box-shadow: 0 2px 8px color-mix(in srgb, var(--card-accent) 30%, transparent);
  }

  /* History Action Row & Sync Button */
  .history-actions-row {
    display: flex;
    justify-content: flex-end;
    margin-bottom: 10px;
  }

  .sync-history-btn {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    font-size: 0.8rem;
    font-weight: 600;
    padding: 6px 12px;
    border-radius: 10px;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    color: var(--card-text);
    cursor: pointer;
    transition: all 0.2s ease;
  }

  ha-card.google-home .sync-history-btn {
    border-radius: 9999px;
  }

  .sync-history-btn:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .sync-history-btn.syncing ha-icon,
  .compact-action-btn.syncing ha-icon {
    animation: spin 1s linear infinite;
  }

  @keyframes spin {
    100% {
      transform: rotate(360deg);
    }
  }

  /* Physical Unlock Event Card */
  .unlock-event-card {
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    display: flex;
    align-items: center;
    gap: 12px;
    transition: border-color 0.2s, background 0.2s;
  }

  .unlock-event-card:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .unlock-icon-box {
    width: 40px;
    height: 40px;
    border-radius: 12px;
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--card-accent);
    flex-shrink: 0;
  }

  ha-card.google-home .unlock-icon-box {
    border-radius: 50%;
  }

  .unlock-icon-box ha-icon {
    --mdc-icon-size: 22px;
  }

  .unlock-details {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }

  .unlock-title-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }

  .unlock-user-name {
    font-size: 0.9rem;
    font-weight: 700;
    color: var(--card-text);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .source-badge {
    font-size: 0.65rem;
    font-weight: 700;
    padding: 2px 6px;
    border-radius: 6px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    flex-shrink: 0;
  }

  .source-badge.ble {
    background: color-mix(in srgb, #2196f3 18%, transparent);
    color: #64b5f6;
    border: 1px solid color-mix(in srgb, #2196f3 30%, transparent);
  }

  .source-badge.cloud {
    background: color-mix(in srgb, var(--card-accent) 18%, transparent);
    color: var(--card-accent);
    border: 1px solid color-mix(in srgb, var(--card-accent) 30%, transparent);
  }

  .unlock-sub-row {
    display: flex;
    align-items: center;
    gap: 6px;
    font-size: 0.78rem;
    color: var(--card-text-muted);
  }

  .unlock-type-pill {
    font-weight: 600;
    color: var(--card-text);
  }

  .unlock-time {
    font-weight: 400;
  }

  .filter-group {
    display: flex;
    gap: 6px;
    margin-bottom: 12px;
  }

  .filter-chip {
    padding: 6px 12px;
    border-radius: 10px;
    font-size: 0.78rem;
    font-weight: 600;
    cursor: pointer;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    color: var(--card-text);
    transition: all 0.2s ease;
  }

  .filter-chip.selected {
    background: var(--card-accent);
    color: #121212;
    border-color: var(--card-accent);
    box-shadow: 0 2px 8px color-mix(in srgb, var(--card-accent) 30%, transparent);
  }

  .history-list {
    display: flex;
    flex-direction: column;
    gap: 10px;
    max-height: 420px;
    overflow-y: auto;
    padding-right: 2px;
  }

  .history-item-card {
    padding: 12px 14px;
    border-radius: 14px;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    display: flex;
    flex-direction: column;
    gap: 8px;
    transition: border-color 0.2s;
  }

  .history-item-card.is-active {
    border-color: color-mix(in srgb, var(--card-success) 40%, var(--card-border));
    background: color-mix(in srgb, var(--card-success) 8%, var(--card-surface));
  }

  .history-card-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .history-card-pin {
    font-family: 'Courier New', Courier, monospace;
    font-size: 1.3rem;
    font-weight: 800;
    letter-spacing: 3px;
    color: var(--card-text);
  }

  .status-tag {
    font-size: 0.72rem;
    font-weight: 700;
    padding: 3px 8px;
    border-radius: 8px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }

  .status-tag.active {
    color: var(--card-success);
    background: color-mix(in srgb, var(--card-success) 18%, transparent);
    border: 1px solid color-mix(in srgb, var(--card-success) 40%, transparent);
  }

  .status-tag.expired {
    color: var(--card-text-muted);
    background: rgba(128, 128, 128, 0.12);
  }

  .history-card-details {
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 0.78rem;
    color: var(--card-text-muted);
  }

  .history-card-actions {
    display: flex;
    gap: 6px;
    margin-top: 4px;
  }

  .history-action-btn {
    flex: 1;
    padding: 6px 10px;
    border-radius: 8px;
    border: 1px solid var(--card-border);
    background: var(--card-surface);
    color: var(--card-text);
    font-size: 0.75rem;
    font-weight: 600;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    cursor: pointer;
    transition: all 0.2s ease;
  }

  .history-action-btn:hover {
    background: var(--card-surface-hover);
  }

  .history-action-btn ha-icon {
    --mdc-icon-size: 14px;
  }

  .empty-history {
    padding: 32px 16px;
    text-align: center;
    color: var(--card-text-muted);
    font-size: 0.9rem;
  }

  /* Footer */
  .card-footer {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 16px;
    padding-top: 12px;
    border-top: 1px solid var(--card-border);
    font-size: 0.8rem;
    color: var(--card-text-muted);
  }

  .footer-status {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .status-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--card-success);
    box-shadow: 0 0 6px var(--card-success);
  }

  .status-dot.offline {
    background: var(--card-text-muted);
    box-shadow: none;
  }

  .status-dot.jammed {
    background: var(--error-color, #ef5350);
    box-shadow: 0 0 6px var(--error-color, #ef5350);
  }

  .toast {
    position: absolute;
    bottom: 20px;
    left: 50%;
    transform: translateX(-50%);
    background: #323232;
    color: #fff;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 0.85rem;
    font-weight: 600;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.3s ease;
    z-index: 10;
  }

  .toast.show {
    opacity: 1;
  }

  /* ── Collapse Button ── */
  .collapse-btn {
    width: 32px;
    height: 32px;
    border-radius: 50%;
    border: 1px solid var(--card-border);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--card-surface);
    color: var(--card-text-muted);
    transition: all 0.2s ease;
    outline: none;
  }

  .collapse-btn:hover {
    background: var(--card-surface-hover);
    color: var(--card-text);
  }

  .collapse-btn ha-icon {
    --mdc-icon-size: 18px;
  }

  /* ── Compact Card: Classic (Squarish) vs Google Home (Round) ── */
  ha-card.compact-card {
    padding: 14px 16px;
    display: flex;
    flex-direction: column;
    gap: 12px;
    cursor: pointer;
    user-select: none;
    transition: transform 0.15s ease, box-shadow 0.15s ease;
  }

  ha-card.compact-card.classic {
    border-radius: 16px;
    border: 1px solid var(--card-border);
    background: var(--card-bg);
  }

  ha-card.compact-card.classic .compact-icon-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid var(--card-border);
  }

  ha-card.compact-card.classic .compact-action-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid var(--card-border);
  }

  ha-card.compact-card.classic .compact-value {
    font-size: 2.2rem;
    font-weight: 800;
  }

  ha-card.compact-card.google-home {
    border-radius: 28px;
    border: none;
    box-shadow: none;
    background: var(--card-bg);
  }

  ha-card.compact-card.google-home .compact-icon-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
  }

  ha-card.compact-card.google-home .compact-action-btn {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: none;
  }

  ha-card.compact-card.google-home .compact-value {
    font-size: 2.4rem;
    font-weight: 400;
  }

  ha-card.compact-card:hover {
    box-shadow: 0 6px 24px rgba(0, 0, 0, 0.22);
  }

  .compact-header {
    display: flex;
    align-items: center;
    gap: 12px;
  }

  .compact-icon-btn {
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--card-surface);
    color: var(--card-text);
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  .compact-icon-btn.locked {
    background: color-mix(in srgb, var(--card-accent) 20%, var(--card-surface));
    color: var(--card-accent);
    border-color: var(--card-accent);
    box-shadow: 0 0 12px color-mix(in srgb, var(--card-accent) 30%, transparent);
  }

  .compact-icon-btn.unlocked {
    background: color-mix(in srgb, #4caf50 20%, var(--card-surface));
    color: #4caf50;
    border-color: #4caf50;
    box-shadow: 0 0 12px rgba(76, 175, 80, 0.3);
  }

  .compact-icon-btn.disabled {
    opacity: 0.4;
    cursor: not-allowed;
  }

  .compact-title-wrap {
    flex: 1;
    min-width: 0;
  }

  .compact-title {
    font-size: 1rem;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
    color: var(--card-text);
  }

  .compact-subtitle {
    font-size: 0.75rem;
    color: var(--card-text-muted);
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 2px;
  }

  .compact-chevron {
    color: var(--card-text-muted);
    opacity: 0.7;
    --mdc-icon-size: 22px;
    transition: transform 0.2s ease;
  }

  .compact-center {
    display: flex;
    align-items: center;
    justify-content: center;
    padding: 6px 0;
  }

  .compact-value {
    font-size: 2.2rem;
    font-weight: 800;
    letter-spacing: -0.5px;
    line-height: 1.1;
    text-align: center;
  }

  .compact-value.locked {
    color: var(--card-accent);
  }

  .compact-value.unlocked {
    color: #4caf50;
  }

  .compact-value.unavailable {
    color: var(--card-text-muted);
  }

  .compact-value.jammed {
    color: var(--error-color, #ef5350);
  }

  .compact-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    padding: 0 2px;
  }

  .compact-action-btn {
    width: 38px;
    height: 38px;
    border-radius: 10px;
    border: 1px solid var(--card-border);
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    background: var(--card-surface);
    color: var(--card-text);
    transition: all 0.2s ease;
    flex-shrink: 0;
  }

  .compact-action-btn:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .compact-action-btn ha-icon {
    --mdc-icon-size: 18px;
  }

  .compact-action-btn.generating {
    background: var(--card-accent);
    color: var(--card-on-accent);
    border-color: var(--card-accent);
    box-shadow: 0 0 12px color-mix(in srgb, var(--card-accent) 40%, transparent);
  }

  .compact-telemetry {
    font-size: 0.8rem;
    color: var(--card-text-muted);
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    flex: 1;
    text-align: center;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* ── Share Selector Modal ── */
  .share-modal-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(4px);
    -webkit-backdrop-filter: blur(4px);
    display: flex;
    align-items: center;
    justify-content: center;
    z-index: 100;
    padding: 14px;
    box-sizing: border-box;
  }

  .share-modal {
    background: var(--card-bg);
    border: 1px solid var(--card-border);
    border-radius: 18px;
    padding: 16px;
    width: 100%;
    max-width: 330px;
    box-shadow: 0 12px 36px rgba(0, 0, 0, 0.55);
    display: flex;
    flex-direction: column;
    gap: 12px;
    box-sizing: border-box;
  }

  .share-modal-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
  }

  .share-modal-title {
    font-size: 0.95rem;
    font-weight: 700;
    color: var(--card-text);
    display: flex;
    align-items: center;
    gap: 8px;
  }

  .share-modal-title ha-icon {
    color: var(--card-accent);
    --mdc-icon-size: 20px;
  }

  .share-close-btn {
    background: transparent;
    border: none;
    cursor: pointer;
    color: var(--card-text-muted);
    padding: 4px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
  }

  .share-close-btn:hover {
    color: var(--card-text);
  }

  .share-preview-box {
    font-size: 0.8rem;
    line-height: 1.35;
    background: var(--card-surface);
    border: 1px solid var(--card-border);
    border-radius: 10px;
    padding: 10px;
    color: var(--card-text-muted);
    user-select: text;
  }

  .share-target-list {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .share-target-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    padding: 10px 14px;
    border-radius: 12px;
    border: 1px solid var(--card-border);
    background: var(--card-surface);
    color: var(--card-text);
    font-size: 0.88rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s ease;
    text-align: left;
    outline: none;
  }

  .share-target-btn:hover {
    background: var(--card-surface-hover);
    border-color: var(--card-accent);
  }

  .share-target-btn.whatsapp ha-icon {
    color: #25d366;
  }

  .share-target-btn.sms ha-icon {
    color: #3b82f6;
  }

  .share-target-btn.system ha-icon {
    color: var(--card-accent);
  }

  .share-target-btn ha-icon {
    --mdc-icon-size: 20px;
  }
`;
