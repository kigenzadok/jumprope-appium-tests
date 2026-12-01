const StatsPage = require('../pageobjects/stats.page');

describe('JumpRopeApp Stats Page', () => {
    beforeEach(async () => {
    await StatsPage.openStatsTab();
    await StatsPage.ensureOnStatsTop();
    await StatsPage.dailyJumpGoalHeader.waitForExist({ timeout: 20000 });
    });

    it('should display Daily Jump Goal and Personal Bests metrics', async () => {
    await expect(StatsPage.dailyJumpGoalHeader).toBeExisting();
    await expect(StatsPage.personalBestsHeader).toBeExisting();

    const percentEl = await StatsPage.getGoalPercentElement();
    await expect(percentEl).toBeExisting();
    const percentText = await percentEl.getText();
    expect(percentText).toContain('%');
    });

   it('should scroll to Lifetime Overview and display lifetime totals', async () => {
    const section = await StatsPage.scrollToSection('Lifetime Overview', 12);
    await expect(section).toBeExisting();

    const totalJumps = await StatsPage.getLifetimeMetricValue('TOTAL JUMPS', StatsPage.allTimeJumpsLabel);
    const totalSteps = await StatsPage.getLifetimeMetricValue('TOTAL STEPS', StatsPage.lifetimeStepsLabel);
    const totalCalories = await StatsPage.getLifetimeMetricValue('EST. CALORIES', StatsPage.totalCaloriesLabel);
    const totalWorkouts = await StatsPage.getLifetimeMetricValue('WORKOUTS', StatsPage.totalWorkoutsLabel);

    expect(totalJumps.length).toBeGreaterThan(0);
    expect(totalSteps.length).toBeGreaterThan(0);
    expect(totalCalories.length).toBeGreaterThan(0);
    expect(totalWorkouts.length).toBeGreaterThan(0);
    });

    it('should open profile edit mode and cancel without altering displayed profile labels', async () => {
    const before = await StatsPage.getProfileLabels();

    await StatsPage.clickEditProfileButton();

    const cancelBtn = (await StatsPage.cancelOrDeleteButton.isExisting())
        ? StatsPage.cancelOrDeleteButton
        : $('android=new UiSelector().text("Cancel")');
    await cancelBtn.waitForExist({ timeout: 10000 });
    await StatsPage.scrollToElement(cancelBtn);
    await cancelBtn.click();

    const after = await StatsPage.getProfileLabels();
    expect(after.weight).toEqual(before.weight);
    expect(after.height).toEqual(before.height);
    expect(after.goal).toEqual(before.goal);
    });
});