import { Component, OnInit } from '@angular/core';
import { postArr } from '../const/postsdata';
import { IpostArr } from '../model/post';

@Component({
  selector: 'app-postdashboard',
  templateUrl: './postdashboard.component.html',
  styleUrls: ['./postdashboard.component.scss']
})
export class PostdashboardComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  postArr: IpostArr[] = postArr;
  editobj!: IpostArr

  onnewpost(post: IpostArr) {
    this.postArr.unshift(post);

  }
  onedit(editobj: IpostArr) {
    this.editobj = editobj;

  }

  onupdate(post: IpostArr) {
    //  console.log(post) 
    let getindex = this.postArr.findIndex(p => p.id === post.id)
    this.postArr[getindex] = post;
  }

  ondelete(id: string) {
    let getindex = this.postArr.findIndex(p => p.id === id);
    this.postArr.splice(getindex, 1);
  }

  trackById(index: number, post: IpostArr) {
    return post.id;
  }

}
