import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ToastService, ConfirmOptions } from '../../services/toast';

@Component({
  selector: 'app-confirm-modal',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="overlay" *ngIf="options" (click)="cancel()">
      <div class="modal" (click)="$event.stopPropagation()">
        <div class="modal-icon" [class.danger]="options.danger">
          <svg *ngIf="options.danger" viewBox="0 0 20 20" fill="none">
            <path d="M10 2.5L18.333 17.5H1.667L10 2.5z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M10 8.333v3.334M10 13.333v.834" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          <svg *ngIf="!options.danger" viewBox="0 0 20 20" fill="none">
            <circle cx="10" cy="10" r="8.333" stroke="currentColor" stroke-width="1.5"/>
            <path d="M10 9.167v5M10 6.667v.833" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
        </div>
        <h3 class="modal-title">{{ options.title }}</h3>
        <p class="modal-message">{{ options.message }}</p>
        <div class="modal-actions">
          <button class="btn-cancel" (click)="cancel()">
            {{ options.cancelLabel || 'Cancelar' }}
          </button>
          <button class="btn-confirm" [class.danger]="options.danger" (click)="confirm()">
            {{ options.confirmLabel || 'Confirmar' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.75);
      backdrop-filter: blur(6px);
      z-index: 9998;
      display: flex; align-items: center; justify-content: center;
      padding: 24px;
      animation: fadeIn 0.2s ease;
    }

    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

    .modal {
      width: 100%; max-width: 380px;
      background: #13131a;
      border: 1px solid rgba(255,255,255,0.08);
      border-radius: 4px;
      padding: 36px 32px 28px;
      display: flex; flex-direction: column; align-items: center;
      text-align: center; gap: 12px;
      box-shadow: 0 40px 100px rgba(0,0,0,0.8);
      animation: modalIn 0.3s cubic-bezier(0.22,1,0.36,1);
    }

    @keyframes modalIn {
      from { opacity: 0; transform: scale(0.95) translateY(10px); }
      to   { opacity: 1; transform: scale(1) translateY(0); }
    }

    .modal-icon {
      width: 48px; height: 48px;
      border-radius: 50%;
      background: rgba(96,165,250,0.1);
      border: 1px solid rgba(96,165,250,0.2);
      display: flex; align-items: center; justify-content: center;
      color: #60a5fa; margin-bottom: 4px;
    }

    .modal-icon svg { width: 22px; height: 22px; }

    .modal-icon.danger {
      background: rgba(248,113,113,0.1);
      border-color: rgba(248,113,113,0.2);
      color: #f87171;
    }

    .modal-title {
      font-family: 'Cormorant Garamond', serif;
      font-size: 22px; font-weight: 600;
      color: #f5f0e8; margin: 0;
    }

    .modal-message {
      font-family: 'DM Sans', sans-serif;
      font-size: 13.5px; font-weight: 300;
      color: rgba(245,240,232,0.55);
      margin: 0; line-height: 1.5;
    }

    .modal-actions {
      display: flex; gap: 10px; margin-top: 8px; width: 100%;
    }

    .btn-cancel, .btn-confirm {
      flex: 1; padding: 11px;
      border-radius: 3px; border: none;
      font-family: 'DM Sans', sans-serif;
      font-size: 13px; font-weight: 500;
      cursor: pointer; transition: filter 0.15s, transform 0.15s;
    }

    .btn-cancel {
      background: rgba(255,255,255,0.05);
      border: 1px solid rgba(255,255,255,0.1);
      color: rgba(245,240,232,0.6);
    }
    .btn-cancel:hover { background: rgba(255,255,255,0.08); color: #f5f0e8; }

    .btn-confirm {
      background: linear-gradient(135deg, #d4af62, #b8943f);
      color: #0c0c0f;
    }
    .btn-confirm.danger {
      background: linear-gradient(135deg, #f87171, #dc2626);
      color: #fff;
    }
    .btn-confirm:hover { filter: brightness(1.1); transform: translateY(-1px); }
  `]
})
export class ConfirmModalComponent implements OnInit {
  options: ConfirmOptions | null = null;

  constructor(private toastService: ToastService) {}

  ngOnInit() {
    this.toastService.confirm$.subscribe(opts => {
      this.options = opts;
    });
  }

  confirm() { this.toastService.resolveConfirm(true); }
  cancel()  { this.toastService.resolveConfirm(false); }
}