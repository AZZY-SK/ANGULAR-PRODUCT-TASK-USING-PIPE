import { Component, OnInit,ViewChild,ElementRef } from '@angular/core';
import { IblogArr } from '../../model/blog';
import { blogArr } from '../../const/blogsdata';
import { MatSnackBar } from '@angular/material/snack-bar';
import { UuidService } from '../../services/uuid.service';


@Component({
  selector: 'app-machine-blog1',
  templateUrl: './machine-blog1.component.html',
  styleUrls: ['./machine-blog1.component.scss']
})
export class MachineBlog1Component implements OnInit {

  constructor(private _MatSnackBar:MatSnackBar,
    private _UuidService:UuidService
  ) { }

  ngOnInit(): void {
  }

   @ViewChild('title') title !: ElementRef<HTMLInputElement>
  @ViewChild('author')  author !: ElementRef<HTMLInputElement>
  @ViewChild('content')  content !: ElementRef<HTMLInputElement>

  blogArr:IblogArr[]=blogArr
  isineditmode=false;
  updateId:string=''

     onsubmit(){
              const new_Blog: IblogArr ={
      title: this.title.nativeElement.value,
      author: this.author.nativeElement.value,
      content: this.content.nativeElement.value,
      id: this._UuidService.uniqueId()
    }
    
    this.blogArr.unshift(new_Blog);

    this._MatSnackBar.open(` new Blog added successfully!!!`,`close`,{
      horizontalPosition:'left',
      verticalPosition:'top',
      duration:3000
    });

    this.title.nativeElement.value =''
    this.author.nativeElement.value =''
     this.content.nativeElement.value =''

     }

     onedit(blog:IblogArr){
           this.isineditmode=true;
              this.updateId = blog.id
    this.title.nativeElement.value = blog.title
    this.author.nativeElement.value = blog.author
     this.content.nativeElement.value = blog.content
     }

     onupdate(){
               const Updated_Blog: IblogArr ={
      title : this.title.nativeElement.value,
      author: this.author.nativeElement.value,
      content: this.content.nativeElement.value,
      id: this.updateId
    }
        const updateIdx = this.blogArr.findIndex(b => b.id === this.updateId)
    this.blogArr[updateIdx] = Updated_Blog;

    this._MatSnackBar.open(`Blog with id: ${this.updateId} is updated successfully!!!`,`close`,{
       horizontalPosition:'left',
       verticalPosition:'top',
       duration:3000
    })
     this.title.nativeElement.value =''
    this.author.nativeElement.value =''
     this.content.nativeElement.value =''
     this.isineditmode = false
     }

     ondelete(id:string){
      let getConfirm = confirm(`Are you sure, you want to delete blog with id: ${id}`);

       if(getConfirm){
      let removeIdx = this.blogArr.findIndex(b => b.id === id)

      this.blogArr.splice(removeIdx, 1)

      this._MatSnackBar.open(`Blog with id: ${id} is removed successfully!!!`,`close`,{
        horizontalPosition:'left',
        verticalPosition:'top',
        duration:3000
      });
    }

     }
}
