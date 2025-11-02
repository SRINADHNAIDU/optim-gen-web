import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChartUploadComponent } from './chart-upload.component';

describe('ChartUploadComponent', () => {
  let component: ChartUploadComponent;
  let fixture: ComponentFixture<ChartUploadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ChartUploadComponent]
    })
    .compileComponents();
    
    fixture = TestBed.createComponent(ChartUploadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
