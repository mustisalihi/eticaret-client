import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatPaginator } from '@angular/material/paginator';
import { MatTableDataSource, MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow } from '@angular/material/table';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent, SpinnerType } from 'src/app/base/base.component';
import { ListRole } from 'src/app/contracts/role/listrole';
import { RoleService } from 'src/app/services/common/models/role.service';
import { DeleteDirective } from '../../../../directives/admin/delete.directive';

@Component({
    selector: 'app-list',
    templateUrl: './list.component.html',
    styleUrls: ['./list.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatTable, MatColumnDef, MatHeaderCellDef, MatHeaderCell, MatCellDef, MatCell, DeleteDirective, MatHeaderRowDef, MatHeaderRow, MatRowDef, MatRow, MatPaginator]
})
export class ListComponent extends BaseComponent {
  constructor(spinner: NgxSpinnerService ,private roleService : RoleService) { super(spinner) }
  displayedColumns: string[] = ['name', 'delete'];
  dataSource: MatTableDataSource<ListRole> = null;
  @ViewChild(MatPaginator) paginator: MatPaginator;

  async getAllRoles(){
    this.showSpinner(SpinnerType.ballFall);
    const AllRoles: {totalRoleCount: number, datas: ListRole[]} = await this.roleService.getAllRoles(this.paginator ? this.paginator.pageIndex : 0,
      this.paginator ? this.paginator.pageSize : 5, ()=> this.hideSpinner(SpinnerType.ballFall));
    this.dataSource = new MatTableDataSource<ListRole>(AllRoles.datas);
    this.paginator.length = AllRoles.totalRoleCount;
  }
  async pageChanged(){ await this.getAllRoles() }
  async ngOnInit() { await this.getAllRoles() }
}