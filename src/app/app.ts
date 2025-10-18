import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Nav } from "./layouts/nav/nav";
import { Footer } from "./layouts/footer/footer";
import { Auth } from './core/services/auth/auth';

@Component({
    selector: 'app-root',
    imports: [Nav, Footer, RouterOutlet],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App implements OnInit {

    auth: Auth = inject(Auth);
    ngOnInit() {
        // this.auth.getToken();
    }
    protected readonly title = signal('Note-App');
}
