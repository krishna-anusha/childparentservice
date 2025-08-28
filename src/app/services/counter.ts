import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class Counter {
  count:number=0;
  increment(value:number){
    this.count=++value;
    console.log(this.count,"from service")
  }
  decrement(value:number){
    this.count=--value;
  }
}
