import { Component, signal } from '@angular/core';
import { Header } from './shared/header/header';
import { Layout } from './shared/layout/layout';
import { RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [Header, Layout, RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('insurance-app-practice');
}
