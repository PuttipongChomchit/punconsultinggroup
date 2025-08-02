import { Component, ElementRef, Inject } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'punconsultinggroup';
  elementRef: ElementRef;
  router: Router;
  constructor(router: Router, @Inject(ElementRef) elementRef: ElementRef) {
    this.elementRef = elementRef;
    this.router = router;

  }

  ngOnInit(): void {
    /*
    window.addEventListener("load", function () {
      // loaded
      if (document.readyState == "complete") {
        alert("Your page is loaded");
      }
    }, false);
*/
  }

}
