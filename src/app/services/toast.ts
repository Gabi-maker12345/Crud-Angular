import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  id: string;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
  duration: number;
}

export interface ConfirmOptions {
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  toasts$ = new BehaviorSubject<Toast[]>([]);

  private confirmResolver: ((value: boolean) => void) | null = null;
  confirm$ = new BehaviorSubject<ConfirmOptions | null>(null);

  show(message: string, type: Toast['type'] = 'info', duration = 4000) {
    const id = Math.random().toString(36).slice(2);
    const toast: Toast = { id, message, type, duration };

    this.toasts$.next([...this.toasts$.value, toast]);
    setTimeout(() => this.dismiss(id), duration);
  }

  success(message: string) { this.show(message, 'success'); }
  error(message: string)   { this.show(message, 'error'); }
  warning(message: string) { this.show(message, 'warning'); }
  info(message: string)    { this.show(message, 'info'); }

  dismiss(id: string) {
    this.toasts$.next(this.toasts$.value.filter(t => t.id !== id));
  }

  confirm(options: ConfirmOptions): Promise<boolean> {
    this.confirm$.next(options);
    return new Promise(resolve => {
      this.confirmResolver = resolve;
    });
  }

  resolveConfirm(value: boolean) {
    this.confirmResolver?.(value);
    this.confirmResolver = null;
    this.confirm$.next(null);
  }
}