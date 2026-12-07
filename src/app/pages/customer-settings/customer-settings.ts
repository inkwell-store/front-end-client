import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatButton, MatFabButton, MatIconButton } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatDivider } from '@angular/material/divider';
import { CredentialHttpService } from '../../services/credential-http-service';
import { AuthService } from '../../services/auth-service';
import { Router } from '@angular/router';
import { ProfileProperties } from '../../models/customer-profile-models';
import { HttpCustomerService } from '../../services/http-customer-service';
import { AbstractControl, FormControl, FormGroup, ReactiveFormsModule, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';
import { MatFormField, MatInput, MatLabel, MatError } from '@angular/material/input';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { HttpErrorEnum } from '../../enums/HttpErrorEnum';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-customer-settings',
    imports: [
        MatIcon,
        MatFabButton,
        MatDivider,
        ReactiveFormsModule,
        MatFormField,
        MatInput,
        MatLabel,
        MatButton,
        MatIconButton,
        MatError,
        MatProgressSpinner,
        NgClass
    ],
    templateUrl: './customer-settings.html',
    styleUrl: './customer-settings.css',
})
export class CustomerSettings implements OnInit {

    private readonly credentialHttpService: CredentialHttpService = inject(CredentialHttpService);
    private readonly httpCustomerService: HttpCustomerService = inject(HttpCustomerService)
    private readonly authService: AuthService = inject(AuthService);
    private readonly routerService: Router = inject(Router);
    private readonly snackBar = inject(MatSnackBar);

    private emailIsDifferentFromCurrent = (control: AbstractControl): ValidationErrors | null => {
        const currentEmail = this.userEmail();
        const newEmail = control.value;

        if (!currentEmail || !newEmail) {
            return null;
        }

        return currentEmail !== newEmail ? null : { emailNotDifferent: true };
    };

    userEmail: WritableSignal<string | undefined | null> = signal(undefined);
    showForm: WritableSignal<boolean> = signal(false);
    showSpinner: WritableSignal<boolean> = signal(false);

    emailUpdateFormGroup: FormGroup = new FormGroup({
        email: new FormControl('test@gmail.com', [
            Validators.required, Validators.email, this.emailIsDifferentFromCurrent
        ])
    });

    ngOnInit(): void {
        const attributes: ProfileProperties[] = [
            ProfileProperties.EMAIL
        ];

        this.httpCustomerService.getProfile(attributes).subscribe({
            next: (res) => {
                this.userEmail.set(res.email);
            }
        });

    }

    logout(): void {

        this.credentialHttpService.logout().subscribe({
            next: () => {
                this.authService.clearSession();
                this.routerService.navigateByUrl("home");
            }
        })

    }

    updateEmail(): void {

        if (this.emailUpdateFormGroup.valid) {

            this.showSpinner.set(true);

            this.credentialHttpService.updateUserEmail({ email: this.emailUpdateFormGroup.get('email')?.value }).subscribe({
                next: () => {

                    this.userEmail.set(this.emailUpdateFormGroup.get('email')?.value);

                    this.abortUpdate();

                    this.showSpinner.set(false);

                    this.snackBar.open("email updated successfully", undefined, {
                        panelClass: ['successSnackBar'],
                        horizontalPosition: "end",
                        verticalPosition: "top",
                    });
                },
                error: (res) => {
                    console.log(res);

                    this.showSpinner.set(false);

                    if (res.error.error === HttpErrorEnum.RESOURCE_ALREADY_EXISTS) {
                        this.emailUpdateFormGroup.get('email')?.setErrors({
                            emailAlreadyRegistered: true
                        });
                    }

                }
            });

        }

    }

    abortUpdate(): void {
        this.emailUpdateFormGroup.reset();
        this.showForm.set(false);
    }

    openForm(): void {
        this.showForm.set(true);
    }

}
