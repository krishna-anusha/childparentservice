import { Component, signal } from '@angular/core';
import { Child1 } from './child1/child1';
import { Child2 } from './child2/child2';



@Component({
  selector: 'app-root',
  imports:[Child1,Child2],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('input-counter-app');
  count!:number;
  onValue(value:number)
  {
    this.count=value;
    console.log(value);
  }
}
