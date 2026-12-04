
import { Pipe,PipeTransform  } from "@angular/core";


@Pipe({
     name:'summary'
       
})

export class SummaryPipe implements PipeTransform{
          transform(value: any,) {
              value=value.substring(0,50)+'...';
              return value;
          }

       
}