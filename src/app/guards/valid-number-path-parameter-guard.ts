import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const validNumberPathParameterGuard: CanActivateFn = (route, state) => {

    const router: Router = inject(Router);

    const id: string | null = route.paramMap.get("author-id");

    // allows only integer characters without decimals and/or signs
    if (id !== null && /^\d+$/.test(id)) {
        return true;
    }

    return router.createUrlTree(['/store']);
};
