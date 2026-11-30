import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Webassembly } from './webassembly';

describe('Webassembly', () => {
  let component: Webassembly;
  let fixture: ComponentFixture<Webassembly>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Webassembly],
    }).compileComponents();

    fixture = TestBed.createComponent(Webassembly);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
