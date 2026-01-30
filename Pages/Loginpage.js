
export class Loginpage{

    constructor(page){
        this.page=page;
        this.username = page.locator("input[name ='username']");
        this.password = page.locator("input[name ='password']");
        this.LoginButton =page.getByRole("button",{ name:'Login'});
    }

    async openapplication(){
        await this.page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    }
    
    async login(usernamevalue, passwordvalue)
    {
        await this.username.fill(usernamevalue);
        await this.password.fill(passwordvalue);
        await this.LoginButton.click();
    }

}
    