import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule, Sort } from '@angular/material/sort';
import { User } from '../../../models/user';

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, MatTableModule, MatPaginatorModule, MatSortModule],
  templateUrl: './data-table.component.html',
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent {
  @Input() data: any[] = [];
  @Input() columns: string[] = [];
  @Input() pageSize: number = 5;
  @Input() pageSizeOptions: number[] = [5, 10, 20];
  @Output() rowClick = new EventEmitter<any>();
  @Output() sortChange = new EventEmitter<Sort>();

  displayedColumns: string[] = [];

  ngOnChanges() {
    this.displayedColumns = this.columns;
  }

  onRowClick(row: any) {
    this.rowClick.emit(row);
  }

  onSortChange(sort: Sort) {
    this.sortChange.emit(sort);
  }
  // Método en el component.ts
formatColumnName(column: string): string {
  return column.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
}

}
