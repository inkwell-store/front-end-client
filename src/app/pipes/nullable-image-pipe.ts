import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'nullableImagePipe',
})
export class NullableImagePipe implements PipeTransform {
    transform(value: string | undefined | null, ...args: unknown[]): string {
        return (value === undefined || value === null) ? "image-placeholder.png" : value;
    }
}
