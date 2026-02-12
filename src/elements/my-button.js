import { html, css } from 'lit';
import { Root } from '@a2ui/lit/ui';

export class MyButton extends Root {
  static properties = {
    label: { type: String },
    disabled: { type: Boolean }
  };

  static styles = [
    ...Root.styles,
    css`
    button {
      background-color: #6200ee;
      color: white;
      border: none;
      padding: 10px 20px;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    button:disabled {
      background-color: #ccc;
      cursor: not-allowed;
    }
    button:hover:not(:disabled) {
      background-color: #3700b3;
    }
  `];

  render() {
    return html`
      <button ?disabled=${this.disabled} @click=${this._onClick}>
        ${this.label || 'Default Button'}
      </button>
    `;
  }

  _onClick(e) {
    this.dispatchEvent(new CustomEvent('a2-click', {
      detail: { originalEvent: e },
      bubbles: true,
      composed: true
    }));
  }
}

customElements.define('my-button', MyButton);
