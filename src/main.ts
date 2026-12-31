import { mount } from "svelte";
// The design system's tokens.css and components.css load as <link>s from
// public/v1/<theme>, exactly as other projects use them: see index.html and theme.ts.
// Custom components, each copied into apps with its own stylesheet.
import "../public/v1/custom/confirm-dialog/confirm-dialog.css";
import "../public/v1/custom/disclosure/disclosure.css";
import "../public/v1/custom/empty-state/empty-state.css";
import "../public/v1/custom/filter-chips/filter-chips.css";
import "../public/v1/custom/kbd/kbd.css";
import "../public/v1/custom/log-viewer/log-viewer.css";
import "../public/v1/custom/modal/modal.css";
import "../public/v1/custom/morph-button/morph-button.css";
import "../public/v1/custom/number-flow/number-flow.css";
import "../public/v1/custom/settings-card/settings-card.css";
import "../public/v1/custom/sliding-indicator/sliding-indicator.css";
import "../public/v1/custom/spinner/spinner.css";
import "../public/v1/custom/status-badge/status-badge.css";
import "../public/v1/custom/table/table.css";
import "../public/v1/custom/theme-toggle/theme-toggle.css";
// Gallery only: the ui-sdk docs' demo scaffolding, and the gallery's own chrome.
import "./gallery/demo.css";
import "./gallery/gallery.css";
import App from "./gallery/App.svelte";

mount(App, { target: document.getElementById("app")! });
