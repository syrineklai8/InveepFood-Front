import { Routes } from '@angular/router';
import { BlankComponent } from './layouts/blank/blank.component';
import { FullComponent } from './layouts/full/full.component';
//Manger Interface
import { CreateOrderSupplierComponent } from './components/Interface-Manager/Stock-management/create-order-supplier/create-order-supplier.component';
import { LoginComponent } from './components/login/login.component';
import { SignupComponent } from './components/signup/signup.component';
import { CreateStaffComponent } from './components/Interface-Manager/Staff-management/create-staff/create-staff.component';
import { ListStaffComponent } from './components/Interface-Manager/Staff-management/list-staff/list-staff.component';
import { EditStaffComponent } from './components/Interface-Manager/Staff-management/edit-staff/edit-staff.component';
import {DocumentArchiveComponent} from './components/Interface-Manager/Stock-management/document-archive/document-archive.component';
import { StaticAnalyseComponent } from './components/Interface-Manager/Stock-management/static-analyse/static-analyse.component';
import {TableListComponent} from './components/Interface-Manager/Stock-management/table-list/table-list.component';
//product
import { CreateProductComponent } from './components/Interface-Manager/Stock-management/Product/create-product/create-product.component';
import { ListProductComponent } from './components/Interface-Manager/Stock-management/Product/list-product/list-product.component';
import { EditProductComponent } from './components/Interface-Manager/Stock-management/Product/edit-product/edit-product.component'; 
import { DeleteProductComponent } from './components/Interface-Manager/Stock-management/Product/delete-product/delete-product.component';
import { AchatListComponent } from './components/Interface-Manager/Stock-management/Product/achat-list/achat-list.component';
//Supplier
import { CreateSupplierComponent } from './components/Interface-Manager/Stock-management/Supplier/create-supplier/create-supplier.component';
import { ListSupplierComponent } from './components/Interface-Manager/Stock-management/Supplier/list-supplier/list-supplier.component';
import { EditSupplierComponent } from './components/Interface-Manager/Stock-management/Supplier/edit-supplier/edit-supplier.component';
import { DeleteSupplierComponent } from './components/Interface-Manager/Stock-management/Supplier/delete-supplier/delete-supplier.component';
//product-order
import { CommandeProductComponent } from './components/Interface-Manager/Stock-management/product-order/commande-product/commande-product.component'; 
//dishes
import { CreateDishesComponent } from './components/Interface-Manager/Stock-management/Dishes/create-dishes/create-dishes.component';
import { ListDishesComponent } from './components/Interface-Manager/Stock-management/Dishes/list-dishes/list-dishes.component';
import { EditDishesComponent } from './components/Interface-Manager/Stock-management/Dishes/edit-dishes/edit-dishes.component';
import { DeleteDishesComponent } from './components/Interface-Manager/Stock-management/Dishes/delete-dishes/delete-dishes.component';
//Waiter Interface
import { CreateOrderComponent } from './components/Interface-Staff/Waiter/create-order/create-order.component';
import { EditOrderComponent } from './components/Interface-Staff/Waiter/edit-order/edit-order.component';
import { ListOrderComponent } from './components/Interface-Staff/Waiter/list-order/list-order.component';
//Chef Interface
import { ListOrdreChefComponent } from './components/Interface-Staff/Chef/list-ordre-chef/list-ordre-chef.component';
import { ListProductChefComponent } from './components/Interface-Staff/Chef/list-product-chef/list-product-chef.component';
import { RecipesComponent } from './components/Interface-Staff/Chef/recipes/recipes.component';
//Cashier Interface
import { BillListComponent } from './components/Interface-Staff/Caissier/bill-list/bill-list.component';
import {AddOrderForCashierComponent} from './components/Interface-Staff/Caissier/add-order-for-cashier/add-order-for-cashier.component';
import {TableStatusComponent} from './components/Interface-Staff/Caissier/table-status/table-status.component';
//Auth Guard
import { AuthGuard } from './AuthGuard';
import { ResetPasswordComponent } from './components/ResetPassword/reset-password.component';
import { ForgotPasswordComponent } from './components/ForgotPassword/forgot-password.component';
import { HomeComponent } from './components/Home/home/home.component';
import { WelcomePageComponent } from './components/welcome-page/welcome-page.component';
import { SignupClientComponent } from './components/signup-client/signup-client.component';
//cilent interface 
import { OrderDishesComponent } from './components/Interfaace-client/order-dishes/order-dishes.component';
//livreur interface
import { OrderForDeliveryComponent } from './components/Interface-Staff/deliveryman/order-for-delivery/order-for-delivery.component';
//profile 
import { ProfileComponent } from './components/profile/profile.component';
import {SettingsComponent} from './components/settings/settings.component';
export const routes: Routes = [
  {
    path: '',
    component: FullComponent,
     canActivate: [AuthGuard],
    children: [
      {
        path: '',
        redirectTo: '/welcome-page',
        pathMatch: 'full',
      },
     {
        path: 'welcome-page',
        component: WelcomePageComponent
      },
      {
        path: 'settings',
        component: SettingsComponent
      },
      {
        path: 'dashboard',
        loadChildren: () =>
          import('./pages/pages.routes').then((m) => m.PagesRoutes),
        
      },
       {
        path: 'create-order-supplier',
        component: CreateOrderSupplierComponent
      },
       
      // Supplier Management Routes
      
{
        path: 'create-supplier',
        component: CreateSupplierComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      {
        path: 'list-supplier',
        component: ListSupplierComponent,
        canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      {
        path: 'edit-supplier',
        component: EditSupplierComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      {
        path: 'delete-supplier',
        component: DeleteSupplierComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
  {
        path: 'manage-stuff',
        component: CreateStaffComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      //Document Archive
      {
        path: 'document-archive',
        component: DocumentArchiveComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      //Chef Interface
      {
        path: 'list-order-for-chef',
        component: ListOrdreChefComponent,
         canActivate: [AuthGuard],
  data: { role: ['CHEF'] }
      },
      {
        path: 'list-product-for-chef',
        component: ListProductChefComponent,
         canActivate: [AuthGuard],
  data: { role: ['CHEF'] }
      },
       {
        path: 'recipes-prediction',
        component: RecipesComponent,
         canActivate: [AuthGuard],
  data: { role: ['CHEF'] }
      },

      // Product Management Routes
       {
        path: 'create-product',
        component: CreateProductComponent
      },

       {
        path: 'list-product',
        component: ListProductComponent,
         canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
       {
        path: 'edit-product/:id',
        component: EditProductComponent,
         canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      
       {
        path: 'delete-product',
        component: DeleteProductComponent
      },
      // Dishes Management Routes
       {
        path: 'create-dishes',
        component: CreateDishesComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },

       {
        path: 'list-dishes',
        component: ListDishesComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
       {
        path: 'edit-dishes',
        component: EditDishesComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
       {
        path: 'delete-dishes',
        component: DeleteDishesComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
       {
        path: 'command-product',
        component: CommandeProductComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
          {
        path: 'achat-product',
        component: AchatListComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
         {
        path: 'statistic-analyse',
        component: StaticAnalyseComponent,
          canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },
      //table management
          {
        path: 'list-table',
        component: TableListComponent,
         canActivate: [AuthGuard],
  data: { role: ['MANAGER'] } 
      },

      // cashier Interface
      {
        path: 'bill-list',
        component: BillListComponent,
          canActivate: [AuthGuard],
  data: { role: ['CASHIER'] } 
      },
         {
        path: 'order-by-cashier',
        component: AddOrderForCashierComponent,
          canActivate: [AuthGuard],
  data: { role: ['CASHIER'] } 
      },
         {
        path: 'table-status',
        component: TableStatusComponent,
          canActivate: [AuthGuard],
  data: { role: ['CASHIER'] } 
      },
      
      //clinet Interface
    
        {
        path: 'order-dishes-for-client',
        component: OrderDishesComponent,
          canActivate: [AuthGuard],
  data: { role: ['null'] } 
      },
            // Dishes Management Routes
            {
        path: 'create-order',
        component: CreateOrderComponent,
          canActivate: [AuthGuard],
  data: { role: ['WAITER'] } 
      },
       {
        path: 'list-order',
        component: ListOrderComponent,
          canActivate: [AuthGuard],
  data: { role: ['WAITER'] } 
      },
      {
        path: 'edit-order',
        component: EditOrderComponent,
          canActivate: [AuthGuard],
  data: { role: ['WAITER'] } 
      },
       {
        path: 'delivery-order',
        component: OrderForDeliveryComponent,
          canActivate: [AuthGuard],
  data: { role: ['DELIVERYMAN'] } 
      },
       {
        path: 'profile',
        component: ProfileComponent,
          canActivate: [AuthGuard],
  data: { role: ['DELIVERYMAN','WAITER','CHEF','MANAGER','null'] } 
      },
      {
        path: 'ui-components',
        loadChildren: () =>
          import('./pages/ui-components/ui-components.routes').then(
            (m) => m.UiComponentsRoutes
          ),
      },
      {
        path: 'extra',
        loadChildren: () =>
          import('./pages/extra/extra.routes').then((m) => m.ExtraRoutes),
      },
    ],
  },
  {
    path: '',
    component: BlankComponent,
    children: [
      {
        path: 'authentication',
        loadChildren: () =>
          import('./pages/authentication/authentication.routes').then(
            (m) => m.AuthenticationRoutes
          ),
      },
       { path: 'signup', component: SignupComponent },

       {
        path: 'login',
        component: LoginComponent
      },
      {
        path: 'home',
        component: HomeComponent
      },
      {
        path: 'Signup-client',
        component: SignupClientComponent
      },
     
      
      
      
{
  path: 'forgot-password', component: ForgotPasswordComponent},
{
  path: 'reset-password',component: ResetPasswordComponent},
    ],
  },
  {
    path: '**',
    redirectTo: 'authentication/error',
  },
];
