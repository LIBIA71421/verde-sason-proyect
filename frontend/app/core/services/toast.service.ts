import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export type ToastType = 'success' | 'error' | 'info';

export interface ToastMessage {
  text: string;
  type: ToastType;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toastSubject = new BehaviorSubject<ToastMessage | null>(null);
  toast$ = this.toastSubject.asObservable();

  show(text: string, type: ToastType = 'info', durationMs = 2500): void {
    this.toastSubject.next({ text, type });
    setTimeout(() => {
      if (this.toastSubject.value?.text === text) {
        this.toastSubject.next(null);
      }
    }, durationMs);
  }

  success(text: string): void {
    this.show(text, 'success');
  }

  error(text: string): void {
    this.show(text, 'error', 3200);
  }

  clear(): void {
    this.toastSubject.next(null);
  }
}

