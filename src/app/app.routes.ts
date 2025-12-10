import { Routes } from '@angular/router';
import { ContractsTable } from './contracts/contracts-table/contracts-table';
import { Home } from './home/home';
import { Layout } from './shared/layout/layout';
import { ContractForm } from './contracts/contract-form/contract-form';

export const routes: Routes = [
  {
    path: '',
    component: Layout,
    children: [
      { path: 'home', component: Home },
      { path: 'contracts', component: ContractsTable },
       { path: 'contracts/create', component: ContractForm },
    ],
  },
];
