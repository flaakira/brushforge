; Instalador do BrushForge (Inno Setup). Instala só para o usuário atual, sem pedir senha de administrador.
#ifndef Versao
  #define Versao "0.0.0"
#endif
[Setup]
AppId={{7B0C5E0A-5B1E-4C0B-9C5B-3D1F0A6E2D41}
AppName=BrushForge-3D
AppVersion={#Versao}
DefaultDirName={localappdata}\Programs\BrushForge
DefaultGroupName=BrushForge-3D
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
#if FileExists(CompilerPath + "Languages\French.isl")
Name: "fr"; MessagesFile: "compiler:Languages\French.isl"
#endif
#if FileExists(CompilerPath + "Languages\Russian.isl")
Name: "ru"; MessagesFile: "compiler:Languages\Russian.isl"
#endif
#if FileExists(CompilerPath + "Languages\Arabic.isl")
Name: "ar"; MessagesFile: "compiler:Languages\Arabic.isl"
#endif

[Tasks]
Name: "desktopicon"; Description: "{cm:CreateDesktopIcon}"

[Files]
Source: "BrushForge.exe"; DestDir: "{app}"; Flags: ignoreversion
Source: "LICENCAS.txt"; DestDir: "{app}"; Flags: ignoreversion

; Atalhos com o nome antigo (até a 1.5)
[InstallDelete]
Type: files; Name: "{autoprograms}\BrushForge.lnk"
Type: files; Name: "{autodesktop}\BrushForge.lnk"

[Icons]
Name: "{autoprograms}\BrushForge-3D"; Filename: "{app}\BrushForge.exe"
Name: "{autodesktop}\BrushForge-3D"; Filename: "{app}\BrushForge.exe"; Tasks: desktopicon

; Endereço brushforge:, usado pelo botão "Atualizações" do app para chamar o BrushForge.exe
[Registry]
; Idioma escolhido na instalação: o BrushForge.exe conta ao app
Root: HKCU; Subkey: "Software\BrushForge"; ValueType: string; ValueName: "Language"; ValueData: "{language}"; Flags: uninsdeletekey
Root: HKCU; Subkey: "Software\Classes\brushforge"; ValueType: string; ValueData: "URL:BrushForge-3D"; Flags: uninsdeletekey
Root: HKCU; Subkey: "Software\Classes\brushforge"; ValueType: string; ValueName: "URL Protocol"; ValueData: ""
Root: HKCU; Subkey: "Software\Classes\brushforge\DefaultIcon"; ValueType: string; ValueData: """{app}\BrushForge.exe"",0"
Root: HKCU; Subkey: "Software\Classes\brushforge\shell\open\command"; ValueType: string; ValueData: """{app}\BrushForge.exe"" ""%1"""

[Run]
Filename: "{app}\BrushForge.exe"; Flags: nowait; Check: Atualizando
Filename: "{app}\BrushForge.exe"; Description: "{cm:LaunchProgram,BrushForge-3D}"; Flags: nowait postinstall skipifsilent

[Code]
// Verdadeiro quando quem chamou foi o próprio app, para abri-lo de novo no fim
function Atualizando: Boolean;
begin
  Result := ExpandConstant('{param:reabrir|0}') = '1';
end;

[UninstallDelete]
Type: filesandordirs; Name: "{localappdata}\BrushForge"
