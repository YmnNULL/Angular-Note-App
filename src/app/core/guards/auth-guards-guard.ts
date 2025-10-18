import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PlatForm } from '../services/plat-form';

export const authGuardsGuard: CanActivateFn = (route, state) => {
    const router: Router = inject(Router);
    const platForm: PlatForm = inject(PlatForm);

    if (platForm.checkPlatFormBrowser()) {
        if (localStorage.getItem("userToken")) {
            return true;
        }
        return router.createUrlTree(['login'])
    }


    return true;
};
