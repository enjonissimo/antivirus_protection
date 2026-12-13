function ExecuteScript(strId)
{
  switch (strId)
  {
      case "5laLQfqoY2V":
        Script1();
        break;
  }
}

function Script1()
{
  var player = GetPlayer();
var currentscore = player.GetVar("progress"); //получаем значение
lmsAPI.SetScore(currentscore,100,0); //передаем оценку в СДО 
lmsAPI.SetReachedEnd(); //устанавливаем в СДО статус завершения
lmsAPI.SetPassed(); //устанавливаем в СДО статус успешности
}

