import { Locator, Page, expect } from '@playwright/test';

export class SearchResultsPage {
  constructor(private page: Page) {}

  private get progressBar(): Locator {
    return this.page.getByRole('progressbar');
  }

  private get layoutDropdownTrigger() {
    return this.page.locator('[data-testid="category(static_hotels)_search-results_layout-select_trigger"]');
  }

  private layoutOption(option: string) {
    return this.page.locator(
      `[data-testid="category(static_hotels)_search-results_layout-select_option(${option.toLowerCase()})"]`
    );
  }

  private guestScoreFilter(label: string) {
    return this.page.locator('label').filter({ hasText: label });
  }

  async awaitResultsLoaded() {
    // Wait for search results to appear
    await this.page.waitForSelector('article', { timeout: 15000 });
    await this.page.waitForTimeout(2000);
  }

  async changeViewMode(option: string) {
    await this.layoutDropdownTrigger.click();
    await this.layoutOption(option).click();
  }

  async applyRatingFilter(minRating: number) {
    let label = '';
    if (minRating >= 9) label = 'Excellent (9+)';
    else if (minRating >= 7) label = 'Very Good (7+)';
    else if (minRating >= 5) label = 'Good (5+)';
    else label = 'Average (5-)';

    await this.guestScoreFilter(label).click();
  }

  async configurePriceFilter(min: number, max: number) {
    const root = this.page.locator(
      '[data-testid="category(static_hotels)_search-results_price-filter_slider-root"]'
    );

    const minThumb = root.locator('[role="slider"]').first();
    const maxThumb = root.locator('[role="slider"]').last();
    const track = root.locator('.mantine-Slider-track');

    await minThumb.waitFor({ state: 'visible' });
    await maxThumb.waitFor({ state: 'visible' });

    const box = await track.boundingBox();
    if (!box) throw new Error('Slider track not found');

    const minAttr = parseInt(await minThumb.getAttribute('aria-valuemin') || '0', 10);
    const maxAttr = parseInt(await maxThumb.getAttribute('aria-valuemax') || '1000', 10);

    const totalWidth = box.width;
    const offsetX = (value: number) =>
      ((value - minAttr) / (maxAttr - minAttr)) * totalWidth;

    const dragThumb = async (thumb: Locator, target: number) => {
      const targetX = box.x + offsetX(target);
      const targetY = box.y + box.height / 2;

      await thumb.hover();
      await this.page.mouse.down();
      await this.page.mouse.move(targetX, targetY, { steps: 10 });
      await this.page.mouse.up();
    };

    await dragThumb(minThumb, min);
    await dragThumb(maxThumb, max);

    const minInput = root.locator('input[name$="_from"]');
    const maxInput = root.locator('input[name$="_to"]');

    const minVal = parseInt(await minInput.inputValue(), 10);
    const maxVal = parseInt(await maxInput.inputValue(), 10);

    const tolerance = 10;
    expect(minVal).toBeGreaterThanOrEqual(min - tolerance);
    expect(minVal).toBeLessThanOrEqual(min + tolerance);
    expect(maxVal).toBeGreaterThanOrEqual(max - tolerance);
    expect(maxVal).toBeLessThanOrEqual(max + tolerance);
  }
}
