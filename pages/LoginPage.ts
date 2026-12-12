import {Page, Locator} from "@playwright/test"


export class loginPage{

    readonly page:Page;
    readonly userName: Locator;
    readonly Password: Locator;
    readonly submitButton: Locator;

    constructor(page:Page){
        this.page = page;
        this.userName = page.locator("#User-name")
        this.Password = page.locator("#Password")
        this.submitButton = page.locator("Submit-button")
    }
    async urll(url:string){
        this.page.goto(url)
    }
    async login(username: string, pass: string){
        await this.userName.fill(username)
        await this.Password.fill(pass)
        
    }
    async subbmitbutton(){
    await this.submitButton.click()
    }
    async Loggedin_verification(loggedinurl: string){
        await this.page.waitForURL(loggedinurl)
    }
    
}