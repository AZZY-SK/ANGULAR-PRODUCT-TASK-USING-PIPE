
import { Directive, Renderer2,ElementRef ,HostListener, OnInit} from "@angular/core";

 @Directive({
      selector:'[appCustomHighlight]'
 })

 export class CustomHighlightDirective implements OnInit{
      
       constructor(private renderer:Renderer2,
        private el:ElementRef
       ){
            this.renderer.setStyle(this.el.nativeElement,'backgroundColor','yellow')

       }

          dafaultcolor!:string;
           @HostListener('mouseenter')
               onMouseEnter(){
                    this.renderer.setStyle(this.el.nativeElement,'backgroundColor','red')
               }
                @HostListener('mouseleave')
               onMouseOut(){
                    this.renderer.setStyle(this.el.nativeElement,'backgroundColor','grey')
               }
             
        ngOnInit(){
              this.renderer.setStyle(this.el.nativeElement,'backgroundColor','grey')
      }

 }



