import { Component } from '@angular/core';
import { MatDividerModule } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';

@Component({
  selector: 'app-menu',
  imports: [MatMenuModule,MatIconModule,MatDividerModule],
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu {

}
