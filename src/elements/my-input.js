import { html, css } from 'lit';
import { Root } from '@a2ui/lit/ui';

export class MyInput extends Root {
  static properties = {
    value: { type: String },
    placeholder: { type: String },
    label: { type: String }
  };

  static styles = [
    ...Root.styles,
    css`
    :host {
      display: block;
      margin: 10px 0;
    }
    .input-container {
      display: flex;
      flex-direction: column;
    }
    label {
      margin-bottom: 5px;
      font-weight: bold;
      color: #333;
    }
    input {
      padding: 8px;
      border: 1px solid #ccc;
      border-radius: 4px;
      font-size: 16px;
    }
    input:focus {
      outline: none;
      border-color: #6200ee;
    }
  `];

  render() {
    return html`
      <div class="input-container">
        ${this.label ? html`<label>${this.label}</label>` : ''}
        <input 
          type="text" 
          .value=${this.value || ''} 
          placeholder=${this.placeholder || ''}
          @input=${this._onInput}
        />
      </div>
    `;
  }

  _onInput(e) {
    this.value = e.target.value;
    this.dispatchEvent(new CustomEvent('a2-change', {
      detail: { value: this.value },
      bubbles: true,
      composed: true
    }));
  }
}

if (!customElements.get('my-input')) {
  customElements.define('my-input', MyInput);
}
