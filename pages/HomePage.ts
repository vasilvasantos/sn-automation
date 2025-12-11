import { expect, Page } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  private get datePickerTrigger() {
    return this.page.getByTestId('category(static_hotels)_search-form_dates_trigger');
  }

  private get destinationTrigger() {
    return this.page.getByTestId('category(static_hotels)_search-form_location_trigger');
  }

  private get destinationInput() {
    return this.page.getByTestId('category(static_hotels)_search-form_location_input');
  }

  private destinationSuggestion(destination: string) {
    return this.page.locator('div.flex.items-center.gap-x-2').filter({
      has: this.page.getByText(destination, { exact: true }),
    });
  }

  private get dateDoneButton() {
    return this.page.getByTestId('category(static_hotels)_search-form_dates_apply-button');
  }

  private get guestsTrigger() {
    return this.page.getByTestId('category(static_hotels)_search-form_guests_trigger');
  }

  private get addAdultButton() {
    return this.page.getByRole('button', { name: 'Add Adult' });
  }

  private get addChildButton() {
    return this.page.getByRole('button', { name: 'Add Child' });
  }

  private get searchButton() {
    return this.page.getByRole('button', { name: 'Search' });
  }

  async configureGuests(adults: number, children: number) {
    await this.guestsTrigger.click();

    for (let i = 1; i < adults; i++) {
      await this.addAdultButton.click();
    }

    for (let i = 0; i < children; i++) {
      await this.addChildButton.click();
    }
  }

  async fillDestination(destination: string) {
    await this.destinationTrigger.click();
    await this.destinationInput.fill(destination);

    const suggestion = this.destinationSuggestion(destination);
    await suggestion.first().waitFor({ state: 'visible' });
    await suggestion.first().click();
  }

  async performSearch() {
    await this.searchButton.click();
  }

  async selectDates(start: string, end: string) {
    await this.datePickerTrigger.click();
    await this.page.waitForTimeout(300);

    const selectDate = async (dateStr: string) => {
      const [year, month, day] = dateStr.split('-');

      const dayButton = this.page.getByRole('button', {
        name: `${Number(day)} ${this.monthName(Number(month))} ${year}`,
        exact: true,
      });

      const header = this.page.getByRole('button', {
        name: `${this.monthName(Number(month))} ${year}`,
        exact: true,
      });

      let tries = 0;
      while (!(await header.isVisible()) && tries < 24) {
        await this.page.locator('button[data-direction="next"]').click();
        await this.page.waitForTimeout(200);
        tries++;
      }

      await dayButton.click();
      await expect(dayButton).toHaveAttribute('data-selected', 'true', { timeout: 2000 });
      await this.page.waitForTimeout(300);
    };

    await selectDate(start);
    await selectDate(start);
    await selectDate(end);

    if (await this.dateDoneButton.isVisible()) {
      await this.dateDoneButton.click();
    }
  }

  private monthName(month: number) {
    return new Date(2000, month - 1).toLocaleString('en-US', { month: 'long' });
  }
}
