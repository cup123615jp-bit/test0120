import { Component, inject } from '@angular/core';
import {
  MAT_DIALOG_DATA,
    MatDialogActions,
    MatDialogContent,
    MatDialogRef,
    MatDialogTitle,
  } from '@angular/material/dialog';
@Component({
  selector: 'app-dialog',
  imports: [
    MatDialogActions,
    MatDialogContent,
    MatDialogTitle,
  ],
  templateUrl: './dialog.component.html',
  styleUrl: './dialog.component.scss'
})
export class DialogComponent {
//讓這個dialogRef全域變數 等於你后面宣告的DialogComponent
//后面要去做關閉才知道要關閉哪個dialog
readonly dialogRef = inject(MatDialogRef<DialogComponent>);
//讓data全域變數用來接收你開啟dialog時時傳遞進來的資料
readonly data = inject<any>(MAT_DIALOG_DATA);
//取消
cancel(){
    this.dialogRef.close();
}

//確定
certain(){
  this.dialogRef.close('allen');

}

}
