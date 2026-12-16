import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class NotifyService {
  constructor(private snackBar: MatSnackBar) { }

  message(message: string, options: Partial<NotifyOptions>) {
    const o = { ...new NotifyOptions(), ...options };
    if (o.dismissOthers)
      this.snackBar.dismiss();
    const [vertical, horizontal] = o.position.split('-') as ['top' | 'bottom', 'left' | 'center' | 'right'];
    this.snackBar.open(message.replace(/<br\s*\/?>/gi, ' '), 'OK', {
      duration: Number(o.delay) * 1000,
      verticalPosition: vertical,
      horizontalPosition: horizontal,
      panelClass: ['notify', `notify-${o.messageType}`]
    });
  }
  dismiss() {
    this.snackBar.dismiss();
  }
}
export class NotifyOptions {
  messageType: NotifyType = NotifyType.Message;
  position: NotifyPosition = NotifyPosition.BottomRight;
  delay: number = 3;
  dismissOthers: boolean = false;
}
export enum NotifyType {
  Success = "success",
  Error = "error",
  Message = "message",
  Notify = "notify",
  Warning = "warning"
}
export enum NotifyPosition {
  TopCenter = "top-center",
  TopLeft = "top-left",
  TopRight = "top-right",
  BottomCenter = "bottom-center",
  BottomLeft = "bottom-left",
  BottomRight = "bottom-right"
}
