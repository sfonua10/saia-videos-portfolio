import { expect, test } from '@playwright/test';

test('the home page lists the work and plays a video in place', async ({ page }) => {
	await page.goto('/');

	await expect(page.getByRole('heading', { level: 1 })).toHaveText(
		'Hype videos and original songs for game day.'
	);
	await expect(page.getByRole('heading', { name: 'Blue side' })).toBeVisible();
	await expect(page.getByRole('heading', { name: 'Red side' })).toBeVisible();

	await page.getByRole('link', { name: /Play Cougars Gonna Bite/ }).click();

	const player = page.getByRole('dialog');
	await expect(player).toBeVisible();
	await expect(player.getByRole('heading', { name: 'Cougars Gonna Bite' })).toBeVisible();
	await expect(player.locator('iframe')).toHaveAttribute(
		'src',
		/youtube-nocookie\.com\/embed\/tF2_sWrV4FI/
	);

	await page.keyboard.press('Escape');
	await expect(player).toBeHidden();
	await expect(page.locator('dialog iframe')).toHaveCount(0);
});
