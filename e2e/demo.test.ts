import { expect, test } from '@playwright/test';

test('the communication board can compose and clear a message', async ({ page }) => {
    await page.route('http://localhost:3000/api/hybridPredict', (route) => route.fulfill({ json: [] }));
    await page.goto('/');
    const message = page.getByText('Start selecting words...', { exact: true }).and(page.locator(':visible'));
    await expect(message).toBeVisible();
    await page.getByRole('button', { name: /Hungry/ }).and(page.locator(':visible')).first().click();
    await expect(page.locator('p').getByText('Hungry', { exact: true }).and(page.locator(':visible'))).toBeVisible();
    await page.getByRole('button', { name: 'Clear', exact: true }).click();
    await expect(message).toBeVisible();
});
