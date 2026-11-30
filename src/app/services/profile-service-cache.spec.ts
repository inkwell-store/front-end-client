import { TestBed } from '@angular/core/testing';

import { ProfileServiceCache } from './profile-service-cache';

describe('ProfileService', () => {
    let service: ProfileServiceCache;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(ProfileServiceCache);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
