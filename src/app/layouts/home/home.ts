import { NoteServices } from './../../core/services/note/note-services';
import { Component, inject, OnInit, signal } from '@angular/core';
import { Card } from "./card/card";
import { PlatForm } from '../../core/services/plat-form';
import { Notes } from '../../core/interfaces/notes';
import { Edit } from "./edit/edit";

interface editObject {
    _id: string;
    title: string;
    content: string;
}

@Component({
    selector: 'app-home',
    imports: [Card, Edit],
    templateUrl: './home.html',
    styleUrl: './home.css'
})
export class Home implements OnInit {

    private noteServices: NoteServices = inject(NoteServices);
    private platForm: PlatForm = inject(PlatForm);
    notes = signal<Notes[]>([]);
    empty = signal<boolean>(false);
    addNoteBtn = signal<boolean>(false);

    showNote() {
        this.addNoteBtn.set(true);
    }

    hideNote() {
        this.addNoteBtn.set(false);
    }

    ngOnInit(): void {
        if (this.platForm.checkPlatFormBrowser()) {
            this.getNotes();
        }
    }

    getNotes() {
        this.noteServices.getNote().subscribe({
            next: (res) => {
                this.notes.set(res.notes);
                this.empty.set(false);
            },
            error: (err) => {
                if (err.status === 404) {
                    this.empty.set(true);
                }
            }
        })
    }

    deleteItem(id: string) {
        this.noteServices.deleteNote(id).subscribe(() => { this.getNotes(); })
    }

    addNote(obj: object) {
        this.noteServices.addNote(obj).subscribe({
            next: () => {
                this.getNotes();
                this.addNoteBtn.set(false);
            },
            error: (err) => { console.log(err); }
        })
    }

    editNote(obj: editObject) {
        this.noteServices.updateNote(obj._id, obj as { title: string; content: string; }).subscribe({
            next: () => {
                this.getNotes();
            },
            error: (err) => { console.log(err); }
        })
    }


    toSignal(item: Notes) {
        return signal(item);
    }
}
