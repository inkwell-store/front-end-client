import { Service, signal, WritableSignal } from '@angular/core';
import { Profile } from '../models/customer-profile-models';
import { BehaviorSubject } from 'rxjs';

@Service()
export class ProfileServiceCache {

    userProfile$: BehaviorSubject<Profile> = new BehaviorSubject<Profile>({} as Profile);

    clearUserProfile(): void {
        this.userProfile$.next({} as Profile);
    }

    getUserProfileObservable(): BehaviorSubject<Profile> {
        return this.userProfile$;
    }

    udpateUserProfile(newProfile: Profile): void {
        this.userProfile$.next(
            Object.assign(this.userProfile$.getValue(), newProfile)
        )
    }

    getUserProfileAsObservable(): BehaviorSubject<Profile> {
        return this.userProfile$;
    }
}
