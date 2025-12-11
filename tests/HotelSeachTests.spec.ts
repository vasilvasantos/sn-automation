import { test } from '@playwright/test';
import data from '../test-data.json';
import { getBaseUrl } from '../utils/config';

import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';
import { MapViewPage } from '../pages/MapViewPage';
import { HotelCardPage } from '../pages/HotelCardPage';

const { hotelSearch } = data;

test.describe(`Hotel Search Flow - ${hotelSearch.destination}`, () => {
  test(`Search hotels in ${hotelSearch.destination}`, async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);
    const mapViewPage = new MapViewPage(page);
    const hotelCardPage = new HotelCardPage(page);

    await page.goto(getBaseUrl());

    await homePage.fillDestination(hotelSearch.destination);
    await homePage.selectDates(hotelSearch.startDate, hotelSearch.endDate);
    await homePage.configureGuests(hotelSearch.adults, hotelSearch.children);
    await homePage.performSearch();

    await searchResultsPage.awaitResultsLoaded();
    await searchResultsPage.changeViewMode('map');
    
    await searchResultsPage.applyRatingFilter(hotelSearch.minRating);
    await searchResultsPage.configurePriceFilter(hotelSearch.minPrice, hotelSearch.maxPrice);
    
    await mapViewPage.ensureMapInitialized();
    await mapViewPage.adjustZoomLevel();
    await mapViewPage.clickOnMarker();

    await hotelCardPage.awaitCardDisplay();
    await hotelCardPage.checkEssentialDetails();
    await hotelCardPage.verifyPriceBounds(hotelSearch.minPrice, hotelSearch.maxPrice);
    await hotelCardPage.checkRatingThreshold(hotelSearch.minRating);
  });
});
