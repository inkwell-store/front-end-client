import { Component, ElementRef, HostListener, OnInit, signal, ViewChild, WritableSignal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatIcon } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatRipple, MatRippleModule } from '@angular/material/core';
import { NgClass } from '@angular/common';

@Component({
    selector: 'app-customer-dashboard',
    imports: [
        RouterOutlet,
        MatButtonModule,
        MatIcon,
        RouterLink,
        MatListModule,
        RouterLinkActive,
        MatRippleModule,
        NgClass,
        MatRipple
    ],
    templateUrl: './customer-dashboard.html',
    styleUrl: './customer-dashboard.css',
})
export class CustomerDashboard implements OnInit{

    readonly navItems = [
        { name: "Profile", link: "/dashboard/profile", iconName: "account_circle" },
        { name: "Addresses", link: "/dashboard/addresses", iconName: "home_work" },
        { name: "Settings", link: "/dashboard/settings", iconName: "settings"}
    ]

    @ViewChild('sideBar')
    sideBar!: ElementRef<HTMLElement>;

    @ViewChild('menuIcon')
    menuIcon!: ElementRef<HTMLElement>;

    isSideBarOpen: WritableSignal<boolean> = signal<boolean>(false);
    reachedMDBreakpoint!: WritableSignal<boolean>;

    @HostListener('document:click', ['$event'])
    onDocumentClick(event: MouseEvent): void {
        if (!this.sideBar?.nativeElement.contains(event.target as Node) &&
            !this.menuIcon?.nativeElement.contains(event.target as Node)) {

            this.isSideBarOpen.set(false);
        }
    }

    @HostListener('window:resize')
    onResize() {
        (window.innerWidth >= 768) ? this.reachedMDBreakpoint.set(true) : this.reachedMDBreakpoint.set(false)
    }

    ngOnInit(): void {
        // ensures the navbar will be rendered initially
        (window.innerWidth >= 768) ? this.reachedMDBreakpoint = signal(true) : this.reachedMDBreakpoint = signal(false);
    }

    openNavBar(): void {
        this.isSideBarOpen.set(true);
    }

    closeNavbar(): void {
        this.isSideBarOpen.set(false);
    }

}

