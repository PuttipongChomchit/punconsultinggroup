import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-slide-main',
  templateUrl: './slide-main.component.html',
  styleUrls: ['./slide-main.component.css']
})
export class SlideMainComponent implements OnInit {

  id: string = ''
  data: any;
  imgs = [
    "../assets/img/background-th.jpg",
    "../assets/img/background-th.jpg"
  ]
  elementRef: ElementRef;
  error: string | undefined;
  constructor(@Inject(ElementRef) elementRef: ElementRef, private route: ActivatedRoute) { this.elementRef = elementRef; }

  slideMax = 10;
  slideTime = 0;
  ngOnInit(): void {
    let slide = () => {
      setTimeout(() => {
        if (this.slideTime >= this.slideMax) {
          this.nextIMG();
          this.resetSlideTime();
        } else {
          this.slideTime++;
        }
        slide();
      }, 1000)
    }
    slide();
  }

  resetSlideTime() {
    this.slideTime = 0;
  }

  n = 0;

  nextIMG() {
    if (this.n < (this.imgs.length - 1)) {
      this.n++;
      this.changeIMG();
    } else {
      this.n = 0;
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
    this.resetSlideTime();
  }

  selectIMG(n: any) {
    this.n = n;
    this.changeIMG();
  }

  first(i: any) {
    if (i == this.n) return 'selected'
    return ''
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
}
