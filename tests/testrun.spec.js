import {test} from '@playwright/test'
import {Loginpage} from '../Pages/Loginpage'
import { Adminpage } from '../Pages/Adminpage'

test.beforeEach(async({page})=>{
     const Loginpageobj = new Loginpage(page);
    await Loginpageobj.openapplication();
    await Loginpageobj.login("Admin","admin123");
})

test("Navigating to Admin Page", async({page}) => {
    
    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    
})
test("Adding user", async({page})=>{

    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    await Adminpageobj.adduserpage("Peter Mac Anderson", "Accunox","Maha@2412", "Maha@2412");

})

test("Searching user", async({page})=>{

    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    await Adminpageobj.searchuser("Accunox");

})

test("Editing user", async({page})=>{

    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    await Adminpageobj.edituser("Ranga Akunuri");

})
test("Validating user & Deleting ",async({page})=>{
    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    await Adminpageobj.searchuser("Accunox");

})

test("deleting user", async({page})=>{

    const Adminpageobj = new Adminpage(page);
    await Adminpageobj.admin();
    await Adminpageobj.searchuser("Amazon");
    await Adminpageobj.deleteuser();

})
