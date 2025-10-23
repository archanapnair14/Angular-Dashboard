// import { Component, EventEmitter, Output,AfterViewInit } from '@angular/core';
// import { Chart } from 'chart.js/auto';

// @Component({
//   selector: 'app-dashboard',
//   imports: [],
//   templateUrl: './dashboard.html',
//   styleUrl: './dashboard.css'
// })
// export class Dashboard {
// @Output() settingsEvent = new EventEmitter<void>();

//   ngAfterViewInit(): void {
//     this.initializeCharts();
//   }

//   initializeCharts() {
//     this.createSalesChart();
//     this.createPerformanceChart();
//   }

//   createSalesChart() {
//     const ctx = (document.getElementById('salesChart') as HTMLCanvasElement).getContext('2d');
//     if (ctx) {
//       new Chart(ctx, {
//         type: 'line',
//         data: {
//           labels: ['January', 'February', 'March', 'April', 'May', 'June'],
//           datasets: [{
//             label: 'Sales',
//             data: [65, 59, 80, 81, 56, 55],
//             borderColor: 'rgba(75, 192, 192, 1)',
//             borderWidth: 1,
//             fill: false
//           }]
//         },
//         options: {
//           responsive: true,
//           scales: {
//             y: {
//               beginAtZero: true
//             }
//           }
//         }
//       });
//     }
//   }

//   createPerformanceChart() {
//     const ctx = (document.getElementById('performanceChart') as HTMLCanvasElement).getContext('2d');
//     if (ctx) {
//       new Chart(ctx, {
//         type: 'doughnut',
//         data: {
//           labels: ['Completed', 'Pending', 'In Progress', 'On Hold'],
//           datasets: [{
//             label: 'Performance',
//             data: [300, 50, 100, 20],
//             backgroundColor: ['#28a745', '#ffc107', '#17a2b8', '#dc3545'],
//             hoverOffset: 4
//           }]
//         },
//         options: {
//           responsive: true
//         }
//       });
//     }
//   }


// }
import { Component, EventEmitter, Output, AfterViewInit, OnInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { DashboardService } from '../../dashboard.service';
import { Product } from '../../dashboard.service';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  imports:[CommonModule],
  styleUrls: ['./dashboard.css']
})
export class Dashboard implements OnInit, AfterViewInit {
  // @Output() settingsEvent = new EventEmitter<void>();

  products: Product[] = [];
  totalProducts = 0;
  totalCategories = 0;
  averagePrice = 0;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDashboardData();
  }

  ngAfterViewInit(): void {
    this.initializeCharts();
  }

  loadDashboardData(): void {
    this.dashboardService.getProducts().subscribe((data: any[]) => {
      this.products = data;
      this.totalProducts = data.length;

      const uniqueCategories = new Set(data.map(p => p.category.name));
      this.totalCategories = uniqueCategories.size;

      const totalPrice = data.reduce((sum: any, p: { price: any; }) => sum + p.price, 0);
      this.averagePrice = Math.round(totalPrice / data.length);

      this.updateSalesChart();
      this.updatePerformanceChart();
      this.updatePerformanceChart1();


    });
  }

  initializeCharts() {
    this.createSalesChart();
    this.createPerformanceChart();
    this.createPerformanceChart1();

  }

  salesChart: Chart | undefined;
  performanceChart: Chart | undefined;
  performanceChart1: Chart | undefined;


  createSalesChart() {
    const ctx = (document.getElementById('salesChart') as HTMLCanvasElement)?.getContext('2d');
    if (ctx) {
      this.salesChart = new Chart(ctx, {
        type: 'line',
        data: {
          labels: [],
          datasets: [{
            label: 'Prices',
            data: [],
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 2,
            fill: false
          }]
        },
        options: {
          responsive: true,
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    }
  }

  updateSalesChart() {
    if (this.salesChart) {
      this.salesChart.data.labels = this.products.map(p => p.title);
      this.salesChart.data.datasets[0].data = this.products.map(p => p.price);
      this.salesChart.update();
    }
  }

  createPerformanceChart() {
    const ctx = (document.getElementById('performanceChart') as HTMLCanvasElement)?.getContext('2d');
    if (ctx) {
      this.performanceChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
          labels: [],
          datasets: [{
            label: 'Products per Category',
            data: [],
            backgroundColor: ['#28a745', '#ffc107', '#17a2b8', '#dc3545', '#6f42c1', '#20c997'],
            hoverOffset: 4
          }]
        },
        options: { responsive: true }
      });
    }
  }
  createPerformanceChart1() {
    const ctx = (document.getElementById('performanceChart1') as HTMLCanvasElement)?.getContext('2d');
    if (ctx) {
      this.performanceChart1 = new Chart(ctx, {
        type: 'pie',
        data: {
          labels: [],
          datasets: [{
            label: 'Products per Category',
            data: [],
            backgroundColor: ['#28a745', '#ffc107', '#17a2b8', '#dc3545', '#6f42c1', '#20c997'],
            hoverOffset: 4
          }]
        },
        options: { responsive: true }
      });
    }
  }


  updatePerformanceChart() {
    if (this.performanceChart) {
      const categoryCount: { [key: string]: number } = {};
      this.products.forEach(p => {
        categoryCount[p.category.name] = (categoryCount[p.category.name] || 0) + 1;
      });

      this.performanceChart.data.labels = Object.keys(categoryCount);
      this.performanceChart.data.datasets[0].data = Object.values(categoryCount);
      this.performanceChart.update();
    }
  }

  updatePerformanceChart1() {
    if (this.performanceChart1) {
        const categoryCount: { [key: string]: number } = {};
        this.products.forEach(p => {
          categoryCount[p.category.name] = (categoryCount[p.category.name] || 0) + 1;
        });

        this.performanceChart1.data.labels = Object.keys(categoryCount);
        this.performanceChart1.data.datasets[0].data = Object.values(categoryCount);
        this.performanceChart1.update();
      }

    
  }
}
