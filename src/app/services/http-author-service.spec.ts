import { TestBed } from '@angular/core/testing';

import { HttpAuthorService } from './http-author-service';

describe('HttpAuthorService', () => {
    let service: HttpAuthorService;

    beforeEach(() => {
        TestBed.configureTestingModule({});
        service = TestBed.inject(HttpAuthorService);
    });

    it('should be created', () => {
        expect(service).toBeTruthy();
    });
});
