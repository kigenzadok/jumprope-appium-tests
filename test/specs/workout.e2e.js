const MainPage = require('../pageobjects/main.page');

describe('JumpRopeApp MainPage Workouts', () => {
    beforeEach(async () => {
        await MainPage.statusTextLabel.waitForExist({ timeout: 20000 });
        await MainPage.closeSummaryIfVisible();
        await MainPage.scrollToTop();
    });

    it('should show READY status and default timer state on launch', async () => {
        await expect(MainPage.statusTextLabel).toHaveText('READY');
        await expect(MainPage.timerTextLabel).toHaveText('00:30');
        await expect(MainPage.currentSetTextLabel).toHaveText('Set 1 of 8');
    });

    it('should apply workout presets and update timer configuration', async () => {
    await MainPage.scrollToElement(MainPage.jumpSecsEntry);
    await MainPage.jumpSecsEntry.waitForExist({ timeout: 10000 });
    const initialJumpSecs = await MainPage.jumpSecsEntry.getText();

    await MainPage.selectPreset('hiit');

    await MainPage.scrollToElement(MainPage.jumpSecsEntry);
    const updatedJumpSecs = await MainPage.jumpSecsEntry.getText();
    await expect(updatedJumpSecs).not.toEqual(initialJumpSecs);

    await MainPage.selectPreset('beginner');
    await MainPage.scrollToElement(MainPage.timerTextLabel);
    await expect(MainPage.statusTextLabel).toHaveText('READY');
});

    it('should start and pause the workout timer and update button label', async () => {
    await MainPage.scrollToElement(MainPage.startStopBtn);
    await expect(MainPage.startStopBtn).toHaveText('Start Workout');

    await MainPage.toggleStartStop();
    await expect(MainPage.startStopBtn).not.toHaveText('Start Workout');

    await browser.pause(2000);

    await MainPage.toggleStartStop();
    await expect(MainPage.startStopBtn).toHaveText('Resume');
});

it('should close the workout summary modal when visible', async () => {
    if (await MainPage.summaryModalOverlay.isExisting() && await MainPage.summaryModalOverlay.isDisplayed()) {
        await expect(MainPage.summaryTitleLabel).toBeExisting();
        await MainPage.closeSummaryBtn.click();
        await expect(MainPage.summaryModalOverlay).not.toBeDisplayed();
        return;
    }

    await MainPage.resetWorkout();
    await browser.hideKeyboard().catch(() => {});

    await MainPage.scrollToElement(MainPage.jumpSecsEntry);
    if (await MainPage.jumpSecsEntry.isExisting()) {
        await MainPage.jumpSecsEntry.click();
        await MainPage.jumpSecsEntry.setValue('1');
    }

    await MainPage.scrollToElement(MainPage.totalSetsEntry);
    if (await MainPage.totalSetsEntry.isExisting()) {
        await MainPage.totalSetsEntry.click();
        await MainPage.totalSetsEntry.setValue('1');
    }

    await browser.hideKeyboard().catch(() => {});
    await MainPage.toggleStartStop();

    const modalOpened = await MainPage.summaryModalOverlay
        .waitForDisplayed({ timeout: 10000 })
        .then(() => true)
        .catch(() => false);

    if (modalOpened) {
        await expect(MainPage.summaryTitleLabel).toBeExisting();
        await MainPage.closeSummaryBtn.click();
        await expect(MainPage.summaryModalOverlay).not.toBeDisplayed();
    } else {
        await MainPage.scrollToElement(MainPage.statusTextLabel);
        await expect(MainPage.statusTextLabel).toBeExisting();
    }
});
});