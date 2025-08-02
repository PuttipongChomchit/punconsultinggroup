import { Component, ElementRef, Inject, OnInit } from '@angular/core';

@Component({
  selector: 'app-main-eng',
  templateUrl: './main-eng.component.html',
  styleUrls: ['./main-eng.component.css']
})
export class MainEngComponent implements OnInit {
  elementRef: ElementRef<any>;

  constructor(@Inject(ElementRef) elementRef: ElementRef) { this.elementRef = elementRef; }

  ngOnInit(): void {
    this.elementRef.nativeElement.querySelector('#topnow')

  }
  load = true;
  ngAfterContentChecked() {
    if (this.load) {
      this.elementRef.nativeElement.querySelector('#topnow').style.display = "none";
      window.addEventListener("scroll", () => {
        let arrowtop = this.elementRef.nativeElement.querySelector('#topnow');
        if (window.scrollY >= 0) {//&& event.deltaY > 0
          arrowtop.style.display = "block";
        }
        if (window.scrollY < 100) {// && event.deltaY < 0
          arrowtop.style.display = "none";
        }
      });
      this.load = false;
    }
  }

  topnow() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }


}
