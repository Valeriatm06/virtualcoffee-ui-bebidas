import { Component, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { BebidasService } from '../../services/bebidas.service';
import { Bebida } from '../../models/bebida';

@Component({
  selector: 'app-bebida-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './bebida-form.component.html',
  styleUrl: './bebida-form.component.css'
})
export class BebidaFormComponent implements OnInit {

  @Output() onBebidaAdded = new EventEmitter<void>();

  public bebidaForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private bebidasService: BebidasService 
  ) {
    this.bebidaForm = this.fb.group({
      id: [null, [Validators.required, Validators.min(1)]],
      name: ['', [Validators.required, Validators.minLength(2)]],
      size: ['', [Validators.required]],
      price: [null, [Validators.required, Validators.min(0.01)]]
    });
  }

  ngOnInit(): void { }

  onSubmit(): void {
    if (this.bebidaForm.valid) {
      
      const nuevaBebida: Bebida = this.bebidaForm.value;

      this.bebidasService.createBebida(nuevaBebida).subscribe(
        (bebidaCreada) => {
          console.log('¡Bebida creada en la API!', bebidaCreada);
          
          this.bebidaForm.reset();
          
          this.onBebidaAdded.emit(); 
        },
        (error) => {
          console.error('Error al crear la bebida:', error);
        }
      );

    } else {
      console.warn('Formulario Inválido');
      this.bebidaForm.markAllAsTouched();
    }
  }
}