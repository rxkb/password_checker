let i = 0;

//----------------------------Transfer In--------------------------------------

const transferIn = () => {

i++;

const inputUser = document.getElementById('transferin-amount').value;

//Update balance

const balance = Number(document.getElementById('balance').innerHTML) + Number(inputUser);

document.getElementById('balance').innerText = balance;

//Create card transaction

createCardTransferIN();

// Insert card data transaction

document.getElementById(`deposit-card${i}`).innerText = 'Credit';

document.getElementById(`amount-tansfer-in-card${i}`).innerText = `$${inputUser}`;

const date = new Date();

document.getElementById(`date-tansfer-in-card${i}`).innerText = date.toString();


}

//----------------------------Transfer Out--------------------------------------

const transferOut = () => {

const inputUser = document.getElementById('transferout-amount').value;

const iban = document.getElementById('receiver-account').value;

const name = document.getElementById('receiver-name').value;

const date = new Date();

//Update balance

const balance = Number(document.getElementById('balance').innerHTML) - Number(inputUser);

document.getElementById('balance').innerText = balance;

createCardTransferOut();

//Update card data

document.getElementById(`debit-card${i}`).innerText = 'Debit';

document.getElementById(`transaction-transfer-out-card${i}`).innerText = `$${inputUser}`;

document.getElementById(`iban-transfer-out-card${i}`).innerText = `To: ${iban}`;

document.getElementById(`name-transfer-out-card${i}`).innerText = `Name: ${name}`;

document.getElementById(`date-transfer-out-card${i}`).innerText = `${date.toString()}`;

}

//----------------------------Transfer In Card creation--------------------------------------


const createCardTransferIN = () => {

    i++;

    const parentDiv = document.getElementById('transaction');

    const card = document.createElement('div');

    card.id = `card-deposit-card${i}`;

    card.classList.add('card','bg-success');

    card.style.display = 'block';

    //Space

    const space = document.createElement('br');

    parentDiv.append(card,space);

    //Card child

    const transactionType = document.createElement('div');

    transactionType.id = `deposit-card${i}`;

    transactionType.classList.add('card-header');

    const cardBody = document.createElement('div');

    cardBody.id =  `card-body-deposit-card${i}`;

    cardBody.classList.add('card-body');

    card.append(transactionType,cardBody);
    
    const figure = document.createElement('figure');
    
    cardBody.append(figure);

    //Figure child

    const date = document.createElement('p');

    date.id = `date-tansfer-in-card${i}`;
    
    const blockquote = document.createElement('blockquote');

    blockquote.classList.add('blockquote');

    figure.append(blockquote,date);

    //Blockquote child

    const amountToTransfer = document.createElement('p');
    
    amountToTransfer.id = `amount-tansfer-in-card${i}`;

    blockquote.append(amountToTransfer);
    
}

//----------------------------Transfer Out Card creation--------------------------------------

const createCardTransferOut = () => { 

i++;

const parentDiv = document.getElementById('transaction');

//Card

const card = document.createElement('div');

card.classList.add('card','bg-danger');

//Create space

const space = document.createElement('br');

parentDiv.append(card,space);

//Card header

const cardHeader = document.createElement('div');

cardHeader.classList.add('card-header');

//Card Body

const cardBody = document.createElement('div');

cardBody.classList.add('card-body');

card.append(cardHeader,cardBody);

//Card header children

const debitCard = document.createElement('p');

debitCard.id = `debit-card${i}`;

cardHeader.append(debitCard);

//Card body children
    //Transaction
const transactionOut = document.createElement('p');

transactionOut.id = `transaction-transfer-out-card${i}`;

transactionOut.classList.add('card-text');
    //IBAN
const ibanOut = document.createElement('p');

ibanOut.id = `iban-transfer-out-card${i}`;

ibanOut.classList.add('card-text');
    //Name
const nameOut = document.createElement('p');

nameOut.id = `name-transfer-out-card${i}`;

nameOut.classList.add('card-text');
    //Date
const dateOut = document.createElement('p');

dateOut.id = `date-transfer-out-card${i}`;

dateOut.classList.add('card-text');

cardBody.append(transactionOut,ibanOut,nameOut,dateOut);

}





















