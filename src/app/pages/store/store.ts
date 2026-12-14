import { Component } from '@angular/core';
import { MainNavBar } from '../../components/main-nav-bar/main-nav-bar';
import { Footer } from '../../components/footer/footer';
import { RouterOutlet } from '@angular/router';

@Component({
    selector: 'app-store',
    imports: [MainNavBar, Footer, RouterOutlet],
    templateUrl: './store.html',
    styleUrl: './store.css',
})
export class Store {}
