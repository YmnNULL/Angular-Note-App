import { Component, inject, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Auth } from '../../core/services/auth/auth';

@Component({
    selector: 'app-nav',
    imports: [RouterLink],
    templateUrl: './nav.html',
    styleUrl: './nav.css'
})
export class Nav implements OnInit {

    isLogin = signal<boolean>(false);
    private authServices: Auth = inject(Auth);
    private router: Router = inject(Router);

    ngOnInit(): void {
        this.checkLogin()
    }

    checkLogin() {

        this.authServices.userToken.subscribe(() => {
            if (this.authServices.userToken.getValue() === null) {
                this.isLogin.set(false);
            } else {
                this.isLogin.set(true);
            }
        })
    }


    logOut() {
        localStorage.removeItem("userToken");
        this.authServices.userToken.next(null);
        this.router.navigate(['login']);
    }
}
