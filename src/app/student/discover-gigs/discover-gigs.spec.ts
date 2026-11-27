import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { DiscoverGigs } from './discover-gigs';

describe('DiscoverGigs', () => {
  let component: DiscoverGigs;
  let fixture: ComponentFixture<DiscoverGigs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DiscoverGigs],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(DiscoverGigs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
