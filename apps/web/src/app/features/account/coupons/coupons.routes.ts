import { Routes } from '@angular/router';
import { CouponActionsService } from './services/coupon-actions.service';

/** A coupon has a page of its own. The list of them is a tab of the product catalogue. */
export const couponRoutes: Routes = [
  {
    path: '',
    providers: [CouponActionsService],
    children: [
      {
        path: '',
        redirectTo: '/account/products?tab=coupons',
        pathMatch: 'full',
      },
      {
        path: ':couponId',
        loadComponent: () =>
          import('./views/coupon-detail/coupon-detail.component').then(
            (m) => m.CouponDetailComponent
          ),
      },
    ],
  },
];
