import { Page, expect } from '@playwright/test';

export class MapViewPage {
  constructor(private page: Page) { }

  private get hotelMarkers() {
    return this.page.locator('gmp-advanced-marker');
  }

  private get mapContainer() {
    return this.page.getByTestId('map');
  }

  private get loadMoreButton() {
    return this.page.getByRole('button', { name: 'Load More' });
  }

  async ensureMapInitialized() {
    await Promise.all([
      expect(this.loadMoreButton).toBeVisible(),
      expect(this.mapContainer).toBeVisible(),
    ]);
    await this.page.evaluate(() => window.scrollTo(0, 0));
    await this.page.waitForTimeout(1000);
  }

  async adjustZoomLevel(minMarkers: number = 2, maxTries: number = 6) {
    let tries = 0;

    while (tries < maxTries) {
      const count = await this.hotelMarkers.count();

      if (count >= minMarkers) {
        return;
      }

      await this.mapContainer.hover();
      await this.page.mouse.wheel(0, -7500);
      await this.page.waitForTimeout(1000);
      tries++;
    }

    await expect(this.hotelMarkers.first()).toBeVisible();
  }

  async clickOnMarker() {
    await this.adjustZoomLevel(3);
    await this.page.waitForTimeout(2000);

    const maxRetries = 5;
    
    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      const markers = await this.hotelMarkers.all();
      
      if (markers.length === 0) {
        await this.page.waitForTimeout(1000);
        continue;
      }

      const marker = markers[Math.min(attempt - 1, markers.length - 1)];
      
      await marker.scrollIntoViewIfNeeded();
      await marker.click({ force: true });
      await this.page.waitForTimeout(1000);

      // Check for any hotel card or info window
      const cardSelectors = [
        '[data-map-info-window-id]',
        'article[data-testid*="hotel"]',
        '.hotel-card',
        '[role="dialog"]'
      ];
      
      for (const selector of cardSelectors) {
        const card = this.page.locator(selector).first();
        if (await card.isVisible({ timeout: 1500 }).catch(() => false)) {
          return;
        }
      }
    }

    throw new Error('Failed to open hotel card after retries');
  }
}
