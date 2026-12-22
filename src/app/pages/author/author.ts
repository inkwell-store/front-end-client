import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatCard } from '@angular/material/card';
import { ActivatedRoute } from '@angular/router';
import { HttpAuthorService } from '../../services/http-author-service';
import { AuthorDetails } from '../../models/author-models';
import { NullableImagePipe } from '../../pipes/nullable-image-pipe';

@Component({
    selector: 'app-author',
    imports: [MatCard, NullableImagePipe],
    templateUrl: './author.html',
    styleUrl: './author.css',
})
export class Author implements OnInit{

    private readonly route: ActivatedRoute = inject(ActivatedRoute);
    private readonly httpAuthorService: HttpAuthorService = inject(HttpAuthorService);

    author: WritableSignal<AuthorDetails | null> = signal(null);

    ngOnInit(): void {

        // the validNumberPathParameterGuard already validates this field.
        const id = this.route.snapshot.paramMap.get("author-id");

        this.httpAuthorService.getAuthorById(Number(id)).subscribe({
            next: (value) => {
                this.author.set(value);
            }
        });

    }


}
