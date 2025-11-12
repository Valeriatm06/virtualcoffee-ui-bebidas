import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';

import { BebidasService } from './bebidas.service';
import { Bebida } from '../models/bebida';

describe('BebidasService', () => {
  let service: BebidasService;
  
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [
        HttpClientTestingModule 
      ],
      providers: [
        BebidasService
      ]
    });
    
    service = TestBed.inject(BebidasService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('debería llamar a GET /menu/ y devolver un menú (getMenu)', () => {
    
    const mockMenu: Bebida[] = [
      { id: 1, name: 'Test Coffee', size: 'Grande', price: 5.0 }
    ];

    service.getMenu().subscribe( (menu) => {
      expect(menu.length).toBe(1);
      expect(menu).toEqual(mockMenu);
    });

    const req = httpMock.expectOne('http://localhost:8000/menu/');

    expect(req.request.method).toBe('GET');

    req.flush(mockMenu); 
  });

});