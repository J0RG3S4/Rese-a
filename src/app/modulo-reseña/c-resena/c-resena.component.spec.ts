import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CResenaComponent } from './c-resena.component';

describe('CResenaComponent', () => {
  let component: CResenaComponent;
  let fixture: ComponentFixture<CResenaComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CResenaComponent] 
    }).compileComponents();

    fixture = TestBed.createComponent(CResenaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});