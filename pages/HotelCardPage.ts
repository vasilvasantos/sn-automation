import { Page, Locator, expect } from '@playwright/test';

export class HotelCardPage {
  constructor(private page: Page) {}

  private get cardRoot(): Locator {
    return this.page.locator('[data-map-info-window-id]');
  }

  private get cardArticle(): Locator {
    return this.cardRoot.locator('article[aria-labelledby]');
  }

  private get hotelName(): Locator {
    return this.page.locator('.wrap-anywhere');
  }

  private get ratingValue(): Locator {
    return this.cardArticle.getByText(/^\d+(\.\d+)?$/);
  }

  private get ratingLabel(): Locator {
    return this.cardArticle.getByText(/Excellent|Very Good|Good|Average/);
  }

  private get priceTotal(): Locator {
    return this.cardArticle.locator('span.font-bold');
  }

  private get priceIncludes(): Locator {
    return this.page.getByText('Includes Taxes and Fees');
  }

  async awaitCardDisplay() {
    await expect(this.cardRoot).toBeVisible();
    await this.cardRoot.scrollIntoViewIfNeeded();
    await expect(this.cardRoot).toBeInViewport();
  }

  async checkEssentialDetails() {
    await expect(this.hotelName).toBeVisible();
    await expect(this.ratingValue).toHaveText(/\d+(\.\d+)?/);
    await expect(this.ratingLabel).toHaveText(/Excellent|Very Good|Good|Average/);
    await expect(this.priceTotal.first()).toBeVisible();
    await expect(this.priceIncludes).toBeVisible();
  }

  async verifyPriceBounds(min: number, max: number) {
    const priceText = await this.priceTotal.innerText();
    const price = parseFloat(priceText.replace(/[^0-9]/g, ''));
    expect(price).toBeGreaterThanOrEqual(min);
    expect(price).toBeLessThanOrEqual(max);
  }

  async checkRatingThreshold(minRating: number) {
    const scoreText = await this.ratingValue.textContent();
    const score = parseFloat(scoreText?.trim() || 'NaN');
    expect(score).toBeGreaterThanOrEqual(minRating);
  }
}
