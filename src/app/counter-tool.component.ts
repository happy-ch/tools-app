import { Component, signal } from "@angular/core";
import { ReactiveFormsModule, FormControl } from "@angular/forms";

@Component({
    standalone: true,
    selector: 'counter-tool',
    imports: [ReactiveFormsModule],
    template: `
        <h2> Counter Tool </h2>
        <p> Counter: {{ counter() }} </p>
        <button (click)="incrementCounter()"> Increment </button>
        <button (click)="decrementCounter()"> Decrement </button> 
         <button (click)="resetCounter()"> Reset </button> 
         <br><br>
         <label for="initValue"> Initialize counter to: </label>
         <input id="initValue" type="number" [formControl]="initValue">
         <button (click)="initializeCounter()"> Intialize</button>        
    `
})
export class CounterToolComponent {

    counter = signal(0);
    initValue = new FormControl(0);

    resetCounter() {
        //current value of counter is ignored, and its rest to 0
        this.counter.set(0);
        this.initValue.setValue(0);
    }

    initializeCounter() {
        const value = this.initValue.value;
        if (typeof value === 'number') {
            this.counter.set(value);
        }
    }

    incrementCounter() {
        this.counter.update(value => value + 1);
    }

    decrementCounter() {
        this.counter.update(value => value - 1);
    }

}