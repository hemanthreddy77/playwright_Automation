import { Page,Locator, expect } from "@playwright/test";


export class login_verification{
        readonly page : Page;
        readonly login_button : Locator;
        readonly email : Locator;
        readonly password : Locator;
        readonly login_verification : Locator;

        constructor(page : Page){
            this.page = page;
            this.email = page.getByPlaceholder("#Email")
            this.password = page.getByPlaceholder("#Password")
            this.login_button = page.getByRole("button", {name:"#login button"})
            this.login_verification = page.getByPlaceholder("#Loggedin_successful")


        }
        async login_email(email:string){
            this.email.fill(email)
        }
        async login_password(password:string){
            this.password.fill(password)
        }
        async login_buttonClick(){
            this.login_button.click()
        }
        async login_verificationMessage(){
            this.login_verificationMessage
        }
    


}