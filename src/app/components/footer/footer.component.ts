import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  template: `
    <footer class="footer">
      <div class="container footer-inner">
        <span>FindIt &mdash; Campus Lost &amp; Found Management System</span>
        <span>College Project</span>
      </div>
    </footer>
  `,
  styles: [`
    .footer {
      background-color: #ffffff;
      border-top: 1px solid var(--border-color);
      padding: 1rem 0;
      color: var(--text-muted);
      font-size: 0.85rem;
    }
    .footer-inner {
      display: flex;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 0.5rem;
    }
  `]
})
export class FooterComponent {}
