describe('Android Elements Tests', () => {
    it('Find Elements by Accessibility ID', async () => {
        const appOption = await $('~App');

        await appOption.click();

        const actionBar = await $('~Action Bar');
        await expect(actionBar).toBeExisting();
    });

    it('Find Elements by Class Name', async () => {
        const className = await $('android.widget.TextView');

        console.log(await className.getText());

        await expect(className).toHaveText('API Demos');
    })

    it('Find Elements By Xpath', async () => {
        //xpath - (//tagname[@attribute='value'])
        await $('//android.widget.TextView[@content-desc="Alert Dialogs"]').click();

        //find by resource-id
        //xpath - (//tagname[@attribute='value'])
        await $('//android.widget.Button[@resource-id="io.appium.android.apis:id/select_button"]').click();

        //find element by text
        //xpath - (//tagname[@attribute='value'])
        await $('//android.widget.TextView[@text="Command two"]').click();

        //find by class
        const textAssertion = await $('//android.widget.TextView[@text= "You selected: 1 , Command two"]')
        await expect(textAssertion).toHaveText('You selected: 1 , Command two')

    });

    it('Find Elements by UIAutomator', async () => {
        const appOption = await $('~App');
        await appOption.click();
        //find Element by text contains
        await $('android=new UiSelector().textContains("Alert")').click();
    })

    it('Find multiple elements', async () => {
        const textList = await $$('android.widget.TextView');
        const expectedList = ['API Demos', "Access'ibility", 'Accessibility', 'Animation', 'App', 'Content', 'Graphics', 'Media', 'NFC', 'OS', 'Preference', 'Text', 'Views'];  

        const actualList = [];

        for (const element of textList){
            
            actualList.push(await element.getText());

        }
        console.log(actualList);
        await expect(actualList).toEqual(expectedList);
    })

    it.only('working wit text fields', async () => {
        
        const viewsOption = await $('~Views');
        await viewsOption.click();

        const autoCompleteOption = await $('~Auto Complete');
        await autoCompleteOption.click();

        await $('//*[@content-desc="1. Screen Top"]').click();

        const textFiled =await $('//*[@resource-id="io.appium.android.apis:id/edit"]')
        
        textFiled.setValue('Mexico');

        expect(textFiled).toHaveText('Mexico');
        
    });

    

});