import { Component, OnInit } from '@angular/core';
import { BebidasService } from '../../services/bebidas.service'; 
import { Bebida } from '../../models/bebida'; 
import { BebidaFormComponent } from '../bebida-form/bebida-form.component';
import { CommonModule } from '@angular/common'; 

@Component({
  selector: 'app-menu-list',
  standalone: true,
  imports: [CommonModule, BebidaFormComponent],
  templateUrl: './menu-list.component.html',
  styleUrl: './menu-list.component.css'
})
export class MenuListComponent implements OnInit { 

  public menu: Bebida[] = [];

  constructor(private bebidasService: BebidasService) { }

  ngOnInit(): void {
    this.cargarMenu();
  }

  cargarMenu(): void {
    this.bebidasService.getMenu().subscribe(
      (data: Bebida[]) => {
        this.menu = data;
        console.log('Menú cargado:', this.menu);
      },
      (error) => {
        console.error('Error al cargar el menú:', error);
      }
    );
  }
}