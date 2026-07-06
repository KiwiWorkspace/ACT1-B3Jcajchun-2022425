/*
Hacer app en consola desde  consola que almacena datos, mostrar, editar, eliminar, interactivo, constante ejecucion
*/

import PromptSync from "prompt-sync";
import { createProduct, getAllProducts, updateProduct, deleteProduct } from "./services/ProductService";
import { createCustomers, getAllCustomers, updateCustomers, deleteCustomer } from "./services/CustomerService";
import { CustomerRol } from "./enums/CustomerRol";
const prompt = PromptSync();

const readNumber = (message:string): number =>{
    return Number(prompt(message));
}

const create = (): void =>{
    const name = prompt("Enter the name of the product: ");
    const price = readNumber("Enter the price: ");
    const stock = readNumber("Enter the stock: ");

    if(!name || price <= 0 || stock < 0){
        console.log("ERROR, you have to ingress logic data")
        return
    }

    const product = createProduct(name,price,stock);

    console.log("Congratulations, product created")
    console.log(product);

}

const listProducts = (): void =>{
    const allProducts = getAllProducts();

    if(allProducts.length === 0){
        console.log("---------------------------");
        console.log("There is no products now :[");
        console.log("---------------------------");

        return
    }
             
    allProducts.forEach(product => {
        console.log("Id: " + product.id +  " " + " Name: " + product.name + " " + "Price: " + product.price +  " " + "Stock: " + product.stock)
    });
}

const updateProducts = ():void => {
    const readId = readNumber("Enter the id of the product to be updated: " );


    const newName = prompt("New name: " )
    const newPrice = readNumber("New price: " )
    const newStock = readNumber("New stock: " )
    
    const productsUpdated = updateProduct(
        readId,
        newName || undefined,
        newPrice || undefined,
        newStock  || undefined
    );

    if(!productsUpdated){
        console.log("---------------------------");
        console.log("We dont have this product");
        console.log("---------------------------");
        return;
    }
    
    console.log("Congratulations updated")
    console.log(productsUpdated);
}

const deleteProducts = (): void =>{
    const idDeleted = readNumber("Enter the id of the product you want to delete: " )

    const deleted = deleteProduct(idDeleted);
    if(!deleted){
        console.log("This product doesnt exist")
        return;
    }
    console.log("Congratulations, product deleted")
}
//basicamente es para que el cuestomer elija su rol xd
const rolSelect = (): CustomerRol => {
    console.log("Select a rol: " );
    console.log("1. ADMIN");
    console.log("2. USER");

    const option = readNumber("Enter option: ");

    switch(option){
        case 1: return CustomerRol.ADMIN;
        case 2: return CustomerRol.USER;
        default:
            console.log("Invalid option, assigning USER by default");
            return CustomerRol.USER;
    }
}

const createC = (): void =>{
    const name = prompt("Enter your name: ")
    const lastName = prompt("Enter your lastname: " )
    const age = readNumber("Enter you age: " )
    const rol = rolSelect();

    if(!name || !lastName || age <= 0 || !rol){
        console.log("ERROR, you have to ingress logic data")
        return
    }
    const customer = createCustomers(name,lastName,age,rol)
    console.log("Congratulations, customer created")
}

const listCustomers = (): void => {
    const allCustomers = getAllCustomers();

    if(allCustomers.length === 0){
        console.log("No customers registered");
        return;
    }

    allCustomers.forEach(customer => {
        console.log(`id: ${customer.id} | Name: ${customer.name} | Lastname: ${customer.lastName} | Rol: ${customer.rol}`)
    });
}
const updateCustomer = (): void => {
    const id = readNumber("Enter the id of the customer to update: ");

    const newName = prompt("New name: ");
    const newLastName = prompt("New lastName: ");
    const newAge = readNumber("New age: ")

    console.log("Select new role (0 to skip):");
    console.log("1. ADMIN");
    console.log("2. USER");
    const newRol = readNumber("Enter option: ");

    let rol: CustomerRol | undefined;
    switch(newRol){
        case 1: rol = CustomerRol.ADMIN; break;
        case 2: rol = CustomerRol.USER; break;
        default: rol = undefined;
    }

    const updated = updateCustomers(
        id,
        newName ?? undefined,
        newLastName ?? undefined,
        newAge ? Number(newAge) : undefined,
        rol
    );

    if(!updated){
        console.log("Customer not found");
        return;
    }

    console.log("Congratulations, customer updated");
    console.log(updated);
}

const deleteCustomers = (): void => {
    const id = readNumber("Enter the id of the customer to delete: ");
    const deleted = deleteCustomer(id);

    if(!deleted){
        console.log("Customer not found");
        return;
    }
    console.log("Congratulations, customer deleted successfully");
}
//menu

const menu = (): void => {
    let options = true;

    while(options){
        console.log("\n========== MENU ==========");
        console.log("--- PRODUCTS ---");
        console.log("1. Create product");
        console.log("2. List products");
        console.log("3. Update product");
        console.log("4. Delete product");

        console.log("\n====================");

        console.log("--- CUSTOMERS ---");
        console.log("5. Create customer");
        console.log("6. List customers");
        console.log("7. Update customer");
        console.log("8. Delete customer");
        console.log("---------------------------");
        console.log("0. Exit");
        console.log("===========================");

        const option = readNumber("Choose an option: ");

        switch(option){
            case 1:
                create();        
                break;
            case 2:
                listProducts();  
                break;
            case 3:
                updateProducts(); 
                break;
            case 4:
                deleteProducts();  
                break;
            case 5:
                createC();       
                break;
            case 6:
                listCustomers();
                break;
            case 7:
                updateCustomer();      
                break;
            case 8:
                deleteCustomers();       
                break;
            case 0:
                options = false;
                console.log("Gooodbye pibe");
                break;
            default:
                console.log("Invalid option, try again");
        }
    }
}

menu();

