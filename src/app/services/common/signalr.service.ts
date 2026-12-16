import { Injectable, Inject } from '@angular/core';
import { HubConnection, HubConnectionBuilder } from '@microsoft/signalr';

@Injectable({
  providedIn: 'root'
})
export class SignalrService {
  constructor(@Inject("baseSignalUrl") private baseSignalUrl: string) { }
  //start: returns a started hub connection
  start(hubUrl: string){
    const url = this.baseSignalUrl + hubUrl;
    //if hubConnection not exist or there is hubConnection(not null) and its state is disconnected.
    const builder: HubConnectionBuilder = new HubConnectionBuilder(); //generate hub
    //generate hub connection; withAutomaticReconnect() reconnects automatically
    const hubConnection: HubConnection = builder.withUrl(url).withAutomaticReconnect().build();
    hubConnection.start() //start connection
      .catch(() => setTimeout(() => this.start(hubUrl), 3000)); //if connection failed, try to reconnect after 3 seconds.
    return hubConnection;
  }
  //invoke: use it when a client needs to send a message to the other clients through SignalR
  invoke(hubUrl: string, procedureName: string, message: any, successCallBack?: (value) => void, errorCallBack?: (error) => void){
    this.start(hubUrl).invoke(procedureName, message) //invoke methodName/procedureName (ex: ProductAddedMessageAsync function) with message.
      .then(successCallBack)
      .catch(errorCallBack);
  }
  //on: handles the messages that come from the server in real time
  on(hubUrl: string, procedureName: string, callBack: (...message: any) => void){ //...message: any => message is an array. (params in c#)
    this.start(hubUrl).on(procedureName, callBack);
  }
}