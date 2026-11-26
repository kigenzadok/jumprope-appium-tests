import { expect } from '@wdio/globals';

describe('JumpRopeApp Smoke Test', () => {
    it('should launch the app and find elements by AutomationId', async () => {
        const closeBtn = $('~CloseSummaryBtn');
        await closeBtn.waitForExist({ timeout: 15000 });
        await expect(closeBtn).toBeExisting();
    });
});