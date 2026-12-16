import { Directive, ElementRef, EventEmitter, HostListener, Input, Output, Renderer2 } from '@angular/core';
import { HttpClientService } from 'src/app/services/common/http-client.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { SpinnerType } from 'src/app/base/base.component';
import { DeleteDialogComponent, DeleteState } from 'src/app/dialogs/delete-dialog/delete-dialog.component';
import { NotifyType, NotifyService } from './../../services/admin/notify.service';
import { NotifyPosition } from 'src/app/services/admin/notify.service';
import { HttpErrorResponse } from '@angular/common/http';
import { DialogService } from 'src/app/services/common/dialog.service';

@Directive({ selector: '[appDelete]' //the directive adds the delete button to the element it is used on
 })
export class DeleteDirective {
  constructor(private element: ElementRef, _renderer: Renderer2, private httpClientService: HttpClientService,
    private spinner: NgxSpinnerService, private notifyService: NotifyService, private dialogService: DialogService) {
    const btn = _renderer.createElement("button");
    btn.setAttribute("type", "button");
    btn.setAttribute("class", "icon-action danger");
    btn.setAttribute("title", "Delete");
    btn.setAttribute("aria-label", "Delete");
    const icon = _renderer.createElement("span");
    icon.setAttribute("class", "material-icons");
    icon.setAttribute("aria-hidden", "true");
    icon.textContent = "delete";
    _renderer.appendChild(btn, icon);
    _renderer.appendChild(element.nativeElement, btn);
  }
  @Input() id: string;
  @Input() controller: string;
  @Output() callback: EventEmitter<any> = new EventEmitter();//update automatically
  @HostListener("click")//when the directive is clicked, the following function will be executed
  async onclick(){ // Get product name from table
    const Name = this.element.nativeElement.parentElement.querySelector('td:first-child').textContent;
    this.dialogService.openDialog({
      componentType: DeleteDialogComponent,
      data: { state: DeleteState.Yes, name: Name },
      afterClosed: async () => {
        this.spinner.show(SpinnerType.ballFall);
        const td: HTMLTableCellElement = this.element.nativeElement;
        this.httpClientService.delete({ controller: this.controller }, this.id).subscribe( data => {
          const row = td.parentElement as HTMLElement;
          row.animate([{ opacity: 1, transform: 'none' }, { opacity: 0, transform: 'translateX(24px)' }], { duration: 350, easing: 'ease-in', fill: 'forwards' }).finished.then(() => {
            this.callback.emit();
            this.notifyService.message(
              `${this.controller == 'roles' ? 'Role' : (this.controller == 'users' ? 'User' : 'Product')} is successfully deleted.`,
              {dismissOthers: true, messageType: NotifyType.Success, position: NotifyPosition.TopCenter})
          });
        }, ( errorResponse: HttpErrorResponse) => {
          this.spinner.hide(SpinnerType.ballFall);
          this.notifyService.message(
            `An error occured while deleting the ${this.controller == 'roles' ? 'Role' : (this.controller == 'users' ? 'User' : 'Product')}`,
            {dismissOthers: true, messageType: NotifyType.Error, position: NotifyPosition.TopCenter}
            );
          }
        );
      }
    });
  }
}