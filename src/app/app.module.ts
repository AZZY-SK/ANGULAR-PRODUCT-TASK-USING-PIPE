import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { Todo1Component } from './shared/component/todo/todo1/todo1.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { MatButtonModule } from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import { StudentComponent } from './shared/component/student tsk/student/student.component';
import { TododashboardComponent } from './shared/component/tododashboard/tododashboard.component';
import { TodoformComponent } from './shared/component/tododashboard/todoform/todoform.component';
import { TodolistComponent } from './shared/component/tododashboard/todolist/todolist.component';
import { FormsModule } from '@angular/forms';
import {MatDialogModule} from '@angular/material/dialog';
import { GetConfirmComponent } from './shared/component/get-confirm/get-confirm.component';
import { CommonModule } from '@angular/common';
import { MachineTestComponent } from './shared/component/machine-test/machine-test.component';
import { MachineTodo1Component } from './shared/component/machine-test/machine-todo1/machine-todo1.component';
import { MachineStudent1Component } from './shared/component/machine-test/machine-student1/machine-student1.component';
import { MachineBlog1Component } from './shared/component/machine-test/machine-blog1/machine-blog1.component';
import { PostdashboardComponent } from './shared/component/postdashboard/postdashboard.component';
import { PostFormComponent } from './shared/component/postdashboard/post-form/post-form.component';
import { PostCardComponent } from './shared/component/postdashboard/post-card/post-card.component';
import {MatCardModule} from '@angular/material/card';
import {MatDividerModule} from '@angular/material/divider';
import { CustomHighlightDirective } from './custom directive/cssAdvance.directive';
import{CustomCreditCard}from'./custom directive/cssCreditcard.directive'
import{SummaryPipe}from'./pipes/summary.pipe'
import{todopipe}from'./pipes/todo.pipe';
import { ProductComponent } from './shared/component/product/product.component';
import{ProductPipe}from './pipes/product.pipe'
@NgModule({
  declarations: [
    AppComponent,
    Todo1Component,
    StudentComponent,
    TododashboardComponent,
    TodoformComponent,
    TodolistComponent,
    GetConfirmComponent,
    MachineTestComponent,
    MachineTodo1Component,
    MachineStudent1Component,
    MachineBlog1Component,
    PostdashboardComponent,
    PostFormComponent,
    PostCardComponent,
    CustomHighlightDirective,
    CustomCreditCard,
    SummaryPipe,
    todopipe,
    ProductComponent,
    ProductPipe
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    BrowserAnimationsModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule,
    FormsModule,
    MatDialogModule,
    CommonModule,
    MatCardModule,
    MatDividerModule

  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
