import { TestBed } from '@angular/core/testing';

import { SettingsDeliveryService } from './settings-delivery.service';

describe('SettingsDeliveryService', () => {
  let service: SettingsDeliveryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SettingsDeliveryService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
