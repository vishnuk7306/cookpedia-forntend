import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

export const authgardGuard: CanActivateFn = () => {
  // dependance injection
  const router = inject(Router)

  if(sessionStorage.getItem("token")){
    //  autherized
     return true;

  }else{
    alert("unautherization access... please login ")
    router.navigateByUrl("/login")
     return false;
  }
 
};
