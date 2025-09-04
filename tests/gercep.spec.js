import { test, expect } from '@playwright/test';

test('Skenario A - Buka Halaman Gercep & Periksa Judul', async ({ page }) => {
    await page.goto('https://vcgamers.com/gercep');

    await expect(page).toHaveURL(/.*\/gercep/);

    await expect(page).toHaveTitle(/Gercep/);
});

test('Skenario B - Interaksi Bilah Pencarian', async ({ page }) => {
    await page.goto('https://vcgamers.com/gercep');     

    const searchBox = page.getByPlaceholder('Cari Nama Brand di Gercep...');
    await searchBox.fill('mobile legends');
    await searchBox.press('Enter');

    const card = page.locator('a[href*="/gercep/"] >> img[alt^="Top Up Game"]');
    await expect(card.first()).toBeVisible();

});

test('Skenario C — Klik Item Pertama & Verifikasi Navigasi', async ({ page }) => {
    await page.goto('https://vcgamers.com/gercep');

    const searchBox = page.getByPlaceholder('Cari Nama Brand di Gercep...');
    await searchBox.fill('mobile legends', );
    await searchBox.press('Enter');

    const firstItem = page.locator('a[href*="/gercep/"] >> img[alt^="Top Up Game"]').first();
    await firstItem.click();

    await expect(page).toHaveURL(/.*\/top-up-game/);
    await expect(page).toHaveTitle(/Mobile Legends/);

    const label = page.locator('p', { hasText: 'Mobile Legends' });
    await expect(label.first()).toBeVisible();

});