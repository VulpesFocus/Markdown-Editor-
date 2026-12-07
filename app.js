let input = document.getElementById("eingabe"); 
let output = document.getElementById("ausgabe"); 

document.addEventListener("DOMContentLoaded", function()
{

    var Beispiel = 
`# Mein Portfolio

## Über mich

Hallo, ich bin ein **angehender Entwickler** und lerne *gerade* JavaScript.

- HTML
- CSS
- JS

Das ist mein ***erstes*** richtiges Projekt!
`
    const gespeicherterText = localStorage.getItem("markdown");
    
    if (gespeicherterText) 
    {
        input.value = gespeicherterText;
    } 
    else 
    {
        input.value = Beispiel; 
    }
    
    output.innerHTML = Markdown(input.value);

}); 

document.getElementById("help").addEventListener("click", function()
{
    let Example = 
`*Kusiv*
**Fett**
***Fett&Kusiv***
# Überschrift Groß 
## Überschrift Mittel 
### Überschirft Klein
# *Überschrift&Kusiv*
- Liste1
- *Liste&Kusiv*
- **Liste&Fett**`; 
    input.value = Example; 
    GiveInput(Example); 
}); 


input.addEventListener("input", function()
{ 
    GiveInput(input.value); 
})

function GiveInput(text)
{
    output.innerHTML = Markdown(text); 
    localStorage.setItem("markdown", text); 
}


function Markdown(ChangeText)
{ 

    ChangeText = ChangeText.replace(/^(?!#|-)(.+)$/gm, "<p>$1</p>");

    ChangeText = ChangeText.replace(/\*\*\*(.*?)\*\*\*/g, "<strong><em>$1</em></strong>");
    ChangeText = ChangeText.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>");
    ChangeText = ChangeText.replace(/\*(.*?)\*/g, "<em>$1</em>");

    ChangeText = ChangeText.replace(/^###\s+(.*)$/gm, "<h3>$1</h3>")
    ChangeText = ChangeText.replace(/^##\s+(.*)$/gm, "<h2>$1</h2>"); 
    ChangeText = ChangeText.replace(/^#\s+(.*)$/gm, "<h1>$1</h1>"); 
    
    ChangeText = ChangeText.replace(/^- (.*$)/gm, "<li>$1</li>");
    ChangeText = ChangeText.replace(/(<li>.*?<\/li>)\n*/g, "<ul>$1</ul>");  
    return ChangeText; 
}















/*

//  
1) / ist das start 
2) Das sagt was ersetzt werden soll \* \* 
3) Sagt wo ende und anfang ist ()  . sagt irgendein zeichen zahl symbol und stern sagt beliebige zeichen ? sagt so gering wie möglich 
4) g sagt global

*/