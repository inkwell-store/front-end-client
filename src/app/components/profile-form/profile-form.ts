import { Component, inject, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogActions, MatDialogContent, MatDialogRef, MatDialogTitle } from '@angular/material/dialog';
import { MatFormField, MatInputModule, MatLabel } from '@angular/material/input';
import { MatButton } from '@angular/material/button';
import { PatchableProfile } from '../../models/customer-profile-models';
import {MatDatepickerModule} from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';

@Component({
    selector: 'app-profile-form',
    providers: [provideNativeDateAdapter()],
    imports: [
        MatDialogActions,
        MatFormField,
        MatLabel,
        MatDialogContent,
        ReactiveFormsModule,
        MatInputModule,
        MatDialogContent,
        MatDialogActions,
        MatButton,
        MatDialogTitle,
        MatDatepickerModule
    ],
    templateUrl: './profile-form.html',
    styleUrl: './profile-form.css',
})
export class ProfileForm implements OnInit {

    private readonly dialogRef = inject(MatDialogRef);
    readonly data = inject<{profile: PatchableProfile }>(MAT_DIALOG_DATA);

    profileFormGroup: FormGroup = new FormGroup({
        firstName: new FormControl('', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]),
        lastName: new FormControl('',[Validators.required, Validators.minLength(3), Validators.maxLength(100)]),
        dateOfBirth: new FormControl(),
    });

    ngOnInit(): void {
        this.profileFormGroup.setValue(this.data);
    }

    /**
     * Closes the dialog and emits the value form's value ONLY if the form is valid.
     */
    onSave(): void {

        if(this.profileFormGroup.valid) {
            this.dialogRef.close(this.profileFormGroup.value as PatchableProfile);
        }

        console.log(this.profileFormGroup);
    }

    /**
     * Closes the dialog and returns undefined
     */
    onCancel(): void {
        this.dialogRef.close() // close the dialog and send undefined to the parent
    }
}
