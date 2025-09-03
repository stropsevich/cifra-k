import { Component } from '@angular/core';
import { AsyncPipe, NgFor, NgIf } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UserCardComponent } from '../user-card/user-card.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FetcherService } from '../fetcher/fetcher.service';
import { Observable } from 'rxjs';
import { UsersResponse } from '../models';
import { LoaderService } from '../loader/loader.service';

@Component({
  selector: 'app-people-page',
  imports: [
    NgFor,
    MatIconModule,
    MatButtonModule,
    AsyncPipe,
    UserCardComponent,
    MatPaginatorModule,
    MatProgressBarModule,
  ],
  templateUrl: './people-page.component.html',
  styleUrl: './people-page.component.less'
})
export class PeoplePageComponent {
  usersResponse!: UsersResponse;
  usersResponse$!: Observable<UsersResponse>;
  loading = false;

  constructor(private fetcherService: FetcherService, private loaderService: LoaderService) { }

  private fetchUsersPage(page: number) {
    this.loaderService.startLoading();
    this.usersResponse$ = this.fetcherService.getUsers(page);
    this.usersResponse$.subscribe(resp => {
      this.usersResponse = resp;
      this.loaderService.finishLoading();
    });
  }

  ngOnInit() {
    this.fetchUsersPage(1);
  }

  prevUsers() {
    let current_page = this.usersResponse.page;

    if (current_page > 1) {
      this.fetchUsersPage(current_page - 1);
    }
  }

  nextUsers() {
    let current_page = this.usersResponse.page;

    if (current_page < this.usersResponse.total_pages) {
      this.fetchUsersPage(current_page + 1);
    }
  }
}
