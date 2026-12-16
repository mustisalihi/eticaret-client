import { Component, EventEmitter, Output, ChangeDetectionStrategy } from '@angular/core';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { NgxSpinnerService } from 'ngx-spinner';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { RoleService } from 'src/app/services/common/models/role.service';
import { MatFormField, MatLabel } from '@angular/material/form-field';
import { MatInput } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
    selector: 'app-create',
    templateUrl: './create.component.html',
    styleUrls: ['./create.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatFormField, MatLabel, MatInput, MatButtonModule]
})
export class CreateComponent extends BaseComponent {
  constructor(spinner: NgxSpinnerService, private roleService: RoleService, private notify: NotifyService) { super(spinner) }
  @Output() createdRole: EventEmitter<string> = new EventEmitter();

  create(name: HTMLInputElement){
    this.showSpinner(SpinnerType.ballFall);
    this.roleService.createRole(name.value, () => {
      this.hideSpinner(SpinnerType.ballFall);
      this.notify.message("Role is successfully added",{dismissOthers: true, messageType: NotifyType.Success, position:NotifyPosition.TopCenter});
      this.createdRole.emit(name.value);
      }, (errorMessage: string) => {
        this.notify.message(errorMessage, { dismissOthers:true, messageType:NotifyType.Error, position:NotifyPosition.TopCenter});}
    );
  }
}