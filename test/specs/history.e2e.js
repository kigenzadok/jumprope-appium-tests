const HistoryPage = require('../pageobjects/history.page');

describe('JumpRopeApp History / Calendar Page', () => {
    beforeEach(async () => {
    await HistoryPage.openHistoryTab();
    await HistoryPage.selectFilterDateLabel.waitForExist({ timeout: 15000 });
    await HistoryPage.summaryHeaderLabel.waitForExist({ timeout: 15000 });
});

    it('should display summary and daily log sections on HistoryPage', async () => {
        await expect(HistoryPage.selectFilterDateLabel).toBeExisting();
        await expect(HistoryPage.summaryHeaderLabel).toBeExisting();
        await expect(HistoryPage.logsHeaderLabel).toBeExisting();
        await expect(HistoryPage.stepsForDateLabel).toBeExisting();

        const jumps = await HistoryPage.getSummaryMetricValue('JUMPS');
        const steps = await HistoryPage.getSummaryMetricValue('STEPS');
        const time = await HistoryPage.getSummaryMetricValue('TIME');
        const calories = await HistoryPage.getSummaryMetricValue('CALORIES');

        expect(jumps.length).toBeGreaterThan(0);
        expect(steps.length).toBeGreaterThan(0);
        expect(time.length).toBeGreaterThan(0);
        expect(calories.length).toBeGreaterThan(0);
    });

    it('should open the date picker dialog and update the selected filter date', async () => {
        const beforeDate = await HistoryPage.getSelectedDateText();
        expect(beforeDate.length).toBeGreaterThan(0);

        await HistoryPage.openDatePicker();
        await HistoryPage.dialogOkBtn.waitForDisplayed({ timeout: 10000 });

        // Pick day "1" if currently on another day, otherwise day "2"
        const targetDay = beforeDate.startsWith('1 ') || beforeDate.includes(' 1 ') ? 2 : 1;
        await HistoryPage.selectDayInDialog(targetDay);
        await HistoryPage.confirmDatePicker();

        const afterDate = await HistoryPage.getSelectedDateText();
        expect(afterDate).not.toEqual(beforeDate);
    });

    it('should navigate between bottom tabs and return to History', async () => {
        await HistoryPage.statsTab.click();
        await browser.pause(500);
        await HistoryPage.openHistoryTab();
        await expect(HistoryPage.summaryHeaderLabel).toBeExisting();
    });
});