import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'search'
})
export class SearchPipe implements PipeTransform {

  transform(allRecipes:any[],searchKey:string): any {
    let result:any =[]
    if(!allRecipes || searchKey==""){
      return allRecipes
    }
    result= allRecipes.filter((items:any)=>items.name.toLowerCase().includes(searchKey.toLowerCase()))
    return result;
  }

}
