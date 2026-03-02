// 1. Welcome Banner Component
class WelcomeBanner extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    const name = this.getAttribute('name') || 'User';
    this.render(name);
  }

  render(name) {
    this.shadowRoot.innerHTML = `
      <style>
        :host {
          display: block;
          animation: fadeIn 1s ease-out;
        }
        .card {
          background: var(--glass-bg, rgba(255, 255, 255, 0.4));
          backdrop-filter: blur(20px);
          -webkit-backdrop-filter: blur(20px);
          border: 1px solid var(--glass-border, rgba(255, 255, 255, 0.5));
          border-radius: 32px;
          padding: 4rem 3rem;
          text-align: center;
          box-shadow: 0 20px 40px var(--card-shadow, rgba(0, 0, 0, 0.05));
          transition: all 0.5s ease;
        }
        h1 {
          font-family: 'Inter', sans-serif;
          font-size: 3.5rem;
          font-weight: 800;
          margin: 0 0 1rem 0;
          background: var(--title-gradient);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          letter-spacing: -0.05em;
          transition: background 0.5s ease;
        }
        p {
          color: var(--text-muted);
          font-size: 1.25rem;
          line-height: 1.6;
          margin: 0 0 2.5rem 0;
          transition: color 0.5s ease;
        }
        .btn {
          padding: 1.2rem 3rem;
          font-size: 1.1rem;
          font-weight: 600;
          color: white;
          background: var(--btn-gradient);
          border: none;
          border-radius: 16px;
          cursor: pointer;
          transition: all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          box-shadow: 0 10px 25px rgba(14, 165, 233, 0.2);
        }
        .btn:hover {
          transform: translateY(-4px) scale(1.02);
          filter: brightness(1.1);
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      </style>
      <div class="card">
        <h1>Hello, ${name}!</h1>
        <p>
          제미나수와 함께하는 하이브리드 바이브의 세계입니다.<br>
          원하시는 테마를 선택하여 가장 편안한 환경에서 창작해 보세요.
        </p>
        <button class="btn" id="start-btn">Let's Create</button>
      </div>
    `;
  }
}

// 2. Theme Toggle Component
class ThemeToggle extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this.theme = localStorage.getItem('theme') || 'light';
  }

  connectedCallback() {
    this.updateTheme();
    this.render();
  }

  toggle() {
    this.theme = this.theme === 'light' ? 'dark' : 'light';
    localStorage.setItem('theme', this.theme);
    this.updateTheme();
    this.render();
  }

  updateTheme() {
    if (this.theme === 'dark') {
      document.body.setAttribute('data-theme', 'dark');
    } else {
      document.body.removeAttribute('data-theme');
    }
  }

  render() {
    this.shadowRoot.innerHTML = `
      <style>
        .toggle-btn {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          border: 1px solid var(--glass-border);
          background: var(--glass-bg);
          backdrop-filter: blur(10px);
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          box-shadow: 0 8px 24px var(--card-shadow);
          color: var(--text-main);
        }
        .toggle-btn:hover {
          transform: scale(1.1) rotate(15deg);
        }
      </style>
      <button class="toggle-btn" title="Toggle Theme">
        ${this.theme === 'light' ? '🌙' : '☀️'}
      </button>
    `;
    this.shadowRoot.querySelector('button').addEventListener('click', () => this.toggle());
  }
}

customElements.define('welcome-banner', WelcomeBanner);
customElements.define('theme-toggle', ThemeToggle);
