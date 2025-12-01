import { HttpEvent, HttpHandlerFn, HttpRequest } from "@angular/common/http";
import { Observable } from "rxjs";

export function ApiKeyInterceptor(req: HttpRequest<unknown>, next: HttpHandlerFn): Observable<HttpEvent<unknown>> {
  // 從 localStorage 取得 API Key，並加到 Header 中
  const apiKey = localStorage.getItem('apiKey') || '';
  console.log('ApiKeyInterceptor 攔截到請求，Header 加上 API Key: ', apiKey);
  req = req.clone({
      setHeaders: {
        'x-api-key': apiKey
      }
    });
  return next(req);
}
