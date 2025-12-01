import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { catchError, Observable, throwError } from "rxjs";

export function ErrorStatusAlertInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    // 在此處可以加入對錯誤狀態碼的處理邏輯
    catchError((error) => {
      if (error.status === 401) {
        alert('未授權，請重新登入');
      } else if (error.status === 500) {
        alert('伺服器錯誤，請稍後再試');
      }
      return throwError(error);
    })
  );
}
