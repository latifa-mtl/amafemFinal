import { Injectable } from '@angular/core';
import { Subject, Observable } from 'rxjs';

export interface ConfirmationConfig {
  title?: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
}

@Injectable({
  providedIn: 'root'
})
export class ConfirmationService {
  private confirmationSubject = new Subject<boolean>();
  private configSubject = new Subject<ConfirmationConfig>();

  config$ = this.configSubject.asObservable();

  confirm(config: ConfirmationConfig): Observable<boolean> {
    this.configSubject.next({
      title: config.title || 'Confirmation',
      message: config.message,
      confirmText: config.confirmText || 'Confirmer',
      cancelText: config.cancelText || 'Annuler'
    });

    return this.confirmationSubject.asObservable();
  }

  confirmAction(): void {
    this.confirmationSubject.next(true);
  }

  cancelAction(): void {
    this.confirmationSubject.next(false);
  }
}
