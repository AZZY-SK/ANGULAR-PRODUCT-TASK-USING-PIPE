import { Component, ElementRef, ViewChild } from '@angular/core';
import { IpostArr } from './shared/component/model/post';
import { postArr } from './shared/component/const/postsdata';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'Task1';

  postArr:IpostArr[]=postArr
     @ViewChild('input')input!:ElementRef<HTMLInputElement>

    onsubmit(){
        this.input.nativeElement.value='';
    }

       // summary pipe practice*
      
      // employe={
      //      name:'azzy',
      //      roll:'developer',
      //      age:23,
      //      address:'delhi',
      //      date:new Date(2026,11,4).toDateString()
      // }
}
