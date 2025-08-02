import { Component, OnInit, Input, ElementRef, ViewChild } from '@angular/core';
import { HttpClient, HttpEventType, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-image-loader',
  templateUrl: './image-loader.component.html',
  styleUrls: ['./image-loader.component.css']
})
export class ImageLoaderComponent implements OnInit {

  @Input('imageSource') imageSource: any;
  @Input('heightSource') heightSource: any;
  @Input('widthSource') widthSource: any;
  @Input('styleSource') styleSource: any;

  @ViewChild('divIntersectContainer') divIntersectContainer: ElementRef | undefined;
  @ViewChild('imageEl') imageEl: ElementRef | undefined;
  @ViewChild('imageProgress') imageProgress: ElementRef | undefined;

  constructor(private http: HttpClient) { }

  ngOnInit(): void {
  }

  observerCallback(entries: string | any[], observer: { unobserve: (arg0: any) => void; }) {

    for (let i = 0; i < entries.length; i++) {
      let entry = entries[i];
      if (entry.isIntersecting
        && entry.target.className === 'intersectContainer' && this.imageProgress && this.imageEl) {
        entry.target.querySelector('.lds-ring').className = 'hidden';
        this.imageProgress.nativeElement.className = 'imageProgress';
        let imgSrc = this.imageEl.nativeElement.getAttribute('data-imagesrc');

        this.http.get(imgSrc,
          {
            responseType: 'blob',
            reportProgress: true,
            observe: "events",
            headers: new HttpHeaders(
              { 'Content-Type': 'application/json' })
          })
          .subscribe((event: any) => {
            if (event.type === HttpEventType.DownloadProgress && this.imageProgress) {
              const percentage = 100 / event.total * event.loaded;
              this.imageProgress.nativeElement.value = percentage;
            }

            if (event.type === HttpEventType.Response && this.imageEl) {
              entry.target.className = 'hidden';
              this.imageEl.nativeElement.src = window.URL.createObjectURL(event.body);
              this.imageEl.nativeElement.className = '';
            }
            if (this.imageEl) {
              if (this.heightSource != '') {
                this.styleSource = 'height:' + this.heightSource + ';' + this.styleSource;
              }
              if (this.widthSource != '') {
                this.styleSource = 'width:' + this.widthSource + ';' + this.styleSource;
              }
              this.imageEl.nativeElement.style = this.styleSource;
            }

          });

        observer.unobserve(entry.target);
      }
    }
  }

  ngAfterViewInit() {

    let options = {
      root: null,
      rootMargin: '0px',
      threshold: 1
    };

    let observer = new IntersectionObserver(this.observerCallback.bind(this), options);
    if (this.divIntersectContainer) {
      observer.observe(this.divIntersectContainer.nativeElement);
    }
  }

}
