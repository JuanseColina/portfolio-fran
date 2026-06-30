#!/bin/bash
# Script para hacer commit con información de la máquina

MACHINE_NAME=$(hostname)
MACHINE_TYPE=$(system_profiler SPHardwareDataType | grep "Model Name" | awk -F': ' '{print $2}')

if [ -z "$1" ]; then
    echo "Uso: ./commit-with-machine.sh 'mensaje del commit'"
    exit 1
fi

git commit -m "$1 (from $MACHINE_NAME - $MACHINE_TYPE)"

