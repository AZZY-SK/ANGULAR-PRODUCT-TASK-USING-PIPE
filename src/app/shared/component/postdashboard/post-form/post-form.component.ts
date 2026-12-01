import { NgFor } from '@angular/common';
import { identifierName } from '@angular/compiler';
import { Component, OnInit, Output, ViewChild, EventEmitter, Input, OnChanges, SimpleChanges } from '@angular/core';
import { NgForm } from '@angular/forms';
import { UuidService } from '../../services/uuid.service';
import { IpostArr } from '../../model/post';
import { MatSnackBar } from '@angular/material/snack-bar';


@Component({
  selector: 'app-post-form',
  templateUrl: './post-form.component.html',
  styleUrls: ['./post-form.component.scss']
})
export class PostFormComponent implements OnInit {

  constructor(private _UuidService: UuidService,
    private _MatSnackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }
   

  isineditmode = false;
  @ViewChild('form') form!: NgForm;
  @Output() newpost = new EventEmitter<IpostArr>();
  @Output() updatepost=new EventEmitter<IpostArr>();
  @Input() editobj!: IpostArr

  ngOnChanges(changes: SimpleChanges): void {
    let newchanges = changes["editobj"].currentValue;
    if (newchanges) {
      this.form.form.patchValue(newchanges);
      this.isineditmode = true;
    }
  }

  onsubmit() {
    if (this.form.invalid) {
      this.form.form.markAllAsTouched();
      return;
    }
    let newobj = {
      ...this.form.form.value,
      id: this._UuidService.uniqueId().toString()
    }
    // console.log(newobj);
    this.newpost.emit(newobj)
    this.form.reset()
    this._MatSnackBar.open(`NEW POST ADDED SUCCESSFULLY !!`, `CLOSE`, {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }

    onupdate(){
       let updatedobj= this.form.form.value;
       updatedobj.id=this.editobj.id;
      //  console.log(updatedobj)
      this.form.form.reset();
       this.updatepost.emit(updatedobj);
           this._MatSnackBar.open(`POST WITH ID ${this.editobj.id}UPDATED SUCCESSFULLY !!`, `CLOSE`, {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
        this.isineditmode=false;

    }

}
