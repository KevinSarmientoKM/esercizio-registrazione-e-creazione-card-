document.addEventListener("DOMContentLoaded",function(){

    let modulo=document.querySelector("form");
    
    document.querySelector("#privacy").checked = false; //per rimuovere il checked automatico e mettiamo manuale 
    modulo.addEventListener("submit",function(event)
    {
        event.preventDefault();
        //console.log("submit")
        
        
        

        //nomi ai variabili
        let nome,mail,tel
        let informativaPrivacy;

        nome=document.getElementById("nome");
        mail=document.getElementById("email");
        tel=document.getElementById("tel");
        informativaPrivacy=document.getElementById("privacy")
        
        let isMailVuota;
        let isTelefonoVuoto;

        campovuoto(nome,"Nome obbligatorio");
        isMailVuota=campovuoto(mail,"Email obbligatoria");
        isTelefonoVuoto=campovuoto(tel,"Telafono obbligatorio");

        
        
        //privacy
        if(isInformativaPrivacyValid(informativaPrivacy)==true)
        {
            document.querySelector("#privacy ~ span").style.display="none"
            informativaPrivacy.classList.remove("errore")

        }
        else{
            document.querySelector("#privacy ~ span").innerHTML="Accetta informativa privacy"
            document.querySelector("#privacy ~ span").style.display="block"
            informativaPrivacy.classList.add("errore")
        }
        

        //mail
        if(isMailVuota==false)
        {
            let risposta=checkMail(mail);
        if(risposta)
        {
            mail.classList.remove("errore");
            mail.nextElementSibling.style.display="none";
        }
        else{
            mail.classList.add("errore");
            mail.nextElementSibling.style.display="block";
            mail.nextElementSibling.innerHTML="email errata";
        }
        }

        //telefono
        if(isTelefonoVuoto==false)
        {
            let telefono=checkTel(tel);
            
            if(telefono)
            {
                tel.classList.remove("errore");
            tel.nextElementSibling.style.display="none"; 
            }
            else{
            tel.nextElementSibling.innerHTML="telefono errato";
            tel.classList.add("errore");
            tel.nextElementSibling.style.display="block";
            }
        }
        //pagina card
        if(document.querySelector(".errore")==null)
        {
            console.log("invia")
            PaginaCard()
        }
    })//submit
});//DOMContentLoaded

function campovuoto(input,messaggio)
{

    inputNome=document.getElementById("nome").value;
        inputMail=document.getElementById("email").value;
        inputTel=document.getElementById("tel").value;
        console.log(inputNome)
        console.log(inputMail)
        console.log(inputTel)
        

    //console.log(input)
    if(input.value.trim().length==0)
    {
        //console.log("errore")
        input.nextElementSibling.innerHTML=messaggio;
        input.nextElementSibling.style.display="block"
        input.classList.add("errore")
        return true
    }

    else{
        //console.log("corretto")
        input.nextElementSibling.style.display="none"
        input.classList.remove("errore")
        return false
    }
}

function isInformativaPrivacyValid(privacyField)
{
    /*if(privacyField.checked==true)
    {
        return true

    }
    else{
        return false
    }*/

    return privacyField.checked
}

function checkMail(indirizzo)
{
    let regex=/^[a-zA-Z0-9.!#$%&'*+\/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)*$/
    let esito=regex.test(indirizzo.value)
    return esito
}

function checkTel(x)
{
    let regex=/(\+\d{1,3}\s?)?((\(\d{3}\)\s?)|(\d{3})(\s|-?))(\d{3}(\s|-?))(\d{4})(\s?(([E|e]xt[:|.|]?)|x|X)(\s?\d+))?/
    let esito2=regex.test(x.value);

    return esito2;
}

function PaginaCard()
{
    
    document.getElementById("modulo").style.display="none"
    document.getElementById("card").style.display="block"
    document.querySelector("#card .nome span").innerHTML=inputNome;
    document.querySelector("#card .mail span").innerHTML=inputMail;
    document.querySelector("#card .phone span").innerHTML=inputTel;
}



