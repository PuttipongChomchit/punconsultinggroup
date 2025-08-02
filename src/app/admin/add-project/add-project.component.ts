import { Component, ElementRef, Inject, Input, OnInit } from '@angular/core';
import { ApiService } from '../../api.service'
import { HttpClient } from '@angular/common/http';
import { Observable, finalize, map } from 'rxjs';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { AngularFireStorage } from '@angular/fire/compat/storage';
import { Router } from '@angular/router';
import { Project } from 'src/app/model/projects';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.css']
})
export class AddProjectComponent implements OnInit {

  private basePath = '/projects';
  file: FileUpload = new FileUpload();
  data: any | undefined;
  error: string | undefined;
  elementRef: ElementRef;


  constructor(private apiService: ApiService, @Inject(ElementRef) elementRef: ElementRef,
    private db: AngularFireDatabase, private storage: AngularFireStorage, private router: Router) {
    this.elementRef = elementRef
  }

  ngOnInit() {
  }


  //from upload 
  selectedFiles: FileList | undefined;
  percentage: number | undefined;

  selectFile(event: any) {
    this.selectedFiles = event.target.files;
  }

  upload() {
    this.file.date_now = new Date().getTime();
    let key = this.db.list(this.basePath).push(this.file).key;

    let element = this.elementRef.nativeElement.querySelectorAll('#files input[type=file]')

    for (let [index, e] of element.entries()) {
      if (e.files[0] && key) {

        this.pushFileToStorage(key, e.files[0], index).subscribe(
          (percentage: any) => {
            this.percentage = Math.round(percentage);
          },
          (error: any) => {
            console.log(error);
          }
        );
      }
    }
    this.clearFileData();


  }

  pushFileToStorage(key: string, file: File, n: number): Observable<number | undefined> {
    let date = new Date();
    let name = `${this.basePath}/${date.getFullYear()}_${date.getMonth()}_${date.getTime()}_${file.name}`
    const filePath = `${this.basePath}/${name}`;
    const storageRef = this.storage.ref(filePath);
    const uploadTask = this.storage.upload(filePath, file);

    uploadTask.snapshotChanges().pipe(
      finalize(() => {
        storageRef.getDownloadURL().subscribe(downloadURL => {
          console.log('File available at', downloadURL);
          this.db.list(`${this.basePath}/${key}/files`).push({ url: downloadURL, name: name, index: n })
        });
      })
    ).subscribe();
    return uploadTask.percentageChanges();
  }

  private clearFileData() {
    this.file.title = "";
    this.file.description = ""
    this.file.p_view = 0
    //
    this.file.status = 0
    this.file.type = 0
    this.file.price = ""
    this.file.rent = ""

    this.file.area = ""
    this.file.type_area = 0

    this.file.room_area = ""
    this.file.type_room_area = 0

    this.file.floor = ""
    this.file.project = ""
    //
    this.file.address = ""
    this.file.moo = ""
    this.file.road = ""
    this.file.city = ""
    this.file.amphoe = ""
    this.file.district = ""
    this.file.postal_code = ""
    this.file.google_map = ""
    //
    this.file.bedroom = ""
    this.file.bathroom = ""
    this.file.kitchen = ""
    this.file.living_room = ""
    this.file.parking = ""
    //
    this.file.air = ""
    this.file.tv = ""
    this.file.wifi = false;
    //
    this.file.nearby_places = ""

    let element = this.elementRef.nativeElement.querySelectorAll('#files input[type=file]')
    for (let e of element) {
      if (e.files[0]) {
        e.remove();
      }
    }
    //this.router.navigate(['users']);
    alert('บันทึกสำเร็จ')
  }

