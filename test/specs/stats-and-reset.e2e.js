const MainPage = require('../pageobjects/main.page');

describe('JumpRopeApp Daily Stats and Workout Reset', () => {
    beforeEach(async () => {
        await MainPage.statusTextLabel.waitForExist({ timeout: 20000 });
        await MainPage.closeSummaryIfVisible();
        await MainPage.scrollToTop();
    });

    it('should display daily step tracking metrics on MainPage', async () => {
        const statElements = [
            MainPage.dailyStepsLabel,
            MainPage.accumulativeStepsLabel,
            MainPage.dailyStepGoalLabel,
            MainPage.dailyStepCaloriesLabel,
            MainPage.dailyDistanceLabel,
            MainPage.dailyGoalProgressLabel
        ];

        for (const el of statElements) {
            await MainPage.scrollToElement(el);
            await el.waitForExist({ timeout: 10000 });
            const text = await el.getText();
            expect(text.trim().length).toBeGreaterThan(0);
        }

        await MainPage.scrollToElement(MainPage.dailyStepsLabel);
        const dailyStepsText = await MainPage.dailyStepsLabel.getText();
        expect(dailyStepsText).toMatch(/\d/);

        await MainPage.scrollToElement(MainPage.dailyGoalProgressLabel);
        const progressText = await MainPage.dailyGoalProgressLabel.getText();
        expect(progressText).toContain('%');
    });

    it('should reset timer, status, and start button when ResetWorkoutBtn is clicked', async () => {
        await MainPage.scrollToElement(MainPage.timerTextLabel);
        const initialTimer = await MainPage.timerTextLabel.getText();
        const initialSet = await MainPage.currentSetTextLabel.getText();

        // Start and pause the workout so the state changes to active/Resume
        await MainPage.toggleStartStop();
        await browser.pause(2000);
        await MainPage.toggleStartStop();
        await expect(MainPage.startStopBtn).toHaveText('Resume');

        // Trigger ResetWorkoutBtn
        await MainPage.resetWorkout();

        await MainPage.scrollToElement(MainPage.startStopBtn);
        await expect(MainPage.startStopBtn).toHaveText('Start Workout');

        await MainPage.scrollToElement(MainPage.statusTextLabel);
        await expect(MainPage.statusTextLabel).toHaveText('READY');
        await expect(MainPage.timerTextLabel).toHaveText(initialTimer);
        await expect(MainPage.currentSetTextLabel).toHaveText(initialSet);
    });
});