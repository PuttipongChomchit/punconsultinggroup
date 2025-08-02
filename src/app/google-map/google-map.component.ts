import { Component, ElementRef, Inject, Input, OnInit } from '@angular/core';

@Component({
  selector: 'app-google-map',
  templateUrl: './google-map.component.html',
  styleUrls: ['./google-map.component.css']
})
export class GoogleMapComponent implements OnInit {
  @Input('srcMap') map: any;
  elementRef: ElementRef
  constructor(@Inject(ElementRef) elementRef: ElementRef) {
    this.elementRef = elementRef;
  }

  ngOnInit(): void {

  }

  ngAfterViewInit() {
    this.elementRef.nativeElement.querySelector('#maps').src = this.map;
  }

}
