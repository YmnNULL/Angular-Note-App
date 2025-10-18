import { PlatForm } from './../plat-form';
import { jwtDecode } from "jwt-decode";
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserToken } from '../../interfaces/user-token';

@Injectable({
    providedIn: 'root'
})
export class Auth {

    constructor() {
        this.setToken();
    }
    private httpClient: HttpClient = inject(HttpClient);
    private platForm: PlatForm = inject(PlatForm);

    userToken: BehaviorSubject<UserToken | null> = new BehaviorSubject<UserToken | null>(null);

    signUp(obj: object): Observable<any> {
        return this.httpClient.post(`${environment.baseUrl}users/signUp`, obj)
    }
    login(obj: object): Observable<any> {
        return this.httpClient.post(`${environment.baseUrl}users/signIn`, obj)
    }

    setToken() {
        if (this.platForm.checkPlatFormBrowser())
            if (localStorage.getItem("userToken")) {
                this.userToken.next(jwtDecode(localStorage.getItem("userToken")!));
            }
    }

    logOut() {
        localStorage.removeItem("userToken");
    }

}
