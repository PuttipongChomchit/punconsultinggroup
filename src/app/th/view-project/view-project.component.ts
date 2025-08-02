import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { ApiService } from '../../api.service';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Project } from 'src/app/model/projects';
import { HttpClient } from '@angular/common/http'
import { Observable, map } from 'rxjs';

@Component({
  selector: 'app-view-project',
  templateUrl: './view-project.component.html',
  styleUrls: ['./view-project.component.css']
})
export class ViewProjectComponent implements OnInit {

  basePath = '/projects'
  elementRef: ElementRef;
  data: any;
  imgs: any[] | undefined;
  error: string | undefined;
  item: Items = new Items();
  city: any;
  amphure: any;
  district: any;
  constructor(@Inject(ElementRef) elementRef: ElementRef, private api: ApiService, private db: AngularFireDatabase,
    private http: HttpClient) {
    this.elementRef = elementRef;
  }

  numberItems: number = 3;


  ngOnInit(): void {
    this.getFileUploads_limit(this.numberItems).snapshotChanges().pipe(
      map((changes: any[]) =>
        changes.map(c => ({ key: c.payload.key, ...c.payload.val() })).reverse()
      )
    ).subscribe((fileUploads) => {
      this.data = fileUploads;
    });
    this.http.get('https://raw.githubusercontent.com/kongvut/thai-province-data/master/api_province_with_amphure_tambon.json')
      .subscribe((data) => {
        this.city = data;
      });
  }

  init = true;
  ngAfterContentChecked() {
    if (this.init) {
      let ele = this.elementRef.nativeElement.querySelector('#show_more');
      window.addEventListener('scroll', () => {
        let body = document.body, html = document.documentElement;
        let height = Math.max(body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
        let cal = (height - window.screen.height - window.scrollY) + (body.scrollTop + ele.getBoundingClientRect().top - window.screen.height) - ele.scrollHeight
        if (cal < 0 && this.numberItems <= this.data.length) {
          this.numberItems += 3;
          this.ngOnInit();
        }
      })

      let city = this.elementRef.nativeElement.querySelector('#city');
      city.addEventListener('change', () => {
        this.item.amphoe = 0;
        this.item.district = 0;
        for (let item of this.city) {
          if (item.name_th == city.value) {
            this.amphure = item.amphure;
          }
        }

      })

      let amphure = this.elementRef.nativeElement.querySelector('#amphoe');
      amphure.addEventListener('change', () => {
        this.item.district = 0;
        for (let item of this.amphure) {
          if (item.name_th == amphure.value) {
            this.district = item.tambon;
          }
        }
      })

      this.init = false;
    }
  }

  getFileUploads_limit(numberItems: number): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref.limitToLast(numberItems).orderByChild('date_now'));
  }

  getTypeArea(type: any) {
    switch (type) {
      case 1: return 'ตารางเมตร';
      case 2: return 'ตารางวา';
      case 3: return 'ไร่';
    }
    return '';
  }

  getIMG(id: any) {
    if (this.imgs) {
      for (let img of this.imgs) {
        if (img.projectID == id) {
          return this.base64String(img.img.data);
        }
      }
    }
    return '';
  }

  base64String(arrayBuffer: any) {
    // Convert ArrayBuffer to base64
    if (arrayBuffer == '') return ''

    const uint8Array = new Uint8Array(arrayBuffer);
    let binaryString = '';
    for (let i = 0; i < uint8Array.length; i++) {
      binaryString += String.fromCharCode(uint8Array[i]);
    }
    const base64String = btoa(binaryString);

    return 'data:image/jpg;base64, ' + base64String;
  }

  Submit() {
    this.api.getProjects().subscribe(
      (result) => {
        this.data = result;
      },
      (err) => {
        console.error(err);
        this.error = 'Failed to fetch data from the API';
      }
    );
  }

  firstItem(item: any) {
    for (let i of item) {
      if (i.value.index === 0) {
        return i.value.url;
      }
    }
    return '';
  }

}
class Items {
  status = 0;
  type = 0;
  bedroom = 0;
  bathroom = 0;
  city = 0;
  amphoe = 0;
  district = 0;
  min = 0;
  max = 0;
}