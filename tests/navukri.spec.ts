import {test, expect } from "@playwright/test"


test("naukri_login", async({page})=>{
    page.goto("https://www.naukri.com/")
    page.getByRole("button",{name:"#login_Layer"}).click()
    page.getByPlaceholder("Email ID / Username").fill("vhemanthreddy68@gmail.com")
    page.getByPlaceholder("Enter your password").fill("")


})