import { Component } from '@angular/core';
import { AsyncPipe, NgFor } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { UserCardComponent } from '../user-card/user-card.component';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FetcherService } from '../fetcher/fetcher.service';
import { Observable } from 'rxjs';
import { ResourcesResponse, UsersResponse } from '../models';
import { ResorceCardComponent } from "../resorce-card/resorce-card.component";
import { LoaderService } from '../loader/loader.service';


@Component({
  selector: 'app-resources-page',
  imports: [
    NgFor,
    MatIconModule,
    MatButtonModule,
    AsyncPipe,
    UserCardComponent,
    MatPaginatorModule,
    MatProgressBarModule,
    ResorceCardComponent,
  ],
  templateUrl: './resources-page.component.html',
  styleUrl: './resources-page.component.less'
})
export class ResourcesPageComponent {
  resourcesResponse$!: Observable<ResourcesResponse>;
  resourcesResponse!: ResourcesResponse;

  constructor(private fetcherService: FetcherService, private loaderService: LoaderService) { }

  private fetchResourcesPage(page: number) {
    this.loaderService.startLoading();
    this.resourcesResponse$ = this.fetcherService.getResources(page);
    this.resourcesResponse$.subscribe(resp => {
      this.resourcesResponse = resp;
      this.loaderService.finishLoading();
    });
  }

  ngOnInit() {
    this.fetchResourcesPage(1);
  }

  prevRes() {
    let current_page = this.resourcesResponse.page;

    if (current_page > 1) {
      this.fetchResourcesPage(current_page - 1);
    }
  }

  nextRes() {
    let current_page = this.resourcesResponse.page;

    if (current_page < this.resourcesResponse.total_pages) {
      this.fetchResourcesPage(current_page + 1);
    }
  }
}
