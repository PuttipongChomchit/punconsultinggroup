import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { ApiService } from '../../api.service';
import { AngularFireDatabase, AngularFireList } from '@angular/fire/compat/database';
import { Project } from 'src/app/model/projects';
import { map } from 'rxjs';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent implements OnInit {

  basePath = '/projects'
  file: any;
  data_show: any;
  data_all: any = [];
  data_ap: any = [];  //กิจการอพาร์ทเม้นท์
  data_a: any = []; //ห้องอพาร์ทเม้นท์ให้เช่า
  data_c: any = []; //คอนโดมิเนียม
  data_h: any = [];//บ้าน
  data_th: any = [];//ทาวน์เฮ้าส์
  data_l: any = [];//ที่ดิน
  data_ho: any = [];//โฮมออฟฟิศ
  data_ob: any = [];//อาคารสำนักงาน
  data_os: any = []; //พื้นที่สำนักงาน
  data_sr: any = []; //โชว์รูม
  data_sh: any = []; //อาคารพาณิชย์
  data_f: any = [];//โรงงาน / โกดัง
  data_ht: any = [];//โรงแรม / เกสเฮ้าส์ / รีสอร์ท
  data_oth: any = []; //ทรัพย์สินอื่นๆ

  elementRef: ElementRef;
  error: string | undefined;
  router: Router;
  constructor(@Inject(ElementRef) elementRef: ElementRef, router: Router, private api: ApiService,
    private db: AngularFireDatabase) {
    this.elementRef = elementRef;
    this.router = router;
  }

  selectType(type: string) {
    switch (type) {
      case 'all': this.data_show = this.data_all; break;
      case 'ap': this.data_show = this.data_ap; break;
      case 'a': this.data_show = this.data_a; break;
      case 'c': this.data_show = this.data_c; break;
      case 'h': this.data_show = this.data_h; break;
      case 'th': this.data_show = this.data_th; break;
      case 'l': this.data_show = this.data_l; break;
      case 'ho': this.data_show = this.data_ho; break;
      case 'ob': this.data_show = this.data_ob; break;
      case 'os': this.data_show = this.data_os; break;
      case 'sr': this.data_show = this.data_sr; break;
      case 'sh': this.data_show = this.data_sh; break;
      case 'f': this.data_show = this.data_f; break;
      case 'ht': this.data_show = this.data_ht; break;
      case 'oth': this.data_show = this.data_oth; break;
      default: this.data_show = this.data_all;
    }
    /*
        ap: กิจการอพาร์ทเม้นท์
        a: ห้องอพาร์ทเม้นท์ให้เช่า
        c: คอนโดมิเนียม
        h: บ้าน
        th: ทาวน์เฮ้าส์
        l: ที่ดิน
        ho: โฮมออฟฟิศ
        ob: อาคารสำนักงาน
        os: พื้นที่สำนักงาน
        sr: โชว์รูม
        sh: อาคารพาณิชย์
        f: โรงงาน / โกดัง
        ht: โรงแรม / เกสเฮ้าส์ / รีสอร์ท
        oth: ทรัพย์สินอื่นๆ
    */
  }

  getLink(id: any) {
    window.location.assign('/th/project-detail?id=' + id);
  }

  ngOnInit(): void {
    this.getFileUploads().snapshotChanges().pipe(
      map((changes: any[]) =>
        changes.map(c => ({ key: c.payload.key, ...c.payload.val() })).reverse()
      )
    ).subscribe((fileUploads) => {
      this.file = fileUploads;

      for (let item of this.file) {
        if (this.data_all.length < 6) {
          this.data_all.push(item)
        }
      }
      this.data_show = this.data_all;

      for (let item of this.file) {
        if (item.type == 'ap' && this.data_ap.length < 6) {
          this.data_ap.push(item)
        }
      }


      for (let item of this.file) {
        if (item.type == 'a' && this.data_a.length < 6) {
          this.data_a.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'c' && this.data_c.length < 6) {
          this.data_c.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'h' && this.data_h.length < 6) {
          this.data_h.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'th' && this.data_th.length < 6) {
          this.data_th.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'l' && this.data_l.length < 6) {
          this.data_l.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'ho' && this.data_ho.length < 6) {
          this.data_ho.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'ob' && this.data_ob.length < 6) {
          this.data_ob.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'os' && this.data_os.length < 6) {
          this.data_os.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'sr' && this.data_sr.length < 6) {
          this.data_sr.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'sh' && this.data_sh.length < 6) {
          this.data_sh.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'f' && this.data_f.length < 6) {
          this.data_f.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'ht' && this.data_ht.length < 6) {
          this.data_ht.push(item)
        }
      }

      for (let item of this.file) {
        if (item.type == 'oth' && this.data_oth.length < 6) {
          this.data_oth.push(item)
        }
      }


    });
  }

  getFileUploads_limit(numberItems: number): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref.limitToLast(numberItems).orderByChild(`date_now`));
  }

  getFileUploads(): AngularFireList<Project> {
    return this.db.list(this.basePath, ref =>
      ref.orderByChild(`date_now`));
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

  getTypeArea(type: string) {
    switch (type) {
      case '1': return 'ตารางเมตร';
      case '2': return 'ตารางวา';
      case '3': return 'ไร่';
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
    return 'data:image/jpg;base64,' + base64String;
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
