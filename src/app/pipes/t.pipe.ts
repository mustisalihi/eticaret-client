import { Pipe, PipeTransform } from '@angular/core';
import { I18nService } from '../services/common/i18n.service';

//impure on purpose: the text must change as soon as the language changes
@Pipe({
    name: 't', pure: false
})
export class TPipe implements PipeTransform {
  constructor(private i18n: I18nService) { }
  transform(key: string, params?: Record<string, string | number>): string {
    return this.i18n.t(key, params);
  }
}
