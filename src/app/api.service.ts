import { HttpClient } from '@angular/common/http';
import { Injectable, OnInit } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Observable, map } from 'rxjs';
import { Project } from './model/projects';

@Injectable({
  providedIn: 'root'
})
export class ApiService implements OnInit {
  basePath = '/projects'
  fileUploads: any;

  ngOnInit() {
    this.getFileUploads().snapshotChanges().pipe(
      map((changes: any[]) =>
        changes.map(c => ({ key: c.payload.key, ...c.payload.val() }))
      )
    ).subscribe((fileUploads: any) => {
      this.fileUploads = fileUploads;
    });
  }

  constructor(private http: HttpClient, private db: AngularFireDatabase) { }

  getFileUploads_limit(numberItems: number): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref.limitToLast(numberItems));
  }

  getFileUploads(): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref)
  }

  getProjectById(id: string): Project | undefined {
    let file: Project | undefined;
    for (let f of this.fileUploads) {
      if (f.key == id) {
        file = f;
      }
    }
    return file;
  }

  getProjects(): Observable<any[]> {
    return this.fileUploads;
  }

}