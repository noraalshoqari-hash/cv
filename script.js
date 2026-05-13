function checkLang() {
    var lang = document.getElementById("langInput").value;
    var result = document.getElementById("langResult");
    if (lang == "Arabic")
         {result.innerHTML = "Level: Native ";}

    else if (lang == "English")
         {result.innerHTML = "Level: Intermediate";} 

    else if (lang == "") 
        {result.innerHTML = "Please write a language first";}

    else
      {result.innerHTML = "Language not found in my list";}}