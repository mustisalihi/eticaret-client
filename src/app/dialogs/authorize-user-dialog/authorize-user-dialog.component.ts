import { ChangeDetectorRef, Component, Inject, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { BaseDialog } from '../base/basedialog';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { RoleService } from 'src/app/services/common/models/role.service';
import { NgxSpinnerService } from 'ngx-spinner';
import { ListRole } from 'src/app/contracts/role/listrole';
import { MatSelectionList, MatListOption } from '@angular/material/list';
import { SpinnerType } from 'src/app/base/base.component';
import { UserService } from 'src/app/services/common/models/user.service';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatButtonModule } from '@angular/material/button';

import { MatIcon } from '@angular/material/icon';
@Component({
    selector: 'app-authorize-user-dialog',
    templateUrl: './authorize-user-dialog.component.html',
    styleUrls: ['./authorize-user-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogTitle, CdkScrollable, MatDialogContent, MatSelectionList, MatListOption, MatDialogActions, MatDialogClose, MatButtonModule, MatIcon]
})
export class AuthorizeUserDialogComponent extends BaseDialog<AuthorizeUserDialogComponent> implements OnInit {
  constructor(dialogRef: MatDialogRef<AuthorizeUserDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private roleService: RoleService,
    private userService: UserService, private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef) {
    super(dialogRef);
  }
  roles: { datas: ListRole[], totalRoleCount: number };
  assignedRoles: Array<string>;
  listRoles: { name: string, selected: boolean }[];
  async ngOnInit() {
    this.spinner.show(SpinnerType.ballClipRotate);
    //assigned Roles from api
    this.assignedRoles = await this.userService.getRolesToUser(this.data, () => this.spinner.hide(SpinnerType.ballClipRotate));
    this.roles = await this.roleService.getAllRoles(-1, -1);
    this.listRoles = this.roles.datas.map((r: any) => {
      return { name: r.name, selected: this.assignedRoles?.indexOf(r.name) > -1 }
    });
    this.cdr.detectChanges(); //Add this line after updating the listRoles
  }
  assignRoles(rolesComponent: MatSelectionList){
    const roles: string[] = rolesComponent.selectedOptions.selected.map( o => o._unscopedContent.nativeElement.innerText);
    this.spinner.show(SpinnerType.BallSpinClockwise);
    this.userService.assignRoleToUser(this.data, roles,
      () => { this.spinner.hide(SpinnerType.BallSpinClockwise)}, error => {} );
  }
}