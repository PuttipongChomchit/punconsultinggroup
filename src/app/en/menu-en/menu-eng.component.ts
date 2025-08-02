import { Component, ElementRef, Inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-menu-eng',
  templateUrl: './menu-eng.component.html',
  styleUrls: ['./menu-eng.component.css']
})
export class MenuEngComponent implements OnInit {

  elementRef: ElementRef;
  router: Router;
  constructor(router: Router, @Inject(ElementRef) elementRef: ElementRef) {
    this.elementRef = elementRef;
    this.router = router;
  }

  url = "";
  bcm = "rgba(0, 0, 255, 0.04)";
  bco = "rgb(219, 224, 225)";

  ngAfterContentChecked() {
    if (this.router.url != this.url) {
      if (this.router.url != '/eng/main' && this.router.url != '/') {
        this.elementRef.nativeElement.querySelector('#menu').style.position = 'sticky';
        this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bco;
      } else {
        this.elementRef.nativeElement.querySelector('#menu').style.position = 'fixed';
        this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bcm;
      }
      this.url = this.router.url;
      window.addEventListener("scroll", () => {
        if (this.router.url == '/eng/main') {
          this.elementRef.nativeElement.querySelector('#menu').style.position = 'fixed';
          if (window.scrollY >= 0) {//&& event.deltaY > 0
            this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bco;
          }
          if (window.scrollY < 100) {// && event.deltaY < 0
            this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bcm;
          }
        }
      });
    }
  }

  ngOnInit(): void {
  }

}
