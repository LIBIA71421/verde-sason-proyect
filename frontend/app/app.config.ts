import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, HTTP_INTERCEPTORS } from '@angular/common/http';

import { routes } from './app.routes';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

// Domain Use Cases
import { LoginUseCase } from './domain/use-cases/auth/login.use-case';
import { RegisterUseCase } from './domain/use-cases/auth/register.use-case';
import { LogoutUseCase } from './domain/use-cases/auth/logout.use-case';
import { GetCategoriesUseCase } from './domain/use-cases/product/get-categories.use-case';
import { GetProductsUseCase } from './domain/use-cases/product/get-products.use-case';
import { GetProductDetailUseCase } from './domain/use-cases/product/get-product-detail.use-case';
import { SearchProductsUseCase } from './domain/use-cases/product/search-products.use-case';
import { GetAllUsersUseCase } from './domain/use-cases/admin/get-all-users.use-case';
import { UpdateUserRoleUseCase } from './domain/use-cases/admin/update-user-role.use-case';
import { UpdateProductPriceUseCase } from './domain/use-cases/admin/update-product-price.use-case';
import { UpdateProductAvailabilityUseCase } from './domain/use-cases/admin/update-product-availability.use-case';

// Repository Tokens
import { AUTH_REPOSITORY } from './domain/repositories/auth.repository';
import { PRODUCT_REPOSITORY } from './domain/repositories/product.repository';
import { ADMIN_REPOSITORY } from './domain/repositories/admin.repository';

// Infrastructure Adapters
import { AuthApiAdapter } from './infrastructure/api/auth.api.adapter';
import { ProductApiAdapter } from './infrastructure/api/product.api.adapter';
import { AdminApiAdapter } from './infrastructure/api/admin.api.adapter';

// Application Services
import { AuthService } from './application/services/auth.service';
import { ProductService } from './application/services/product.service';
import { AdminService } from './application/services/admin.service';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    { provide: HTTP_INTERCEPTORS, useClass: AuthInterceptor, multi: true },

    // Domain Use Cases
    LoginUseCase,
    RegisterUseCase,
    LogoutUseCase,
    GetCategoriesUseCase,
    GetProductsUseCase,
    GetProductDetailUseCase,
    SearchProductsUseCase,
    GetAllUsersUseCase,
    UpdateUserRoleUseCase,
    UpdateProductPriceUseCase,
    UpdateProductAvailabilityUseCase,

    // Repository Implementations using tokens
    { provide: AUTH_REPOSITORY, useClass: AuthApiAdapter },
    { provide: PRODUCT_REPOSITORY, useClass: ProductApiAdapter },
    { provide: ADMIN_REPOSITORY, useClass: AdminApiAdapter },

    // Application Services
    AuthService,
    ProductService,
    AdminService,
  ],
};
