function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano =  document.getElementById('txtano')
    var res = document.getElementById('res')
    if (fano.value.length == 0 || Number(fano.value) > ano) {
        window.alert('[ERRO] Verifique os dados e tente novamente')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var gênero = ''
        var img = document.createElement('img')
        img.setAttribute('id', 'foto')
        img.setAttribute( "width","300")
        if (fsex[0].checked) {
            gênero = 'Homem'
            if (idade >= 0 && idade < 12) {
                gênero = 'criança'
                img.setAttribute('src', 'imagens/criançaH.png') 
            } else if (idade < 21) {
                gênero = 'jovem'
                img.setAttribute('src', 'imagens/menino.png') 
            } else if (idade < 50) {
                gênero = 'homem'
                img.setAttribute('src', 'imagens/homem.png') 
            } else {
                gênero = 'idoso'
                img.setAttribute('src', 'imagens/idoso.png') 
            }
        } else if (fsex[1].checked){
            gênero = 'Mulher'
            if (idade >= 0 && idade < 12) {
                gênero = 'criança'
                img.setAttribute('src', 'imagens/cariançaM.png') 
            } else if (idade < 21) {
                gênero = 'jovem'
                img.setAttribute('src', 'imagens/menina.png') 
            } else if (idade < 50) {
                gênero = 'mulher'
                img.setAttribute('src', 'imagens/mulher.png') 
            } else {
                gênero = 'idosa'
                img.setAttribute('src', 'imagens/idosa.png') 
            }
        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos ${gênero} com ${idade} anos`
        res.appendChild(img)
    }
}