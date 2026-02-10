import { HttpInterceptorFn } from '@angular/common/http';

export class AuthInterceptor {
    // Functional interceptor approach for modern Angular
}

export const authInterceptor: HttpInterceptorFn = (req, next) => {
    const token = localStorage.getItem('auth_token'); // Consistent token key
    if (token) {
        const cloned = req.clone({
            setHeaders: {
                Authorization: `Bearer ${token}`
            }
        });
        return next(cloned);
    }
    return next(req);
};
