import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ItodoArr } from '../../model/todo';
import { todoArr } from '../../const/tododata';
import { UuidService } from '../../services/uuid.service';
import { MatSnackBar } from '@angular/material/snack-bar';
// import { get } from 'http';


@Component({
  selector: 'app-machine-todo1',
  templateUrl: './machine-todo1.component.html',
  styleUrls: ['./machine-todo1.component.scss']
})
export class MachineTodo1Component implements OnInit {

  constructor(private _UuidService:UuidService,
    private _MatSnackBar:MatSnackBar
  ) { }

  ngOnInit(): void {
  }
      
  @ViewChild('todoitem')todoitem!:ElementRef<HTMLInputElement>;
  @ViewChild('iscompleted')iscompleted!:ElementRef<HTMLInputElement>;
   isineditmode=false;
   editid=''
   todoArr:ItodoArr[]=todoArr

  //  onsubmit(){
  //      let newobj={
  //         todoitem:this.todoitem.nativeElement.value,
  //         iscompleted:this.iscompleted.nativeElement.value=="true"?true:false,
  //         todoid:this._UuidService.uniqueId()
  //      }

  //        this.todoitem.nativeElement.value='';
  //        this.iscompleted.nativeElement.value='';

  //     //  console.log(newobj)
  //       this.todoArr.unshift(newobj)
  //     this._MatSnackBar.open(`NEW TODO ADDED SUCCESSFULLY :)`,`close`,{
  //           horizontalPosition:'left',
  //           verticalPosition:'top',
  //           duration:3000
  //     })
  //  }

  //  onedit(todo:ItodoArr){
  //      this.editid=todo.todoid;
  //        this.todoitem.nativeElement.value=todo.todoitem;
  //        this.iscompleted.nativeElement.value=todo.iscompleted==true?'true':'false';  
  //       //  console.log(this.editid);   
  //        this.isineditmode=true;

  //  }

  //  onupdate(){
  //     let updatedobj={
  //         todoitem:this.todoitem.nativeElement.value,
  //         iscompleted:this.iscompleted.nativeElement.value=="true"?true:false,
  //         todoid:this.editid
  //      }

  //      const getindex=this.todoArr.findIndex(t=>t.todoid==this.editid);
  //      this.todoArr[getindex]=updatedobj;

  //       this.todoitem.nativeElement.value=''
  //         this.iscompleted.nativeElement.value=''
          
  //     this._MatSnackBar.open(`TODO WITH ID ${this.editid} UPDATED SUCCESSFULLY`,`CLOSE`,{
  //        horizontalPosition:'left',
  //        verticalPosition:'top',
  //        duration:3000
  //     })

  //  }

  // ondelete(todoid:string){
  //   let getconfirmation=confirm(`are you sure you want to delete todo with id ${todoid}`)
  //     if(getconfirmation){
  //        const getindex= this.todoArr.findIndex(t=>t.todoid===todoid);
  //      this.todoArr.splice(getindex,1);   
       
  //      this._MatSnackBar.open(`TODO WITH ID ${todoid} DELETED SUCCESSFULLY`,`CLOSE`,{
  //        horizontalPosition:'left',
  //        verticalPosition:'top',
  //        duration:3000
  //     })
  //      }

         
  // }

     
  

}
