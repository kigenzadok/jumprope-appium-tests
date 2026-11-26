//const { expect } = require('@wdio/globals')
//const LoginPage = require('../pageobjects/login.page')
//const SecurePage = require('../pageobjects/secure.page')

//describe('My Login application', () => {
//    it('should login with valid credentials', async () => {
//        await LoginPage.open()
//
//        await LoginPage.login('tomsmith', 'SuperSecretPassword!')
// //       await expect(SecurePage.flashAlert).toBeExisting()
//        await expect(SecurePage.flashAlert).toHaveText(
// //           expect.stringContaining('You logged into a secure area!'))
//    })
//})

//describe('JumpRopeApp MainPage launch', () => {
//    it('should display MainPage controls and READY status on startup', async () => {
//        const startBtn = $('~StartStopWorkoutBtn');
//        const statusLabel = $('~StatusTextLabel');
//
//        await startBtn.waitForExist({ timeout: 20000 });
//        await expect(startBtn).toBeExisting();
//        await expect(statusLabel).toHaveText('READY');
//    });
////});
//describe('JumpRopeApp MainPage', () => {
    //it('should display MainPage controls and READY status on startup', async () => {
      //  const dailySteps = $('id:DailyStepsTextLabel');
        //await dailySteps.waitForExist({ timeout: 20000 });
       // await expect(dailySteps).toBeExisting();

     //   await $('android=new UiScrollable(new UiSelector().resourceId("com.companyname.jumpropeapp:id/MainPageScrollView")).scrollToEnd(3, 5)');

        //const startBtn = $('id:StartStopWorkoutBtn');
       // const statusLabel = $('id:StatusTextLabel');

       // await startBtn.waitForExist({ timeout: 15000 });
       // await expect(startBtn).toBeExisting();
      ////  await expect(statusLabel).toHaveText('READY');
    //});
//});
//describe('JumpRopeApp MainPage launch', () => {
    //it('should inspect MainPage hierarchy and locate StartStopWorkoutBtn', async () => {
        // Option A: Print UI hierarchy to check how StartStopWorkoutBtn appears
        //const xml = await browser.getPageSource();
        //console.log(xml.slice(0, 4000));
       // const xml = await browser.getPageSource();
       // console.log(xml);

        // Option B: Scroll down toward TimerConfigCard at the bottom of MainPage
        //await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollToEnd(3, 5)');

        //const startBtn = $('~StartStopWorkoutBtn');
        //await startBtn.waitForExist({ timeout: 15000 });
        //await expect(startBtn).toBeExisting();
       // await $('android=new UiScrollable(new UiSelector().scrollable(true)).scrollForward()');
        //const startBtn = $('android=new UiSelector().text("Start Workout")');
       // await startBtn.waitForExist({ timeout: 15000 });
       // await expect(startBtn).toBeExisting();
   //});
//});