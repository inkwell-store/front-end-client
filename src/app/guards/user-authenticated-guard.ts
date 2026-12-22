import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth-service';
import { inject } from '@angular/core';

export const userAuthenticatedGuard: CanActivateFn = (route, state) => {

    const authService: AuthService = inject(AuthService);
    const router = inject(Router);

    console.log("user authenticated:" + authService.isUserAuthenticated());

    if(authService.isUserAuthenticated()) {
        return router.createUrlTree(['/store']);
    }

    return true;

};
