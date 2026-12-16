import { Component, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ListComponent } from './list/list.component';
import { CreateRoleDialogComponent } from './create-role-dialog.component';

import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
@Component({
    selector: 'app-roles',
    templateUrl: './roles.component.html',
    styleUrls: ['./roles.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent, MatButtonModule, MatIcon]
})
export class RolesComponent {
  constructor(private dialog: MatDialog) { }

  @ViewChild(ListComponent) listComponents: ListComponent;
  openCreate() {
    this.dialog.open(CreateRoleDialogComponent, { width: '420px' }).afterClosed().subscribe(created => {
      if (created) this.listComponents.getAllRoles();
    });
  }
}
