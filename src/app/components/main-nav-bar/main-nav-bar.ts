import { Component, inject, OnDestroy, OnInit, signal, Signal, WritableSignal } from '@angular/core';
import { MatIcon, MatIconModule } from '@angular/material/icon';
import { AuthService } from '../../services/auth-service';
import { Subscription } from 'rxjs';
import { Router, RouterLink } from '@angular/router';
import { MatMenu, MatMenuModule } from '@angular/material/menu';
import { MatDivider } from '@angular/material/divider';
import { HttpCustomerService } from '../../services/http-customer-service';
import { ProfileProperties } from '../../models/customer-profile-models';
import { UserProfileImagePipe } from '../../pipes/user-profile-image-pipe';
import { CredentialHttpService } from '../../services/credential-http-service';
import { ProfileServiceCache } from '../../services/profile-service-cache';

@Component({
    selector: 'app-main-nav-bar',
    imports: [MatIconModule, RouterLink, MatIcon, MatMenuModule, MatDivider, UserProfileImagePipe],
    templateUrl: './main-nav-bar.html',
    styleUrl: './main-nav-bar.css',
})
export class MainNavBar implements OnInit, OnDestroy {

    private readonly authService: AuthService = inject(AuthService);
    private readonly httpCustomerService: HttpCustomerService = inject(HttpCustomerService);
    private readonly credentialHttpService: CredentialHttpService = inject(CredentialHttpService);
    private readonly routerService: Router = inject(Router);
    private readonly profileService: ProfileServiceCache = inject(ProfileServiceCache);

    readonly navItems = [
        { name: "Home", path: "home" },
        // { name: "Dashboard", path: "dashboard" }
    ];

    userAuthenticated: WritableSignal<boolean> = signal<boolean>(false);
    userPhoto: WritableSignal<string | undefined | null> = signal(undefined);
    userEmail: WritableSignal<string | undefined | null> = signal(undefined);

    authSubscription: Subscription = Subscription.EMPTY;
    userProfileSubscription: Subscription = Subscription.EMPTY;

    ngOnInit(): void {

        this.authSubscription = this.authService.isAuthenticatedAsObservable().subscribe({
            next: (isAuthenticated) => {
                this.userAuthenticated.set(isAuthenticated);

                if (isAuthenticated) {
                    this.requestProfileInfo();
                }
            }
        });

        this.userProfileSubscription = this.profileService.getUserProfileAsObservable().subscribe({
            next: (profile) => {
                this.userPhoto.set(profile.photo);
                this.userEmail.set(profile.email);
            }
        })
    }

    requestProfileInfo(): void {
        // request only the customer's photo and email
        const profileAttributes: ProfileProperties[] = [
            ProfileProperties.EMAIL, ProfileProperties.PHOTO
        ];

        this.httpCustomerService.getProfile(profileAttributes).subscribe({
            next: (res) => {
                this.profileService.udpateUserProfile(res);
            }
        });
    }

    ngOnDestroy(): void {
        this.authSubscription.unsubscribe();
        this.userProfileSubscription.unsubscribe();
    }

    logout(): void {
        this.credentialHttpService.logout().subscribe({
            next: () => {
                this.authService.clearSession();
                this.profileService.clearUserProfile();
                this.routerService.navigateByUrl("home");
            }
        })
    }

}
