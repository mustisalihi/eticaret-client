import { FlatTreeControl } from '@angular/cdk/tree';
import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { MatTreeFlattener, MatTreeFlatDataSource, MatTree, MatTreeNodeDef, MatTreeNode, MatTreeNodePadding, MatTreeNodeToggle } from '@angular/material/tree';
import { NgxSpinnerService } from 'ngx-spinner';
import { BaseComponent } from 'src/app/base/base.component';
import { AuthorizeMenuDialogComponent } from 'src/app/dialogs/authorize-menu-dialog/authorize-menu-dialog.component';
import { NotifyType, NotifyPosition, NotifyService } from 'src/app/services/admin/notify.service';
import { DialogService } from 'src/app/services/common/dialog.service';
import { ApplicationService } from 'src/app/services/common/models/application.service';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';

interface ITreeMenu { //modified
  name?: string,
  actions?: ITreeMenu[],
  code?: string,
  menuName?: string
}
interface ExampleFlatNode {
  expandable: boolean;
  name: string;
  level: number;
}

@Component({
    selector: 'app-authorize-menu',
    templateUrl: './authorize-menu.component.html',
    styleUrls: ['./authorize-menu.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [MatTree, MatTreeNodeDef, MatTreeNode, MatTreeNodePadding, MatTreeNodeToggle, MatIcon, MatButtonModule]
})
export class AuthorizeMenuComponent extends BaseComponent implements OnInit {
  constructor(spinner: NgxSpinnerService, private applicationService: ApplicationService,
    private dialogService: DialogService, private notify: NotifyService) {
    super(spinner)
  }
  async ngOnInit() {
    this.dataSource.data = (await this.applicationService.getAuthorizeDefinitionEndpoints())
      .map(m => {
        const treeMenu: ITreeMenu = { name: m.name, actions: m.actions.map(a => {
            const _treeMenu: ITreeMenu = {
              name: a.definition, code: a.code,
              menuName: m.name //send manuName to all endpoints
            };
            return _treeMenu; //the action inside the menu
        })};
      return treeMenu;
      });
  }
  treeControl = new FlatTreeControl<ExampleFlatNode>( node => node.level, node => node.expandable );
  treeFlattener = new MatTreeFlattener(
    (menu: ITreeMenu, level: number) => {
      return { expandable: menu.actions?.length > 0, name: menu.name, level: level, code: menu.code, menuName: menu.menuName };
    }, menu => menu.level, menu => menu.expandable, menu => menu.actions
  );
  dataSource = new MatTreeFlatDataSource(this.treeControl, this.treeFlattener);
  hasChild = (_: number, node: ExampleFlatNode) => node.expandable;
  
  assignRole(code: string, name: string, menuName: string) {
    this.dialogService.openDialog({
      componentType: AuthorizeMenuDialogComponent,
      data: { code: code, name: name, menuName: menuName },
      options: { width: "800px", height: "550px" },
      afterClosed: () => {
        this.notify.message("Role assigned successfully.",
        { messageType: NotifyType.Success, position: NotifyPosition.TopCenter });
      }
    });
  }
}