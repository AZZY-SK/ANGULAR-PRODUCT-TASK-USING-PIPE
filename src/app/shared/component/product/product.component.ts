import { Component, OnInit,ViewChild } from '@angular/core';
import { ProductService } from '../services/product.service';
import { IProduct } from '../model/product';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {

  constructor(private _ProductService:ProductService) { }

  ngOnInit(): void {
  }

  selectedcatagory:string=''
  inputval:string=''
  products:IProduct[]=this._ProductService.fetchproducts();
  //  @ViewChild('select')select:string='';
  
      onsearch(ev:Event){
          let searchval=(ev.target as HTMLInputElement).value;
         this.inputval=searchval
      }

      oncategory(ev:Event){
         let selectcat=(ev.target as HTMLInputElement)
         this.selectedcatagory=selectcat.value
      }
}



