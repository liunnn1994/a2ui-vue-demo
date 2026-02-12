import { html, css } from 'lit';
import { Root } from '@a2ui/lit/ui';

export class MyCard extends Root {
  static properties = {
    title: { type: String },
    items: { type: Array } // The nested components
  };

  static styles = [
    ...Root.styles,
    css`
      .card {
        border: 1px solid #ddd;
        border-radius: 12px;
        padding: 20px;
        margin: 16px 0;
        box-shadow: 0 4px 6px rgba(0,0,0,0.05);
        background: #fff;
      }
      h3 {
        margin-top: 0;
        margin-bottom: 16px;
        color: #2c3e50;
        border-bottom: 1px solid #eee;
        padding-bottom: 8px;
        font-size: 1.2em;
      }
    `
  ];

  render() {
    return html`
      <div class="card">
        ${this.title ? html`<h3>${this.title}</h3>` : ''}
        
        <!-- Recursively render children using a2ui-root -->
        <!-- We must propagate enableCustomElements to allow children to be custom too -->
        <a2ui-root
          .childComponents=${this.items || []}
          .enableCustomElements=${true}
        ></a2ui-root>
      </div>
    `;
  }
}

if (!customElements.get('my-card')) {
  customElements.define('my-card', MyCard);
}
