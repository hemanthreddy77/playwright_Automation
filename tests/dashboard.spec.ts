import { Page,test } from "@playwright/test";

import {login_verification} from '../pages/dashBoard_page'

import login_data from '../test_data/login_data.json'



test("login_page",async({page})=>{

    const login_scenario = new login_verification(page)
    await page.goto("www.amazon.com")
    // await login_scenario.login_email(login_data.valid_user.username)
    console.log(login_data.valid_user.username)
    console.log(login_data.valid_user.username)

})
