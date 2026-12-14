import { Component, inject, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { CredentialHttpService } from '../../services/credential-http-service';
import { Credential } from '../../models/Credential';
import { Router, RouterLink } from "@angular/router";
import {MatDividerModule} from '@angular/material/divider';
import { AuthService } from '../../services/auth-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';


@Component({
    selector: 'app-account-creation',
    imports: [MatDividerModule, MatCardModule, MatButtonModule, MatInputModule, MatFormFieldModule, ReactiveFormsModule, MatProgressSpinnerModule, RouterLink, MatIcon],
    templateUrl: './account-creation.html',
    styleUrl: './account-creation.css',
})
export class AccountCreation {

    private readonly httpService: CredentialHttpService = inject(CredentialHttpService);
    private readonly authService: AuthService = inject(AuthService);
    private readonly routerService: Router = inject(Router);
    private readonly snackBar: MatSnackBar = inject(MatSnackBar);

    readonly currentYear: number = new Date().getFullYear();

    showSpinner: WritableSignal<boolean> = signal(false);
    showPassword: WritableSignal<boolean> = signal(false);

    registrationForm: FormGroup = new FormGroup({
        email: new FormControl('wilsondbarbosa@gmail.com', [
            Validators.required,
            Validators.email
        ]),
        password: new FormControl('wilsondbarbosa@gmail.com', [
            Validators.required,
            Validators.minLength(8)
        ])
    });

    requestAccountCreation(): void {

        if (this.registrationForm.valid) {
            this.showSpinner.set(true);

            let credential: Credential = this.registrationForm.value as Credential;

            this.httpService.registerCredential(credential).subscribe({
                next: (response) => {
                    this.showSpinner.set(false);
                    this.authService.initiateSession(response.token);
                    this.routerService.navigateByUrl("/store/home");
                },
                error: (err) => {
                    console.log(err);
                    this.showSpinner.set(false);

                    this.registrationForm.get('email')?.setErrors({
                        emailAlreadyRegistered: true
                    });

                    this.snackBar.open("account creation failed", undefined, {
                        panelClass: ['errorSnackBar'],
                        horizontalPosition: "end",
                        verticalPosition: "top",
                    });
                }

            });
        }

    }

    clearForm(): void {
        this.registrationForm.reset();
        this.showSpinner.set(false);
        this.showPassword.set(false);
    }


    togglePassword(): void {
        this.showPassword.set(!this.showPassword());
    }

}
