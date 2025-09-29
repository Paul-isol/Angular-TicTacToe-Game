import { Component, signal } from '@angular/core';
import { Tictactoe } from './tictactoe/tictactoe'

@Component({
  selector: 'app-root',
  imports: [Tictactoe],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('TicTacToe');
}
