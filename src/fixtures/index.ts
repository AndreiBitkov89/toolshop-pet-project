import {test as base, mergeTests} from '@playwright/test';
import {HomePage} from '../pages/HomePage';
import {test as apiTest} from './api.fixtures';

type PageFixtures = {
    homePage: HomePage;
};

const pageTest = base.extend<PageFixtures>({
    homePage: async ({page}, use) => {
        const homePage = new HomePage(page);
        await homePage.open();
        await use(homePage);
    },
});

export const test = mergeTests(pageTest, apiTest);

export {expect} from '@playwright/test';
