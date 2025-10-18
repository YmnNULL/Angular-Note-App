import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../environments/environment.development';
import { Observable } from 'rxjs';

@Injectable({
    providedIn: 'root'
})
export class NoteServices {

    private httpClient: HttpClient = inject(HttpClient);

    addNote(data: object): Observable<any> {
        return this.httpClient.post(`${environment.baseUrl}notes`, data);
    }

    getNote(): Observable<any> {
        return this.httpClient.get(`${environment.baseUrl}notes`);
    }

    deleteNote(id: string): Observable<any> {
        return this.httpClient.delete(`${environment.baseUrl}notes/${id}`);
    }

    updateNote(id: string, obj: object): Observable<any> {
        return this.httpClient.put(`${environment.baseUrl}notes/${id}`, obj);
    }



}
