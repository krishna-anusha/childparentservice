import { Component, Output, EventEmitter,Input } from '@angular/core';
import { Counter } from '../services/counter';

@Component({
  selector: 'app-child1',
  imports: [],
  template: `<div style="display:flex; gap:.5rem; align-items:center;">
      <input #inputRef value={{updatedValue}} type="number" placeholder="Type a message" />

      <button (click)="inc(+inputRef.value)">Increment</button>
      <button (click)="dec(+inputRef.value)">Decrement</button>
    </div>`,
  styleUrl: './child1.css'
})
export class Child1 {
  constructor(private counter: Counter) {};
   @Input() updatedValue!:number;
  @Output() userCount=new EventEmitter<number>();

  inc(value:number)
  {
    this.counter.increment(value);
    console.log(this.counter.count,"from child1");
    this.userCount.emit(this.counter.count);
    
  }
  dec(value:number)
  {
    this.counter.decrement(value);
    this.userCount.emit(this.counter.count);
  }


}
