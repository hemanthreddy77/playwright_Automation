import { test, expect } from '@playwright/test';


test("login test",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    const title = "https://testautomationpractice.blogspot.com/"
    await expect(page).toHaveURL(title)

})

test("text_inputs",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByPlaceholder("Enter Name").fill("Hemanth Reddy")
    await expect(page.getByPlaceholder("Enter Name")).toHaveValue("Hemanth Reddy")
    console.log("********user name entered*************")
    await page.getByPlaceholder("Enter EMail").fill("hemanth@gmail.com")
    await expect(page.getByPlaceholder("Enter EMail")).toHaveValue("hemanth@gmail.com")
    console.log("*********email entered**********")
    await page.getByPlaceholder("Enter Phone").fill("9652806532")
    await expect(page.getByPlaceholder("Enter Phone")).toHaveValue("9652806532")
    await page.screenshot({path: "C:\Users\Hp\OneDrive\Pictures\playwright_screenshots\screenshots.png" })
    console.log("*****phone number entered******")
    const title = await page.title()
    console.log(title)
    await page.getByRole("button",{ name: "start"}).click()
    await expect(page.getByRole("button",{name:"stop"})).toHaveText("STOP")

})

test("radiobuttons", async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    await page.getByRole("radio", {name: "Male",exact:true}).check()
    await expect(page.getByRole("radio",{name:"Male",exact:true})).toBeChecked()
    console.log("Radio male button have been checked")
    await page.getByRole("checkbox",{name: "Sunday"}).check()
    await expect(page.getByRole("checkbox",{name:"Sunday"})).toBeChecked()
    console.log("sunday is checked")
})

test("dropdowns",async({page})=>{
        await page.goto("https://testautomationpractice.blogspot.com/")
        await page.locator("#country").selectOption("Germany")
        await expect(page.locator("#country")).toHaveValue("germany")
        await page.locator("#colors").selectOption("Green")
        await expect(page.locator("#colors")).toHaveValue("green")
        const country_selection = page.locator("#country")
        await country_selection.selectOption({index:6})
        const selected_value = country_selection.inputValue()
        console.log("The selected value is ", selected_value)
        console.log("testing ended")
})

test("datepicker",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const date_pick1_locator = await page.locator("#datepicker")
    await date_pick1_locator.fill("26/08/2000")
    await expect(date_pick1_locator).toHaveValue("26/08/2000")
    const date_pick2_locator = await page.locator("#txtDate")
    
    await date_pick2_locator.click()
    await page.locator(".ui-datepicker-year").selectOption("2016")
    await page.locator(".ui-datepicker-month").selectOption({index:7})
    await page.locator('.ui-datepicker-calendar a[data-date="26"]').click();
    await expect(date_pick2_locator).toHaveValue("26/08/2016")

})

test("next_case",async({page})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
    const data = await page.locator("#country").innerText()
    console.log(data)
    await page.screenshot({path:"C:/Users/Hp/OneDrive/Pictures/pics/playwright_screenshpts/couontry-${timestamp}.jpeg", fullPage:true})
})

test("new_context",async({page, browser})=>{

    await page.goto("https://testautomationpractice.blogspot.com/")
   const context = browser.newContext();
  
  
    await page.waitForTimeout(5000);
    const url_string = await page.url()
    console.log(url_string,"Is the url")
    
    
    
})
test("try_catch",async({page})=>{
    await page.goto("https://testautomationpractice.blogspot.com/")
    const place_holder_name = page.getByPlaceholder("Enter Name")
    try{
    await expect(place_holder_name).toHaveAttribute("placeholder","Enter Name")
    console.log("==============passed===================")
    }catch(error){
        console.log("==================Failed=================")
    }
    await place_holder_name.fill("Hemanth")
    expect.soft(place_holder_name).toHaveText("Hemanth")
    console.log
    await page.getByRole("button",{name:"Submit"})
    await page.getByRole("button").filter({hasText:"signin"}).getByRole("button",{name:"signin"})
    await page.getByLabel("signin").nth(3).click()
    await page.getByPlaceholder("coutry").selectOption("INDIA")
    await page.getByAltText("").press('ControlOrMeta+A')
    await page.keyboard.press("Enter")
    await page.getByAltText(" ").count()
        await page.getByRole("button",{name:"Submit"})
    await page.getByRole("button").filter({hasText:"signin"}).getByRole("button",{name:"signin"})
    await page.getByLabel("signin").nth(3).click()
    await page.getByPlaceholder("coutry").selectOption("INDIA")
    await page.getByAltText("").press('ControlOrMeta+A')
    await page.keyboard.press("Enter")
    await page.getByAltText(" ").count()
})