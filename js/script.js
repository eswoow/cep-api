async function acharInfoCep() {
    // objetos html ou algo assim
    const info = document.getElementById("info");

    let cep = String(document.getElementById("cep").value);
    cep = cep.replace('-', '')
    let cep_api = "";

    if (cep.length <= 8){
        cep_api = `https://viacep.com.br/ws/${cep}/json/`;
    }else{
        window.alert("O CEP está errado.");
        return;
    }
    const resp = await fetch(cep_api);
    const dado_cep = await resp.json();
    let str_dado_cep = JSON.stringify(dado_cep, null, 2);
    str_dado_cep = str_dado_cep.replaceAll('}', '');
    str_dado_cep = str_dado_cep.replaceAll('{', '');
    str_dado_cep = str_dado_cep.replaceAll(',', "<br>");
    str_dado_cep = str_dado_cep.replaceAll('"','');
    str_dado_cep = str_dado_cep.toUpperCase();
    info.innerHTML = str_dado_cep;
}
