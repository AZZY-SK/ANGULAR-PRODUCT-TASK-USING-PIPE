import { Pipe, PipeTransform } from "@angular/core";
import { IProduct } from "../shared/component/model/product";


@Pipe({
    name: 'product'
})

export class ProductPipe implements PipeTransform {
    transform(value: IProduct[], searchval: string, category: string): IProduct[] {

        if (!searchval) {
            return value
        }


        //    if(!category){
        //         return value
        //    }else{
        //      return value.filter(produ8ct=>product.category.toLowerCase().includes(category.toLowerCase()))
        //    }

        return value.filter(product => {

            const matchesSearch = product.name.toLowerCase().includes(searchval.toLowerCase());

            const matchesCategory = !category ||
                product.category.toLowerCase() === category.toLowerCase();

            return matchesSearch && matchesCategory;

        });


    }
}