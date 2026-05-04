import { Routes } from '@angular/router';
import { HomeComponent }           from './pages/home/home.component';
import { DishesListComponent }     from './pages/dishes-list/dishes-list.component';
import { DishAddComponent }        from './pages/dish-add/dish-add.component';
import { DishEditComponent }       from './pages/dish-edit/dish-edit.component';
import { CategoriesListComponent } from './pages/categories-list/categories-list.component';
import { CategoryFormComponent }   from './pages/category-form/category-form.component';
import { OrdersListComponent }     from './pages/orders-list/orders-list.component';
import { OrderCreateComponent }    from './pages/order-create/order-create.component';

export const routes: Routes = [
  { path: '',                      component: HomeComponent },

  { path: 'plats',                 component: DishesListComponent },
  { path: 'plats/ajouter',         component: DishAddComponent },
  { path: 'plats/edit/:id',        component: DishEditComponent },

  { path: 'categories',            component: CategoriesListComponent },
  { path: 'categories/ajouter',    component: CategoryFormComponent },
  { path: 'categories/edit/:id',   component: CategoryFormComponent },

  { path: 'commandes',             component: OrdersListComponent },
  { path: 'commandes/nouvelle',    component: OrderCreateComponent },

  { path: '**', redirectTo: '' }
];
