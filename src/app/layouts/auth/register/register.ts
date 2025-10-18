import { Component, inject, signal } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Auth } from '../../../core/services/auth/auth';

interface err {
    msg: string
}
@Component({
    selector: 'app-register',
    imports: [ReactiveFormsModule],
    templateUrl: './register.html',
    styleUrl: './register.css'
})
export class Register {

    router: Router = inject(Router);
    registerService: Auth = inject(Auth);
    error = signal<err | null>(null);

    register = new FormGroup({
        name: new FormControl(null, [
            Validators.required,
            Validators.minLength(3)
        ]),
        email: new FormControl(null, [
            Validators.required,
            Validators.pattern(/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/),
        ]),
        age: new FormControl(null, [
            Validators.required,
            Validators.pattern(/^([2-9]|[1-9][0-9]|1[01][0-9]|120)$/),
        ]),
        phone: new FormControl(null, [
            Validators.required,
            Validators.pattern(/^(?:\+20|0)?1[0-2,5][0-9]{8}$/),
        ]),
        password: new FormControl(null, [
            Validators.required,
            Validators.pattern(/(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/),
        ])
    })

    onSubmit() {
        if (this.register.valid) {
            this.registerService.signUp(this.register.value).subscribe({
                next: () => {

                    this.registerService.login({
                        email: this.register.get("email")?.value,
                        password: this.register.get("password")?.value
                    }).subscribe({
                        next: (res) => {
                            localStorage.setItem("userToken", res.token);
                            this.registerService.setToken();
                            this.router.navigate(['home']);
                        }
                    })
                },
                error: (err) => {
                    console.log(err);

                    this.error.set(err.error);
                }
            })
        }
    }

    ok() {
        this.register.reset();
        this.error.set(null);
    }
}
