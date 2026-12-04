
  import { Directive,ElementRef,Renderer2,OnInit, HostListener } from "@angular/core";


  @Directive({
      selector:'[creditcard]'
  })


  export class CustomCreditCard implements OnInit{
        
       constructor(private el:ElementRef,
        private renderer:Renderer2
       ){

       }

       ngOnInit(): void {
            // this.renderer.setStyle(this.el.nativeElement, 'backgroundColor', '');
            // this.el.nativeElement.style.backgroundColor='yellow'
       }

        @HostListener('keyup',['$event'])
          validation(ev:Event){
                 let input=(ev.target as HTMLInputElement)

                   // remove spaces
                 let inputval=input.value.replace(/\s/g,'');

                    // set limit
                 if(inputval.length>16){
                      inputval=inputval.substring(0,16);
                 }

                 // check invalid characters
                if(/[^\d]/.test(inputval)){
                     input.nextElementSibling?.classList.remove('d-none');
                }else{
                   input.nextElementSibling?.classList.add('d-none');
                }

                   console.log(inputval)
                 input.value=this.formatcreditnum(inputval);

                   //update inputel

                
          }

              
               // formatcreditnum 
            
             formatcreditnum (data:string):string{             
              
                 let Arr:Array<string>=[]

                for(let i=0; i<data.length; i+=4){
                      Arr.push(data.slice(i, i+4 ))
                }
                
                   return Arr.join(" ")

             }


  }



// import { Directive,ElementRef,HostListener,OnInit,Renderer2 } from "@angular/core";

// @Directive({
//        selector:'[creditcard]'
// })

//   export class CustomCreditCard implements OnInit{
         
//      constructor(private el:ElementRef,
//           private renderer:Renderer2
//      ){

//      }
//         ngOnInit(): void {
             
//         }
//         @HostListener('keyup',['$event'])
//             validation(eve:Event){
//                  let inputel=(eve.target as HTMLInputElement);
//                  let inputval=inputel.value.replace(/\s/g,'');
//                      if(inputval.length>16){
//                           inputval=inputval.substring(0,16);
//                      }                        
//                     //    console.log(inputval);
//                     if(/[^\d]/.test(inputval)){
//                          inputel.nextElementSibling?.classList.remove('d-none');
//                     }else{
//                           inputel.nextElementSibling?.classList.add('d-none');
//                     }
//                       inputel.value=this.formatcreditcard(inputval);
//             }

//             formatcreditcard(data:string):string{
//                        let Arr:Array<string>=[]
//                        for(let i=0; i<data.length; i+=4){
//                               Arr.push(data.slice(i,i+4))
//                        }
                         
//                        return Arr.join(" ");
//             }
//   }
