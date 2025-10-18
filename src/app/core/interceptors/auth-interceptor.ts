import { inject } from '@angular/core';
import { PlatForm } from './../services/plat-form';
import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

    const platForm: PlatForm = inject(PlatForm);
    if (platForm.checkPlatFormBrowser()) {

        let token = "3b8ny__" + localStorage.getItem("userToken");

        if (localStorage.getItem("userToken")) {
            req = req.clone({
                setHeaders: {
                    token: token
                }
            })
        }
    }
    return next(req);
};
