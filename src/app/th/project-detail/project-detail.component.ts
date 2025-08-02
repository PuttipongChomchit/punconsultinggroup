import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ApiService } from '../../api.service';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Project } from 'src/app/model/projects';
import { map } from 'rxjs';

@Component({
  selector: 'app-project-detail',
  templateUrl: './project-detail.component.html',
  styleUrls: ['./project-detail.component.css']
})
export class ProjectDetailComponent implements OnInit {

  id: string = ''
  basePath = '/projects'
  data: any;
  elementRef: ElementRef;
  error: string | undefined;
  Object: any;
  constructor(@Inject(ElementRef) elementRef: ElementRef, private db: AngularFireDatabase, private route: ActivatedRoute, private api: ApiService) { this.elementRef = elementRef; }

  ngOnInit(): void {
    this.route.queryParams.subscribe(queryParam => {
      this.id = queryParam['id'];
      this.getFileUploads().snapshotChanges().pipe(
        map((changes: any[]) =>
          changes.map(c => ({ key: c.payload.key, ...c.payload.val() }))
        )
      ).subscribe((fileUploads) => {
        fileUploads.forEach(item => {
          if (item.key == this.id) {
            this.data = item;
            console.log(item.files);
            this.elementRef.nativeElement.querySelector('maps').src = this.data.google_map;
          }
        })

      });
    })
  }

  getFileUploads(): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref.orderByChild('date_now'));
  }

  init = true;
  imgNo = 0;

  ngAfterContentChecked() {
    if (this.init) {
      this.init = false;
    }
  }

  n = 0;

  nextIMG() {
    console.log();

    if (this.n < (Object.values(this.data.files).length - 1)) {
      this.n++;
      this.changeIMG();
    }
  }

  pevIMG() {
    if (this.n > 0) {
      this.n--;
      this.changeIMG();
    }
  }

  changeIMG() {
    let element = this.elementRef.nativeElement.querySelector('#slide');
    element.scrollLeft = this.n * element.offsetWidth;
    this.selectedIMG()
  }

  selectIMG(n: any) {
    this.n = n;
    this.changeIMG();
  }

  selectedIMG() {/*
    let selects = this.elementRef.nativeElement.querySelectorAll('.select-img div');
    for (let i = 0; i < selects.length; i++) {
      selects[i].classList.remove("selected");
    }
    selects[this.n].classList.add("selected");*/
  }

  first(i: any) {
    if (i == this.n) return 'selected'
    return ''
  }

  getTypeArea(type: any) {
    switch (type) {
      case 1: return 'ตารางเมตร';
      case 2: return 'ตารางวา';
      case 3: return 'ไร่';
    }
    return '';
  }

  base64String(arrayBuffer: any) {
    if (arrayBuffer == '') return ''
    // Convert ArrayBuffer to base64
    const uint8Array = new Uint8Array(arrayBuffer);
    let binaryString = '';
    for (let i = 0; i < uint8Array.length; i++) {
      binaryString += String.fromCharCode(uint8Array[i]);
    }
    const base64String = btoa(binaryString);
    return 'data:image/jpg;base64,' + base64String;
  }

  getURL(item: any) {
    return item;
  }
}
