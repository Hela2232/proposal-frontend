import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { provideRouter } from '@angular/router';
import { ProposalForm } from './proposal-form';

describe('ProposalForm', () => {
  let component: ProposalForm;
  let fixture: ComponentFixture<ProposalForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProposalForm],
      providers: [provideHttpClient(), provideHttpClientTesting(), provideRouter([])],
    }).compileComponents();

    fixture = TestBed.createComponent(ProposalForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
