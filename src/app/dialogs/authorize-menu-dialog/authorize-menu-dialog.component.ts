import { ChangeDetectorRef, Component, Inject, OnDestroy, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatDialogRef, MAT_DIALOG_DATA, MatDialogTitle, MatDialogContent, MatDialogActions, MatDialogClose } from '@angular/material/dialog';
import { BaseDialog } from '../base/basedialog';
import { RoleService } from 'src/app/services/common/models/role.service';
import { ListRole } from 'src/app/contracts/role/listrole';
import { MatSelectionList, MatListOption } from '@angular/material/list';
import { NgxSpinnerService } from 'ngx-spinner';
import { AuthorizationEndpointService } from 'src/app/services/common/models/authorization-endpoint.service';
import { SpinnerType } from 'src/app/base/base.component';
import { CdkScrollable } from '@angular/cdk/scrolling';
import { MatBadge } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';

import { MatIcon } from '@angular/material/icon';
@Component({
    selector: 'app-authorize-menu-dialog',
    templateUrl: './authorize-menu-dialog.component.html',
    styleUrls: ['./authorize-menu-dialog.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatDialogTitle, CdkScrollable, MatDialogContent, MatBadge, MatSelectionList, MatListOption, MatDialogActions, MatDialogClose, MatButtonModule, MatIcon]
})
export class AuthorizeMenuDialogComponent extends BaseDialog<AuthorizeMenuDialogComponent> implements OnInit {
  constructor(dialogRef: MatDialogRef<AuthorizeMenuDialogComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any, private roleService: RoleService,
    private authorizationEndpointService: AuthorizationEndpointService, private spinner: NgxSpinnerService,
    private cdr: ChangeDetectorRef) {
    super(dialogRef);
  }
  roles: { datas: ListRole[], totalRoleCount: number };
  assignedRoles: Array<string>;
  listRoles: { name: string, selected: boolean }[];
  async ngOnInit() {
    //assigned Roles from api
    this.assignedRoles = await this.authorizationEndpointService.getRolesToEndpoint(this.data.code, this.data.menuName);
    this.roles = await this.roleService.getAllRoles(-1, -1);
    this.listRoles = this.roles.datas.map((r: any) => {
      return { name: r.name, selected: this.assignedRoles?.indexOf(r.name) > -1 }
    });
    this.cdr.detectChanges(); //Add this line after updating the listRoles
  }
  assignRoles(rolesComponent: MatSelectionList){
    const roles: string[] = rolesComponent.selectedOptions.selected.map( o => o._unscopedContent.nativeElement.innerText);
    this.spinner.show(SpinnerType.BallSpinClockwise);
    this.authorizationEndpointService.assignRoleEndpoint(roles, this.data.code, this.data.menuName,
      () => { this.spinner.hide(SpinnerType.BallSpinClockwise)}, error => {} );
  }
}
export enum AuthorizeMenuState  { Yes, No }