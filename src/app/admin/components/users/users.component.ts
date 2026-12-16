import { Component, ChangeDetectionStrategy } from '@angular/core';
import { ListComponent } from './list/list.component';

@Component({
    selector: 'app-users',
    templateUrl: './users.component.html',
    styleUrls: ['./users.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    imports: [ListComponent]
})
export class UsersComponent {

}
