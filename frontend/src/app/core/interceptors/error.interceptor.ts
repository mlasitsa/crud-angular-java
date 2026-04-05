import type {
	HttpErrorResponse,
	HttpEvent,
	HttpHandler,
	HttpInterceptor,
	HttpRequest,
} from "@angular/common/http";
import { Injectable } from "@angular/core";
import { type Observable, throwError } from "rxjs";
import { catchError } from "rxjs/operators";

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
	intercept(
		request: HttpRequest<any>,
		next: HttpHandler,
	): Observable<HttpEvent<any>> {
		return next.handle(request).pipe(
			catchError((error: HttpErrorResponse) => {
				let errorMsg = "An error occurred";

				if (error.error instanceof ErrorEvent) {
					// Client-side error
					errorMsg = error.error.message;
				} else {
					// Server-side error
					if (error.status === 400) {
						errorMsg = "Bad request";
					} else if (error.status === 401) {
						errorMsg = "Unauthorized access";
					} else if (error.status === 403) {
						errorMsg = "Access forbidden";
					} else if (error.status === 404) {
						errorMsg = "Resource not found";
					} else if (error.status === 500) {
						errorMsg = "Internal server error";
					}
				}

				console.error("HTTP Error:", errorMsg, error);
				return throwError(() => error);
			}),
		);
	}
}
