import { NestInterceptor, ExecutionContext, CallHandler } from "@nestjs/common";
import { Observable } from "rxjs";
import { tap } from "rxjs/operators";



export class PerformanceInterceptor implements NestInterceptor {
    intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
        const start = Date.now(); 
        console.log(`Execution time: ${start}ms`);
        return next.handle().pipe(
            tap(() => {
                const end = Date.now();
                console.log(`Execution time: ${end - start}ms`);
            })
        );
    }
}