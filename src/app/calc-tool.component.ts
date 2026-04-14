import { CurrencyPipe } from "@angular/common";
import { Component, signal } from "@angular/core"
import { FormControl, ReactiveFormsModule } from "@angular/forms";

@Component({
    standalone: true,
    imports: [ReactiveFormsModule],
    selector: 'app-calc-tool',
    templateUrl: './calc-tool.html',
})
export class CalcToolComponent {
    result = signal(0);
    inputValue = new FormControl(0);

    addition() {
        const value = this.inputValue.value ?? 0;
        this.result.update(current => current + value );

    }

    subtraction() {
        const value = this.inputValue.value ?? 0;
         this.result.update(current => current - value );
    }

    multiplication() {
        const value = this.inputValue.value ?? 0;
        this.result.update(current => current * value );
    }

    division() {
        const value = this.inputValue.value ?? 0;
         this.result.update(current => current / value );
    }
}