import { Component, EventEmitter, Output } from '@angular/core';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';

@Component({
    selector: 'app-edit',
    imports: [ReactiveFormsModule],
    templateUrl: './edit.html',
    styleUrl: './edit.css'
})
export class Edit {

    @Output() editSubmitted = new EventEmitter<{ title: string; content: string }>();
    @Output() hide = new EventEmitter<boolean>();

    edit: FormGroup = new FormGroup({
        title: new FormControl(null, [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(30),
            Validators.pattern('^[a-zA-Z0-9 ]+$')
        ]),
        content: new FormControl(null, [
            Validators.required,
            Validators.minLength(3),
            Validators.maxLength(200)
        ]),
    })

    emit() {
        if (this.edit.valid) {
            this.editSubmitted.emit(this.edit.value);
            this.edit.reset();
        }
    }

    hideEdit() {
        this.hide.emit(true);
    }

}
