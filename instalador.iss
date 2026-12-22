; Instalador do BrushForge (Inno Setup). Instala só para o usuário atual, sem pedir senha de administrador.
#ifndef Versao
  #define Versao "1.1"
#endif
[Setup]
AppId={{7B0C5E0A-5B1E-4C0B-9C5B-3D1F0A6E2D41}
AppName=BrushForge
AppVersion={#Versao}
DefaultDirName={localappdata}\Programs\BrushForge
DefaultGroupName=BrushForge
DisableProgramGroupPage=yes
PrivilegesRequired=lowest
SetupIconFile=src\icon.ico
UninstallDisplayIcon={app}\BrushForge.exe
OutputDir=.
OutputBaseFilename=BrushForge-Setup
WizardStyle=modern

[Languages]
Name: "en"; MessagesFile: "compiler:Default.isl"
Name: "pt"; MessagesFile: "compiler:Languages\BrazilianPortuguese.isl"
Name: "es"; MessagesFile: "compiler:Languages\Spanish.isl"

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"

[Files]
Source: "BrushForge.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "LICENCAS.txt"; DestDir: "{app}"; Flags: ignoreversion

[Icons]
Name: "{autoprograms}\BrushForge"; Filename: "{app}\BrushForge.exe"
Name: "{autodesktop}\BrushForge"; Filename: "{app}\BrushForge.exe"; Tasks: desktopicon

[Run]
Filename: "{app}\BrushForge.exe"; Description: "{cm:LaunchProgram,BrushForge}"; Flags: nowait postinstall skipifsilent

[UninstallDelete]
Type: filesandordirs; Name: "{localappdata}\BrushForge"
