import { expect } from "@playwright/test"

export class Adminpage {

    constructor(page){
        
        this.page = page;
        this.adminpage=page.getByRole('link', { name: 'Admin' });
        this.adduserdetails =page.getByRole('button',{name:'Add'});
        this.savbtn =page.getByRole('button',{name:'Save'});
        this.delete=page.getByRole("button", { name: "Yes, Delete" }).click();

    }

    async admin (){
        await this.adminpage.click();
    }

    async adduserpage(employeename,usernameval, pwd, confirmpass){
        
        await this.adduserdetails.click();
        await this.page.getByText('-- Select --').first().click();
        await this.page.getByRole('option',{name:'Admin'}).click();
        await this.page.getByPlaceholder('Type for hints...').fill(employeename);
        await this.page.getByRole('option', { name: "Peter Mac Anderson"}).click();
        await this.page.getByText('-- Select --').click();
        await this.page.getByRole('option',{name:'Enabled'}).click();
        await this.page.getByRole('textbox').nth(2).fill(usernameval);
        await this.page.getByRole('textbox').nth(3).fill(pwd);
        await this.page.getByRole('textbox').nth(4).fill(confirmpass);
        await this. savbtn.click();
        await expect (this.savbtn).toBeVisible('Successfully Updated');

    }
    async searchuser(usernameval)
    {
        await this.page.getByRole('textbox').nth(1).fill(usernameval);
        await this.page.getByRole('button',{name:'Search'}).click();
        
    }
    async edituser(employeename){

        await this.page.locator('i.oxd-icon.bi-pencil-fill').first().click();
        await this.page.getByPlaceholder('Type for hints...').fill(employeename);
        await this. page.getByRole('option', { name: "Ranga Akunuri"}).click();
        await this. savbtn.click();
        await expect (this.savbtn).toBeVisible('Successfully Updated');

    }

    async deleteuser (){

        await this.page.locator('i.oxd-icon.bi-trash').first().click();
        await this.delete.click();
        await expect (this.delete).toBeVisible('Successfully Deleted');

    }

}