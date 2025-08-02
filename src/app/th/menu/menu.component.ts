import { Component, ElementRef, EventEmitter, Inject, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import { DeviceDetectorService } from 'ngx-device-detector';
@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.css']
})
export class MenuComponent implements OnInit {

  elementRef: ElementRef;
  router: Router;
  constructor(router: Router, @Inject(ElementRef) elementRef: ElementRef, private deviceService: DeviceDetectorService) {
    this.elementRef = elementRef;
    this.router = router;
  }

  url = "";
  bcm = "rgba(0, 0, 255, 0.03)";
  bco = "rgba(16, 8, 120, 0.9)";



  ngAfterContentChecked() {
    if (this.router.url != this.url) {
      if (this.router.url != '/th/main' && this.router.url != '/' || this.deviceService.isMobile()) {
        //scroll
        this.elementRef.nativeElement.querySelector('#menu').style.position = 'sticky';
        this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bco;
        this.elementRef.nativeElement.querySelector('#menu').style.color = "#fff";
        //filter-blur
        this.elementRef.nativeElement.querySelector('#filter').style.backgroundColor = "rgb(40, 160, 160, 0.4)";
      } else {
        //top
        this.elementRef.nativeElement.querySelector('#menu').style.position = 'fixed';
        this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bcm;
        this.elementRef.nativeElement.querySelector('#menu').style.color = "#000";
        //filter-blur
        this.elementRef.nativeElement.querySelector('#filter').style.backgroundColor = "rgb(255, 255, 255, 0.4)";
      }
      this.url = this.router.url;
      window.addEventListener("scroll", () => {
        if (this.router.url == '/th/main' && !this.deviceService.isMobile()) {
          this.elementRef.nativeElement.querySelector('#menu').style.position = 'fixed';
          if (window.scrollY >= 0) {//&& event.deltaY > 0
            //scroll
            this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bco;
            this.elementRef.nativeElement.querySelector('#menu').style.color = "#fff";
            this.elementRef.nativeElement.querySelector('#menu').style.boxShadow = "4px 4px 22px rgba(137, 43, 226, 0.45)";
            //filter-blur
            this.elementRef.nativeElement.querySelector('#filter').style.backgroundColor = "rgb(40, 160, 160, 0.4)";
          }
          if (window.scrollY < 100) {// && event.deltaY < 0
            //top
            this.elementRef.nativeElement.querySelector('#menu').style.backgroundColor = this.bcm;
            this.elementRef.nativeElement.querySelector('#menu').style.color = "#000";
            this.elementRef.nativeElement.querySelector('#menu').style.boxShadow = "none";
            //filter-blur
            this.elementRef.nativeElement.querySelector('#filter').style.backgroundColor = "rgb(255, 255, 255, 0.4)";
          }
        }
      });
    }
  }
  /*
    contactMove() {
      if (this.router.url != '/th/main' && this.router.url != '/') {
        this.router.navigate(['th/main']).finally(() => {
          const targetElement = document.getElementById('contact-main');
          targetElement?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' });
        })
      } else {
        const targetElement = document.getElementById('contact-main');
        targetElement?.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'nearest' })
      }
    }
  */
  ngOnInit(): void {
  }

}
