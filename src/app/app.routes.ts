import { Routes } from '@angular/router';
import { UserPageComponent } from './user-page/user-page.component';
import { MainPageComponent } from './main-page/main-page.component';
import { PeoplePageComponent } from './people-page/people-page.component';
import { ResourcesPageComponent } from './resources-page/resources-page.component';

export const routes: Routes = [
    { path: "", component: MainPageComponent, title: "Main Page" },
    { path: "people", component: PeoplePageComponent, title: "Main Page" },
    { path: "resources", component: ResourcesPageComponent, title: "Main Page" },
    { path: "user/:id", component: UserPageComponent, title: "User" },
    { path: "**", redirectTo: '', pathMatch: 'full' },
];
