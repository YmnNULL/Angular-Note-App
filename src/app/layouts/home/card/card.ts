import { Component, EventEmitter, Input, Output, Signal, signal } from '@angular/core';
import { Notes } from '../../../core/interfaces/notes';
import { DatePipe } from '@angular/common';
import { Edit } from "../edit/edit";

interface editObject {
    id: string;
    title: string;
    content: string;
}


@Component({
    selector: 'app-card',
    imports: [DatePipe, Edit],
    templateUrl: './card.html',
    styleUrl: './card.css'
})
export class Card {
    @Input() note: Signal<Notes> = signal<Notes>({} as Notes);
    @Output() id = new EventEmitter();
    @Output() editEmitter = new EventEmitter();

    edit = signal<boolean>(false);
    hide() {
        this.edit.set(false);
    }


    editObject(obj: object) {
        obj = { ...obj, _id: this.note()._id };
        const editObj: editObject = obj as editObject;
        this.editEmitter.emit(editObj);
        this.edit.set(false);
    }

    deleteItem() {
        this.id.emit(this.note()._id);
    }

    format = 'short';
    timezone = 'Africa/Cairo';
    locale = 'en-US';
}
