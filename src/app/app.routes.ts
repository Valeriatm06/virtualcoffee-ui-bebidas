// src/app/app.routes.ts
import { Routes } from '@angular/router';

import { MenuListComponent } from './components/menu-list/menu-list.component';

export const routes: Routes = [
    { path: '', component: MenuListComponent },

    { path: '**', redirectTo: '', pathMatch: 'full' }
];