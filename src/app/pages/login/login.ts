import { Component, inject, OnInit, signal, WritableSignal } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CredentialHttpService } from '../../services/credential-http-service';
import { Credential } from '../../models/Credential';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatDividerModule } from '@angular/material/divider';
import { ActivatedRoute, Router, RouterLink } from "@angular/router";
import { AuthService } from '../../services/auth-service';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpErrorEnum } from '../../enums/HttpErrorEnum';
import { MatIcon } from '@angular/material/icon';

@Component({
    selector: 'app-login',
    imports: [
    RouterLink,
    MatDividerModule,
    MatCardModule,
    MatButtonModule,
    MatInputModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatProgressSpinnerModule,
    MatSnackBarModule,
    MatIcon
],
    templateUrl: './login.html',
    styleUrl: './login.css',
})
export class Login implements OnInit {

    private readonly httpService: CredentialHttpService = inject(CredentialHttpService);
    private readonly authService: AuthService = inject(AuthService);
    private readonly routerService: Router = inject(Router);
    private readonly activatedRoute: ActivatedRoute = inject(ActivatedRoute);
    private readonly snackBar = inject(MatSnackBar);

    readonly currentYear: number = new Date().getFullYear();
    private redirectToAfterLogin: string | null = null;

    showSpinner: WritableSignal<boolean> = signal(false);
    showPassword: WritableSignal<boolean> = signal(false);

    loginFormGroup: FormGroup = new FormGroup({
        email: new FormControl('', [
            Validators.required,
            Validators.email
        ]),
        password: new FormControl('', [
            Validators.required,
            Validators.minLength(8)
        ])
    });

    ngOnInit(): void {
        this.redirectToAfterLogin = this.activatedRoute.snapshot.queryParamMap.get('redirectTo');
    }

    requestLogin(): void {

        if (this.loginFormGroup.valid) {

            let credential: Credential = this.loginFormGroup.value as Credential;

            this.showSpinner.set(true);

            this.httpService.loginCredential(credential).subscribe({
                next: (response) => {
                    this.authService.initiateSession(response.token);

                    // then I redirect the user to home page or from his original url
                    if (this.redirectToAfterLogin === null) {
                        this.routerService.navigateByUrl("/store/home");
                    } else {
                        this.routerService.navigateByUrl(this.redirectToAfterLogin);
                    }
                },
                error: (response) => {
                    console.log(response);

                    this.showSpinner.set(false);

                    this.loginFormGroup.get('email')?.setErrors({
                        accountNotRegistered: true
                    });

                    if(response.error.error === HttpErrorEnum.AUTHENTICATION_ERROR) {
                        const e: string = response.error.message;
                        this.snackBar.open(e, undefined, {
                            panelClass: ['errorSnackBar'],
                            horizontalPosition: "end",
                            verticalPosition: "top",
                        });
                    }
                }
            })

        }

    }

    clearForm(): void {
        this.loginFormGroup.reset();
        this.showPassword.set(false);
    }

    togglePassword(): void {
        this.showPassword.set(!this.showPassword());
    }

}
