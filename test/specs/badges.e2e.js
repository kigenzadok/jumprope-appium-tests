const BadgesPage = require('../pageobjects/badges.page');

describe('JumpRopeApp Badges Page', () => {
    beforeEach(async () => {
        await BadgesPage.openBadgesTab();
        await browser.pause(800);
        await BadgesPage.ensureOnBadgesTop();
    });

    it('should open the Badges tab and display badge/achievement text', async () => {
        const texts = await BadgesPage.getAllVisibleTexts();
        expect(texts.length).toBeGreaterThan(0);

        const hasBadgeKeyword = texts.some((t) =>
            /badge|achievement|unlocked|locked|jump|streak|goal/i.test(t)
        );
        expect(hasBadgeKeyword).toBe(true);
    });

    it('should allow scrolling through Badges content without crashing', async () => {
        const beforeTexts = await BadgesPage.getAllVisibleTexts();
        expect(beforeTexts.length).toBeGreaterThan(0);

        await BadgesPage.scrollOnce('down');
        await browser.pause(400);

        const afterTexts = await BadgesPage.getAllVisibleTexts();
        expect(afterTexts.length).toBeGreaterThan(0);
    });

    it('should navigate to Routines or Stats and return to Badges cleanly', async () => {
        if (await BadgesPage.routinesTab.isExisting()) {
            await BadgesPage.routinesTab.click();
            await browser.pause(500);
        } else if (await BadgesPage.statsTab.isExisting()) {
            await BadgesPage.statsTab.click();
            await browser.pause(500);
        }

        await BadgesPage.openBadgesTab();
        await browser.pause(600);
        const texts = await BadgesPage.getAllVisibleTexts();
        expect(texts.length).toBeGreaterThan(0);
    });
});