import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HomeComponent } from './ui/pages/home/home';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, HomeComponent],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {
  title = 'MEAN Stack CRUD';
}