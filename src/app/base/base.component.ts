import { NgxSpinnerService } from 'ngx-spinner';

export class BaseComponent {
  constructor(private spinner: NgxSpinnerService) { }
  showSpinner(spinnerNameType: SpinnerType){
    this.spinner.show(spinnerNameType);
    setTimeout(() => this.hideSpinner(spinnerNameType), 1000); //auto hide after 1 second
  }
  hideSpinner(spinnerNameType: SpinnerType){
    this.spinner.hide(spinnerNameType, 1000);
  }
}
export enum SpinnerType {
BallSpinClockwise = "s1",
ballFall = "s2",
ballClipRotate = "s3"
}