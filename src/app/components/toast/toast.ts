import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, Toast } from '../../services/toast';

@Component({
  selector: 'app-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="toast-container">
      <div
        *ngFor="let toast of toasts"
        class="toast"
        [class.toast-success]="toast.type === 'success'"
        [class.toast-error]="toast.type === 'error'"
        [class.toast-warning]="toast.type === 'warning'"
        [class.toast-info]="toast.type === 'info'"
      >
        <div class="toast-icon">
          <!-- Success -->
          <svg *ngIf="toast.type === 'success'" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.333" stroke="currentColor" stroke-width="1.5"/>
            <path d="M6.667 10l2.5 2.5 4.166-5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
          <!-- Error -->
          <svg *ngIf="toast.type === 'error'" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.333" stroke="currentColor" stroke-width="1.5"/>
            <path d="M12.5 7.5l-5 5M7.5 7.5l5 5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <!-- Warning -->
          <svg *ngIf="toast.type === 'warning'" viewBox="0 0 20 20" fill="none">
            <path d="M10 2.5L18.333 17.5H1.667L10 2.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M10 8.333v3.334M10 13.333v.834" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <!-- Info -->
          <svg *ngIf="toast.type === 'info'" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.333" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 9.167v5M10 6.667v.833" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <span class="toast-message">{{ toast.message }}</span>
        <button class="toast-close" (click)="dismiss(toast.id)">
          <svg viewBox="0 0 20 20" fill="none">
            <path d="M14 6L6 14M6 6l8 8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </button>
        <div class="toast-progress" [style.animation-duration]="toast.duration + 'ms'"></div>
      </div>
    </div>
  `,
  styles: [`
    .toast-container {
      position: fixed;
      top: 24px;
      right: 24px;
      z-index: 9999;
      display: flex;
      flex-direction: column;
      gap: 10px;
      pointer-events: none;
    }

    .toast {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 14px 16px;
      min-width: 300px;
      max-width: 420px;
      background: #13131a;
      border-radius: 4px;
      border: 1px solid rgba(255,255,255,0.08);
      box-shadow: 0 8px 32px rgba(0,0,0,0.5);
      pointer-events: all;
      position: relative;
      overflow: hidden;
      animation: toastIn 0.3s cubic-bezier(0.22,1,0.36,1);
    }

    @keyframes toastIn {
      from { opacity: 0; transform: translateX(20px); }
      to   { opacity: 1; transform: translateX(0); }
    }

    .toast-icon {
      width: 20px;
      height: 20px;
      flex-shrink: 0;
    }

    .toast-icon svg {
      width: 100%;
      height: 100%;
    }

    .toast-message {
      flex: 1;
      font-family: 'DM Sans', sans-serif;
      font-size: 13.5px;
      font-weight: 300;
      color: #f5f0e8;
      line-height: 1.4;
    }

    .toast-close {
      width: 24px;
      height: 24px;
      background: none;
      border: none;
      cursor: pointer;
      color: rgba(245,240,232,0.35);
      display: flex;
      align-items: center;
      justify-content: center;
      border-radius: 3px;
      transition: color 0.15s, background 0.15s;
      flex-shrink: 0;
      padding: 0;
    }

    .toast-close svg { width: 14px; height: 14px; }
    .toast-close:hover { color: #f5f0e8; background: rgba(255,255,255,0.07); }

    .toast-progress {
      position: absolute;
      bottom: 0;
      left: 0;
      height: 2px;
      width: 100%;
      animation: progress linear forwards;
      transform-origin: left;
    }

    @keyframes progress {
      from { transform: scaleX(1); }
      to   { transform: scaleX(0); }
    }

    /* Types */
    .toast-success { border-left: 3px solid #4ade80; }
    .toast-success .toast-icon { color: #4ade80; }
    .toast-success .toast-progress { background: #4ade80; }

    .toast-error { border-left: 3px solid #f87171; }
    .toast-error .toast-icon { color: #f87171; }
    .toast-error .toast-progress { background: #f87171; }

    .toast-warning { border-left: 3px solid #d4af62; }
    .toast-warning .toast-icon { color: #d4af62; }
    .toast-warning .toast-progress { background: #d4af62; }

    .toast-info { border-left: 3px solid #60a5fa; }
    .toast-info .toast-icon { color: #60a5fa; }
    .toast-info .toast-progress { background: #60a5fa; }
  `]
})
export class ToastComponent implements OnInit {
  toasts: Toast[] = [];

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.toasts$.subscribe(toasts => {
      this.toasts = toasts;
    });
  }

  dismiss(id: string) {
    this.toastService.dismiss(id);
  }
}