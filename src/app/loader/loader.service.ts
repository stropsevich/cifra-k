import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LoaderService {
  private loading = signal(false);

  constructor() { }

  startLoading() {
    this.loading.set(true);
  }

  finishLoading() {
    this.loading.set(false);
  }

  getLoading() {
    return this.loading;
  }
}
