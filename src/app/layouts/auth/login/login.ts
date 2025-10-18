import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../../../core/services/auth/auth';
import { Router } from '@angular/router';

interface err {
    msg: string
}


@Component({
    selector: 'app-login',
    imports: [ReactiveFormsModule],
    templateUrl: './login.html',
    styleUrl: './login.css'
})
export class Login {

    router: Router = inject(Router);
    loginService: Auth = inject(Auth);
    error = signal<err | null>(null);

    login = new FormGroup({
        email: new FormControl(null, [
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ]),
        password: new FormControl(null, [
            Validators.required,
            Validators.pattern(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/),
        ])
    })

    onSubmit() {
        if (this.login.valid) {
            this.loginService.login(this.login.value).subscribe({
                next: (res) => {
                    localStorage.setItem("userToken", res.token);
                    this.loginService.setToken();
                    this.router.navigate(['home']);
                },
                error: (err) => {
                    this.error.set(err.error);
                }
            })
        }
    }

    ok() {
        this.login.reset();
        this.error.set(null);
    }

}
