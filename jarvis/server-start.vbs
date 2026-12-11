' Start de Jarvis-server onzichtbaar (geen venster). Staat als snelkoppeling in de Windows-map Opstarten.
Set sh = CreateObject("WScript.Shell")
sh.CurrentDirectory = "G:\History App"
sh.Run "node ""G:\History App\jarvis\server.mjs""", 0, False
