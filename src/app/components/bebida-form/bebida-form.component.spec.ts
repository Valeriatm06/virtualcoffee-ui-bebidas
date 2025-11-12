import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { BebidaFormComponent } from './bebida-form.component';

describe('BebidaForm', () => {
  let component: BebidaFormComponent;
  let fixture: ComponentFixture<BebidaFormComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BebidaFormComponent,
        HttpClientTestingModule,
        ReactiveFormsModule
      ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BebidaFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
