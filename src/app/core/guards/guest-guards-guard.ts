import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatForm } from '../services/plat-form';

export const guestGuardsGuard: CanActivateFn = (route, state) => {
    const router: Router = inject(Router);
    const platForm: PlatForm = inject(PlatForm);

    if (platForm.checkPlatFormBrowser()) {
        if (localStorage.getItem("userToken") === null) {
            return true
        }
        return router.createUrlTree(['home'])
    }
    return true;
};
