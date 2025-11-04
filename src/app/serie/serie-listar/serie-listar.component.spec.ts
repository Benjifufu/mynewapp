import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SeriesListarComponent } from './serie-listar.component';

describe('SerieListar', () => {
  let component: SeriesListarComponent;
  let fixture: ComponentFixture<SeriesListarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SeriesListarComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SeriesListarComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
