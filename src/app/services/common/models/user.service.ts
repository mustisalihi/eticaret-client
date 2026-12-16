import { Injectable } from '@angular/core';
import { HttpClientService } from '../http-client.service';
import { User } from 'src/app/entities/user';
import { Observable, firstValueFrom } from 'rxjs';
import { CreateUser } from 'src/app/contracts/users/createuser';
import { ListUser } from 'src/app/contracts/users/listuser';
import { CurrentUser } from 'src/app/contracts/users/currentuser';
import { OperationResult } from 'src/app/contracts/users/operationresult';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  constructor(private httpClientService: HttpClientService) { }

  async createUser(user: User): Promise<CreateUser>{//a User object is sent
    const observable: Observable<CreateUser | User> = this.httpClientService.post<CreateUser | User>
    ({ controller: "users" }, user);
    return await firstValueFrom(observable) as CreateUser;
  }
  async getCurrentUser(): Promise<CurrentUser> {
    return await firstValueFrom(this.httpClientService.get<CurrentUser>({ controller: "users", action: "me" }));
  }
  async updateProfile(fullname: string, email: string): Promise<OperationResult> {
    return await firstValueFrom(this.httpClientService.put<any>({ controller: "users", action: "me" }, { fullname, email })) as OperationResult;
  }
  async changePassword(currentPassword: string, newPassword: string): Promise<OperationResult> {
    return await firstValueFrom(this.httpClientService.put<any>({ controller: "users", action: "me/password" },
      { currentPassword, newPassword })) as OperationResult;
  }
  async updatePassword(userId: string, resetToken: string, password: string, confirmPassword: string, successCallBack?: () => void,
    errorCallBack?: (error) => void) {
      const observable: Observable<any> = this.httpClientService.post({
        controller: "users", action: "update-password"
      }, { userId: userId, resetToken: resetToken, password: password, confirmPassword: confirmPassword });
      const promiseData: Promise<any> = firstValueFrom(observable);
      promiseData.then(value => successCallBack()).catch(error => errorCallBack(error));
      await promiseData;
  }
  async getAllUsers(page: number = 0, size: number = 5, successCallBack: () => void = () => {},
  errorCallBack: (errorMessage: string) => void = () => {}): Promise<{ totalUsersCount: number; users: ListUser[] }> {
    const observable: Observable<{ totalUsersCount: number; users: ListUser[] }> = this.httpClientService.get({
      controller: "users", queryString: `page=${page}&size=${size}`
    });
    const promiseData = firstValueFrom(observable);
    promiseData.then(value => successCallBack()).catch(error => errorCallBack(error));
    return await promiseData;
  }
  async assignRoleToUser(id: string, roles: string[], successCallBack?: () => void, errorCallBack?: (error) => void) {
    const observable: Observable<any> = this.httpClientService.post({
      controller: "users", action: "assign-role-to-user" }, { userId: id, roles: roles });
    const promiseData = firstValueFrom(observable);
    promiseData.then(() => successCallBack()).catch(error => errorCallBack(error));
    await promiseData;
  }
  async getRolesToUser(userId: string, successCallBack?: () => void, errorCallBack?: (error) => void): Promise<string[]> {
    const observable: Observable<{ userRoles: string[] }> = this.httpClientService.get({
      controller: "users", action: "get-roles-to-user" }, userId);
    const promiseData = firstValueFrom(observable);
    promiseData.then(() => successCallBack()).catch(error => errorCallBack(error));
    return (await promiseData).userRoles;
  }
}
