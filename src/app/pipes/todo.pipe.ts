
import { Pipe,PipeTransform } from "@angular/core";
import moment from "moment";

@Pipe({
      name:'todo'
})

export class todopipe implements PipeTransform{
      
         transform(value: any) {
               return moment(value).fromNow();
         }
}