import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ApiService } from '../../service/api-service';
import { ContractListRow } from '../../types/api.types';

@Component({
  selector: 'app-contracts-table',
  imports: [CommonModule],
  templateUrl: './contracts-table.html',
  styleUrl: './contracts-table.scss',
})
export class ContractsTable implements OnInit {
  contractLists: ContractListRow[] = [];
  isLoading = true;

  constructor(private apiService: ApiService) {}
  ngOnInit(): void {
    this.getContractData();
    console.log('isLoading3:', this.isLoading);
    console.log('data3:', this.contractLists);
  }

  getContractData() {
    console.log('Fetching contractData...');
    console.log('isLoading1:', this.isLoading);
    console.log('data1:', this.contractLists);
    const combinedData: ContractListRow[] = [];

    forkJoin({
      contracts: this.apiService.getContracts(),
      customers: this.apiService.getCustomers(),
    }).subscribe({
      next: ({ contracts, customers }) => {
        contracts.map((c) => {
          const customer = customers.find((cus) => cus.id === c.customer);
          const contractRow: ContractListRow = {
            policyNumber: c.policyNumber,
            status: c.status,
            insuranceStartOn: c.insuranceStartOn,
            customer: customer ? `${customer.firstName} ${customer.lastName}` : 'Unknown',
            phone: customer ? customer.phone : 'N/A',
            email: customer ? customer.email : 'N/A',
          };
          combinedData.push(contractRow);
        });
        this.contractLists = [...this.contractLists, combinedData[1]];
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error fetching contractData:', error);
        this.isLoading = false;
      },
      complete: () => {
        console.log('Finished fetching contractData');
        console.log('combinedData:', combinedData);

        // this.isLoading = false;
        console.log('isLoading2:', this.isLoading);
        console.log('data2:', this.contractLists);
      },
    });

  }

  getCustomers() {
    this.apiService.getCustomers().subscribe({
      next: (data) => {
        console.log(data);
        return data;
      },
      error: (error) => {
        console.error('Error fetching customers:', error);
      },
      complete: () => {
        console.log('Finished fetching customers');
      },
    });
  }

  getContracts() {
    this.apiService.getContracts().subscribe({
      next: (data) => {
        console.log(data);
        return data;
      },
      error: (error) => {
        console.error('Error fetching customers:', error);
      },
      complete: () => {
        console.log('Finished fetching customers');
      },
    });
  }
}