  onChange(event: any) {
    let div = this.elementRef.nativeElement.querySelector('#files')
    let element = this.elementRef.nativeElement.querySelectorAll('#files input[type=file]')
    let click = true;
    /*
        let imgs = this.elementRef.nativeElement.querySelectorAll('img');
        for (let img of imgs) {
          img.addEventListener("load", () => {
            
          })
        }*/


    for (let e of element) {

      if (e.files[0]) {
        let file, img: HTMLImageElement;
        file = e.files[0];
        img = new Image();
        let _URL = window.URL || window.webkitURL;
        let objectUrl = _URL.createObjectURL(file);
        img.addEventListener("load", () => {
          //alert(img.width + " " + img.height);
          _URL.revokeObjectURL(objectUrl);
        })
        img.src = objectUrl;
      } else {
        click = false;
      }
    }

    if (click) {
      const para = document.createElement("input");
      para.type = "file";
      para.accept = "image/*";
      para.className = "form-control";
      para.addEventListener("change", (event) => {
        this.onChange(event)
      })
      // Append to another element:
      div.appendChild(para);
    }
  }

}

class FileUpload {
  //
  title = "";
  description = ""
  //
  date_now!: number;
  p_view = 0
  //
  status = 0
  type = 0
  price = ""
  rent = ""

  area = ""
  type_area = 0

  room_area = ""
  type_room_area = 0

  floor = ""
  project = ""
  //
  address = ""
  moo = ""
  road = ""
  city = ""
  amphoe = ""
  district = ""
  postal_code = ""
  google_map = ""
  //
  bedroom = ""
  bathroom = ""
  kitchen = ""
  living_room = ""
  parking = ""
  //
  air = ""
  tv = ""
  wifi = false
  //
  nearby_places = ""
  //
  files: FormData | undefined
}

/*

import { Component, ElementRef, Inject, Input, OnInit } from '@angular/core';
import { ApiService } from '../../api.service'
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-add-project',
  templateUrl: './add-project.component.html',
  styleUrls: ['./add-project.component.css']
})
export class AddProjectComponent implements OnInit {

  @Input() fileUpload: Project | undefined;
  data: any | undefined;
  error: string | undefined;
  elementRef: ElementRef;


  constructor(private apiService: ApiService, @Inject(ElementRef) elementRef: ElementRef) {
    this.elementRef = elementRef
  }

  ngOnInit(): void {

  }
  formData = new FormData();

  onChange(event: any) {
    let div = this.elementRef.nativeElement.querySelector('#files')
    let element = this.elementRef.nativeElement.querySelectorAll('#files input[type=file]')
    let click = true;


for (let e of element) {

  if (e.files[0]) {
    let file, img: HTMLImageElement;
    file = e.files[0];
    img = new Image();
    let _URL = window.URL || window.webkitURL;
    let objectUrl = _URL.createObjectURL(file);
    img.addEventListener("load", () => {
      //alert(img.width + " " + img.height);
      _URL.revokeObjectURL(objectUrl);
    })
    img.src = objectUrl;
  } else {
    click = false;
  }
}

if (click) {
  const para = document.createElement("input");
  para.type = "file";
  para.accept = "image/*";
  para.className = "form-control";
  para.addEventListener("change", (event) => {
    this.onChange(event)
  })
  // Append to another element:
  div.appendChild(para);
}
      }

submit() {


  this.file.data_now = new Date();

  this.apiService.addProjeect(this.file).subscribe(
    (result) => {
      this.data = result;
      let element = this.elementRef.nativeElement.querySelectorAll('#files input[type=file]')
      for (let file of element) {
        if (file.files[0]) {
          this.formData = new FormData();
          this.formData.append("projectID", this.data.insertId)
          this.formData.append("files", file.files[0]);
          this.apiService.addIMG_ProjeectById(this.formData).subscribe();
        }
      }

      console.log(this.data);
    },
    (err) => {
      console.error(err);
      this.error = 'Failed to fetch data from the API';
    }
  );
}

file: Project = new Project();
    }
class Project {
  //
  title = "";
  description = ""
  //
  data_now: Date | undefined;
  p_view = 0
  //
  status = 0
  type = 0
  price = ""
  rent = ""

  area = ""
  type_area = 0

  room_area = ""
  type_room_area = 0

  floor = ""
  project = ""
  //
  address = ""
  moo = ""
  road = ""
  city = ""
  amphoe = ""
  district = ""
  postal_code = ""
  google_map = ""
  //
  bedroom = ""
  bathroom = ""
  kitchen = ""
  living_room = ""
  parking = ""
  //
  air = ""
  tv = ""
  wifi = false
  //
  nearby_places = ""
  //
  files: FormData | undefined
}
*/