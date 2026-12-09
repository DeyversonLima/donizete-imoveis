@echo off
title Servidor do Projeto - Ativo
cd /d "%~dp0"

:: VERIFICAÇÃO: Se a pasta node_modules NÃO existe, ele faz a instalação
if not exist "node_modules" (
    echo [1/3] Primeira execucao detectada. Instalando dependencias...
    echo Isso pode levar um minutinho...
    call npm install
) else (
    echo [1/3] Dependencias ja instaladas. Pulando para a inicializacao...
)

echo [2/3] Abrindo o navegador...
:: Abrimos o navegador primeiro para que ele ja esteja pronto quando o servidor subir
start http://localhost:5173

echo [3/3] Iniciando o servidor de desenvolvimento...
echo.
echo =======================================================================
echo  Tudo pronto! O site ja deve ter aberto no seu navegador.
echo  Para ENCERRAR o programa, basta pressionar CTRL + C nesta janela.
echo =======================================================================
echo.

:: Rodamos o comando diretamente sem o "start". O terminal vai exibir os logs 
:: aqui dentro e segurar o processo. Ao fechar a janela ou dar Ctrl+C, tudo morre junto.
call npm run dev