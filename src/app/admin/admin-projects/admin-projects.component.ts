import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Router } from '@angular/router';
import { map } from 'rxjs';
import { Project } from 'src/app/model/projects';

@Component({
  selector: 'app-admin-projects',
  templateUrl: './admin-projects.component.html',
  styleUrls: ['./admin-projects.component.css']
})
export class AdminProjectsComponent implements OnInit {

  basePath = '/projects'
  data: any;
  elementRef: ElementRef;
  error: string | undefined;
  router: Router;
  constructor(@Inject(ElementRef) elementRef: ElementRef, router: Router,
    private db: AngularFireDatabase) {
    this.elementRef = elementRef;
    this.router = router;
  }

  getLink(id: any) {
    window.location.assign('/th/project-detail?id=' + id);
  }

  ngOnInit(): void {
    this.getFileUploads().snapshotChanges().pipe(
      map((changes: any[]) =>
        changes.map(c => ({ key: c.payload.key, ...c.payload.val() }))
      )
    ).subscribe((fileUploads) => {
      this.data = fileUploads;
    });

  }

  getFileUploads(): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref)
  }

  init = true;
  imgNo = 0;
  ngAfterContentChecked() {
    if (this.init) {
      this.init = false;
    }
  }

  delay = 0;

  clickDelay() {
    this.delay = 2;
    let delay = () => {
      setTimeout(() => {
        this.delay -= 1;
        if (this.delay > 0) delay()
      }, 1000)
    }
    delay();
  }

  getTypeArea(type: any) {
    switch (type) {
      case 1: return 'ตารางเมตร';
      case 2: return 'ตารางวา';
      case 3: return 'ไร่';
    }
    return '';
  }

  firstItem(item: any) {
    for (let i of item) {
      if (i.value.index === 0) {
        return i.value.url;
      }
    }
    return '';
  }

  changeTime(time: number) {
    let date = new Date(time);
    let d: any = date.getDate();
    let mon: any = date.getMonth();
    let h: any = date.getHours();
    let m: any = date.getMinutes();

    let editNumber = (n: number): string => {
      if (n < 10) {
        return `0${n}`;
      } else {
        return `${n}`
      }
    }
    d = editNumber(d);
    mon = editNumber(mon);
    h = editNumber(h);
    m = editNumber(m);

    return `${d}-${mon}-${date.getFullYear()} ${h}:${m}น.`
  }

}
