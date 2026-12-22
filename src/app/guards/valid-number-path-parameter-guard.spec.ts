import { TestBed } from '@angular/core/testing';
import { CanActivateFn } from '@angular/router';

import { validNumberPathParameterGuard } from './valid-number-path-parameter-guard';

describe('validNumberPathParameterGuard', () => {
    const executeGuard: CanActivateFn = (...guardParameters) =>
        TestBed.runInInjectionContext(() => validNumberPathParameterGuard(...guardParameters));

    beforeEach(() => {
        TestBed.configureTestingModule({});
    });

    it('should be created', () => {
        expect(executeGuard).toBeTruthy();
    });
});
