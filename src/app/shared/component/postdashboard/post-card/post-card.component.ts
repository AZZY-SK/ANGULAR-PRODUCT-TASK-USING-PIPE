import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { IpostArr } from '../../model/post';
import { ItodoArr } from '../../model/todo';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../../get-confirm/get-confirm.component';
import { MatSnackBar } from '@angular/material/snack-bar';



@Component({
  selector: 'app-post-card',
  templateUrl: './post-card.component.html',
  styleUrls: ['./post-card.component.scss']
})
export class PostCardComponent implements OnInit {

  constructor(private _MatDialog: MatDialog,
    private _MatSnackBar: MatSnackBar
  ) { }

  ngOnInit(): void {
  }

  @Output() editobj = new EventEmitter<IpostArr>;
  @Output() delteobj = new EventEmitter<string>;
  @Input() post!: IpostArr

  onedit(post: IpostArr) {
    this.editobj.emit(post);
  }

  ondelete(id: string) {

    let matconfig = new MatDialogConfig();
    matconfig.width = '400px';
    matconfig.disableClose = true;
    this._MatDialog.open(GetConfirmComponent, matconfig)
      .afterClosed()
      .subscribe(res => {
        if (res) {
          this.delteobj.emit(id);
          this._MatSnackBar.open(`POST WITH ID ${id} DELETED SUCCESSFULLY !!`, `close`, {
            horizontalPosition: 'left',
            verticalPosition: 'top',
            duration: 3000
          })
        }

      })
  }
}
