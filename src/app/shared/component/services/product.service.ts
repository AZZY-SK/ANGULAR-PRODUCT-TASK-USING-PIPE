import { Injectable } from '@angular/core';
import { IProduct } from '../model/product';
import { products } from '../const/productdata';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  
  ProductArr:IProduct[]=products
  constructor() { }
 
    fetchproducts(){
      return this.ProductArr;
    }

    category(){
        return this.ProductArr
    }

}
