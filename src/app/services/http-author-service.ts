import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { environment } from '../../environments/environment';
import { ResourceEnum } from '../enums/ResourceEnum';
import { Observable } from 'rxjs';
import { AuthorDetails } from '../models/author-models';

@Service()
export class HttpAuthorService {

    private readonly http: HttpClient =  inject(HttpClient);

    private readonly BASE_URL: string = `${environment.httpApiUrl}/${ResourceEnum.AUTHOR}`;

    getAuthorById(id: number): Observable<AuthorDetails> {
        return this.http.get<AuthorDetails>(`${this.BASE_URL}/${id}`);
    }

}
