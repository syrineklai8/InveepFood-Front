import { NavItem } from './nav-item/nav-item';
import { TranslateModule } from '@ngx-translate/core';

export const navItems: NavItem[] = [
  {
    navCap: 'Home',
      allowedRoles: [ 'MANAGER','CASHIER'] // ou tous les rôles pertinents

  },
  {
    displayName: 'Dashboard',
    iconName: 'layout-grid-add',
    route: '/dashboard',
      allowedRoles: [ 'MANAGER',] // ou tous les rôles pertinents

  },
  {
    displayName: 'Statistiques',
    iconName: 'layout-grid-add',
    route: '/statistic-analyse',
      allowedRoles: [ 'MANAGER',] // ou tous les rôles pertinents

  },

 /* {
    displayName: 'Analytical',
    iconName: 'aperture',
    route: '/create-order-supplier',
    chip: false,
    external: false,
    chipClass: 'bg-light-secondary text-secondary',
    chipContent: 'PRO',
      allowedRoles: [ 'MANAGER'] // ou tous les rôles pertinents

  },
 */

 

  {
    navCap: 'Management',
        allowedRoles: ['MANAGER']

  },
  {
    displayName: 'Stock',
    iconName: 'archive',
    route: '/list-product',
            allowedRoles: ['MANAGER']

  },
  {
    displayName: 'Plats',
    iconName: 'archive',
    route: '/list-dishes',
            allowedRoles: ['MANAGER']

  },
  {
    displayName: 'Tables',
    iconName: 'archive',
    route: '/list-table',
            allowedRoles: ['MANAGER']

  },
   {
    displayName: 'Fournisseurs',
    iconName: 'archive',
    route: '/list-supplier',
            allowedRoles: ['MANAGER']

  },
 
  {
    displayName: 'Commande de produit',
    iconName: 'archive',
    route: '/command-product',
            allowedRoles: ['MANAGER']

  },
  {
    displayName: 'Achat de produit',
    iconName: 'archive',
    route: '/achat-product',
            allowedRoles: ['MANAGER']

  },
  
   {
    displayName: 'Personnel',
    iconName: 'archive',
    route: '/manage-stuff',
            allowedRoles: ['MANAGER']

  },
 
  {
    displayName: 'Documents ',
    iconName: 'file-text',
    route: '/document-archive',
            allowedRoles: ['MANAGER']

  },
     {
    displayName: 'Ordre',
    iconName: 'archive',
    route: '/order-by-cashier',
            allowedRoles: ['CASHIER']

  },
    {
    displayName: 'Facture de commandes',
    iconName: 'archive',
    route: '/bill-list',
            allowedRoles: ['CASHIER']

  },
      {
    displayName: 'Tables ',
    iconName: 'archive',
    route: '/table-status',
            allowedRoles: ['CASHIER']

  },
 
  
 
  
 

  
 
  {
    navCap: 'Orders',
        allowedRoles: ['WAITER']

  },
 {
    displayName: 'Nouvelle Ordre',
    iconName: 'brand-dribbble',
    route: '/create-order',
            allowedRoles: ['WAITER']

  },
  {
    displayName: 'Liste des commandes',
    iconName: 'brand-dribbble',
    route: '/list-order',
            allowedRoles: ['WAITER']

  },
  {
    navCap: 'CHEF',
        allowedRoles: ['CHEF']

  },
 {
    displayName: 'Ordres',
    iconName: 'brand-dribbble',
    route: '/list-order-for-chef',
            allowedRoles: ['CHEF']

  },
    {
    displayName: ' Recettes',
    iconName: 'brand-dribbble',
    route: '/recipes-prediction',
            allowedRoles: ['CHEF']

  },
  {
    displayName: 'List Des Produits',
    iconName: 'brand-dribbble',
    route: '/list-product-for-chef',
            allowedRoles: ['CHEF']

  },
 
 {
    displayName: 'Plats',
    iconName: 'brand-dribbble',
    route: '/order-dishes-for-client',
            allowedRoles: ['null']

  },
 
   {
    navCap: 'LIVRAISON',
        allowedRoles: ['DELIVERYMAN']

  },
  {
    displayName: 'Commandes pour livraison',
    iconName: 'archive',
    route: '/delivery-order',
            allowedRoles: ['DELIVERYMAN']

  },

  

];
