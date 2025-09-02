import { Component, signal } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { NgIf } from '@angular/common'; 3
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { LoaderService } from '../loader/loader.service';

@Component({
  selector: 'app-footer',
  imports: [
    MatToolbarModule,
    NgIf,
    MatProgressBarModule,
  ],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.less'
})
export class FooterComponent {
  isLoading = signal(false);

  constructor(private loaderService: LoaderService) {
    this.isLoading = this.loaderService.getLoading();
  }
}
