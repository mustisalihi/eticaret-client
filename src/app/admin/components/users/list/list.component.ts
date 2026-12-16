import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListUser } from 'src/app/contracts/users/listuser';
import { AuthorizeUserDialogComponent } from 'src/app/dialogs/authorize-user-dialog/authorize-user-dialog.component';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { DialogService } from 'src/app/services/common/dialog.service';
import { UserService } from 'src/app/services/common/models/user.service';
import { MatButtonModule } from '@angular/material/button';

import { MatIcon } from '@angular/material/icon';
import { MatTooltip } from '@angular/material/tooltip';
@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatPaginator, MatButtonModule, MatIcon, MatTooltip]
})
export class ListComponent extends BaseComponent {
  notifyService: any;
  constructor(spinner: NgxSpinnerService ,private userService : UserService,
    private notify: NotifyService, private dialogService: DialogService) { super(spinner) }
  displayedColumns: string[] = ['fullName', 'userName', 'email', 'twoFactorEnabled', 'role'];
  dataSource: MatTableDataSource<ListUser> = null;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  async getUsers(){
    this.showSpinner(SpinnerType.ballFall);
    const allUsers: {totalUsersCount: number, users: ListUser[]} = await this.userService.getAllUsers(
      this.paginator ? this.paginator.pageIndex : 0, this.paginator ? this.paginator.pageSize : 5, ()=>
      this.hideSpinner(SpinnerType.ballFall));
    this.dataSource = new MatTableDataSource<ListUser>(allUsers.users);
    this.paginator.length = allUsers.totalUsersCount;
  }
  async pageChanged(){ await this.getUsers(); }
  async ngOnInit() { await this.getUsers(); }
  
  assignRole(id: string) {
    this.dialogService.openDialog({
      componentType: AuthorizeUserDialogComponent, data: id, options: { width: "800px", height: "550px" },
      afterClosed: () => {
        this.notify.message("Roles assigned successfully.",
        { messageType: NotifyType.Success, position: NotifyPosition.TopRight });
      }
    });
  }
}