import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { RegisterClient } from './register-client';

describe('RegisterClient', () => {
  let component: RegisterClient;
  let fixture: ComponentFixture<RegisterClient>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterClient],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterClient);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
